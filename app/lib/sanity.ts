// Sanity CMS configuration hardcoded directly in code (no .env required).
export const SANITY_CONFIG = {
  projectId: "wqhn3aox",
  dataset: "production",
  apiVersion: "2025-01-01",
  useCdn: true,
} as const;

export interface SanitySpan {
  _key?: string;
  _type: string;
  text?: string;
  marks?: string[];
}

export interface SanityMarkDef {
  _key: string;
  _type: string;
  href?: string;
}

export interface SanityImageBlock {
  _key?: string;
  _type: "image";
  alt?: string;
  caption?: string;
  asset?: {
    _ref?: string;
    _type?: string;
    url?: string;
  };
}

export interface SanityTextBlock {
  _key?: string;
  _type: "block";
  style?: string;
  listItem?: "bullet" | "number";
  level?: number;
  children?: SanitySpan[];
  markDefs?: SanityMarkDef[];
}

export type SanityBodyBlock = SanityTextBlock | SanityImageBlock | Record<string, unknown>;

export interface SanityFaqItem {
  question: string;
  answer: string;
}

export interface SanityBlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  displayDate: string;
  readTime: string;
  featured: boolean;
  imageUrl: string | null;
  imageAlt: string;
  authorName: string;
  authorRole: string;
  keywords: string[];
  relatedService?: {
    label: string;
    href: string;
    description?: string;
  };
  keyTakeaways: string[];
  body: SanityBodyBlock[];
  faqs: SanityFaqItem[];
}

interface RawSanityPost {
  _id: string;
  _createdAt?: string;
  title?: string;
  slug?: string;
  excerpt?: string;
  category?: string;
  publishedAt?: string;
  readTime?: string;
  featured?: boolean;
  imageUrl?: string | null;
  imageAlt?: string;
  authorName?: string;
  authorRole?: string;
  keywords?: string[];
  relatedServiceLabel?: string;
  relatedServiceHref?: string;
  relatedServiceDescription?: string;
  keyTakeaways?: string[];
  body?: SanityBodyBlock[];
  faqs?: SanityFaqItem[];
}

const POST_PROJECTION = `{
  _id,
  _createdAt,
  title,
  "slug": slug.current,
  "excerpt": coalesce(excerpt, summary, description, ""),
  "category": coalesce(category->title, categories[0]->title, category, "Dental Care"),
  "publishedAt": coalesce(publishedAt, _createdAt),
  readTime,
  featured,
  "imageUrl": coalesce(mainImage.asset->url, coverImage.asset->url, image.asset->url),
  "imageAlt": coalesce(mainImage.alt, coverImage.alt, image.alt, title, "JP Dental Care blog image"),
  "authorName": coalesce(author->name, authorName, ""),
  "authorRole": coalesce(author->role, authorRole, ""),
  keywords,
  relatedServiceLabel,
  relatedServiceHref,
  relatedServiceDescription,
  keyTakeaways,
  body,
  faqs
}`;

function getSanityQueryUrl(query: string, params?: Record<string, string>): string {
  const host = SANITY_CONFIG.useCdn ? "apicdn.sanity.io" : "api.sanity.io";
  const url = new URL(
    `https://${SANITY_CONFIG.projectId}.${host}/v${SANITY_CONFIG.apiVersion}/data/query/${SANITY_CONFIG.dataset}`
  );
  url.searchParams.set("query", query);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      url.searchParams.set(`$${key}`, JSON.stringify(value));
    }
  }
  return url.toString();
}

export function buildSanityImageUrl(
  refOrUrl?: string | null,
  width = 960
): string | null {
  if (!refOrUrl) return null;
  if (refOrUrl.startsWith("http://") || refOrUrl.startsWith("https://")) {
    if (refOrUrl.includes("cdn.sanity.io/images/") && !refOrUrl.includes("?")) {
      return `${refOrUrl}?w=${width}&auto=format&q=80`;
    }
    return refOrUrl;
  }

  // Convert Sanity image asset ref: image-<id>-<width>x<height>-<ext>
  const match = /^image-([a-zA-Z0-9]+)-(\d+x\d+)-([a-zA-Z0-9]+)$/.exec(refOrUrl);
  if (!match) return null;

  const [, id, dimensions, ext] = match;
  return `https://cdn.sanity.io/images/${SANITY_CONFIG.projectId}/${SANITY_CONFIG.dataset}/${id}-${dimensions}.${ext}?w=${width}&auto=format&q=80`;
}

function formatDate(isoDate?: string): string {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function estimateReadTime(body?: SanityBodyBlock[], explicit?: string): string {
  if (explicit && explicit.trim()) return explicit.trim();
  if (!Array.isArray(body) || body.length === 0) return "3 min read";

  const wordCount = body
    .map((block) => {
      if (block && (block as SanityTextBlock)._type === "block") {
        return ((block as SanityTextBlock).children ?? [])
          .map((child) => child.text ?? "")
          .join(" ");
      }
      return "";
    })
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const minutes = Math.max(1, Math.round(wordCount / 200));
  return `${minutes} min read`;
}

function normalizePost(raw: RawSanityPost): SanityBlogPost | null {
  if (!raw._id || !raw.title || !raw.slug) return null;

  const publishedAt = raw.publishedAt || raw._createdAt || "";
  const firstTextBlock = Array.isArray(raw.body)
    ? raw.body.find(
        (b): b is SanityTextBlock =>
          (b as SanityTextBlock)?._type === "block" &&
          (b as SanityTextBlock).style !== "h2"
      )
    : undefined;
  const fallbackExcerpt =
    !raw.excerpt && firstTextBlock
      ? (firstTextBlock.children ?? [])
          .map((c) => c.text ?? "")
          .join("")
          .slice(0, 160)
      : "";

  const relatedService =
    raw.relatedServiceLabel && raw.relatedServiceHref
      ? {
          label: raw.relatedServiceLabel,
          href: raw.relatedServiceHref,
          description: raw.relatedServiceDescription,
        }
      : undefined;

  return {
    _id: raw._id,
    title: raw.title,
    slug: raw.slug,
    excerpt: (raw.excerpt || fallbackExcerpt).trim(),
    category: raw.category || "Dental Care",
    publishedAt,
    displayDate: formatDate(publishedAt),
    readTime: estimateReadTime(raw.body, raw.readTime),
    featured: Boolean(raw.featured),
    imageUrl: buildSanityImageUrl(raw.imageUrl),
    imageAlt: raw.imageAlt || raw.title,
    authorName: raw.authorName || "Dr. J. Parthipann",
    authorRole: raw.authorRole || "MDS · Pediatric and Preventive Dentist",
    keywords: Array.isArray(raw.keywords) ? raw.keywords.filter(Boolean) : [],
    relatedService,
    keyTakeaways: Array.isArray(raw.keyTakeaways)
      ? raw.keyTakeaways.filter(Boolean)
      : [],
    body: Array.isArray(raw.body) ? raw.body : [],
    faqs: Array.isArray(raw.faqs)
      ? raw.faqs.filter((f) => f && f.question && f.answer)
      : [],
  };
}

async function fetchWithTimeout(
  url: string,
  timeoutMs = 6000
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      cache: "no-store",
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchSanityPosts(): Promise<SanityBlogPost[]> {
  const query = `*[_type == "post" && defined(slug.current)] | order(coalesce(publishedAt, _createdAt) desc) ${POST_PROJECTION}`;
  const response = await fetchWithTimeout(getSanityQueryUrl(query));

  if (!response.ok) {
    throw new Error(`Sanity request failed with status ${response.status}`);
  }

  const data = (await response.json()) as { result?: RawSanityPost[] };
  return (data.result ?? [])
    .map(normalizePost)
    .filter((post): post is SanityBlogPost => post !== null);
}

export async function fetchSanityPostsSafe(): Promise<SanityBlogPost[]> {
  try {
    return await fetchSanityPosts();
  } catch {
    return [];
  }
}

export async function fetchSanityPostBySlug(
  slug: string
): Promise<SanityBlogPost | null> {
  if (!slug) return null;

  const query = `*[_type == "post" && slug.current == $slug][0] ${POST_PROJECTION}`;
  const response = await fetchWithTimeout(getSanityQueryUrl(query, { slug }));

  if (!response.ok) {
    throw new Error(`Sanity request failed with status ${response.status}`);
  }

  const data = (await response.json()) as { result?: RawSanityPost | null };
  return data.result ? normalizePost(data.result) : null;
}

export function getCategoryTone(category: string): {
  bg: string;
  text: string;
  accent: string;
} {
  const normalized = category.toLowerCase();
  if (normalized.includes("kid") || normalized.includes("pediatric")) {
    return { bg: "#f2edff", text: "#5a2484", accent: "#7030a0" };
  }
  if (normalized.includes("parent") || normalized.includes("guide")) {
    return { bg: "#e6f6f7", text: "#0b6e75", accent: "#0e8e97" };
  }
  if (normalized.includes("prevent")) {
    return { bg: "#eef5e4", text: "#486120", accent: "#648430" };
  }
  if (normalized.includes("treat") || normalized.includes("root")) {
    return { bg: "#fff1e6", text: "#b84f08", accent: "#ee6c13" };
  }
  return { bg: "#e8f0ff", text: "#1e40af", accent: "#1d4ed8" };
}
