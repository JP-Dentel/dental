import React from "react";
import {
  buildSanityImageUrl,
  type SanityBodyBlock,
  type SanityImageBlock,
  type SanityMarkDef,
  type SanitySpan,
  type SanityTextBlock,
} from "../lib/sanity";

function renderSpan(
  span: SanitySpan,
  markDefs: SanityMarkDef[],
  idx: number
): React.ReactNode {
  let content: React.ReactNode = span.text ?? "";
  const marks = span.marks ?? [];

  for (const mark of marks) {
    if (mark === "strong") {
      content = <strong key={`${span._key ?? idx}-strong`}>{content}</strong>;
    } else if (mark === "em") {
      content = <em key={`${span._key ?? idx}-em`}>{content}</em>;
    } else if (mark === "underline") {
      content = (
        <span key={`${span._key ?? idx}-u`} className="underline">
          {content}
        </span>
      );
    } else if (mark === "code") {
      content = (
        <code
          key={`${span._key ?? idx}-code`}
          className="rounded bg-[#eef2f6] px-1.5 py-0.5 text-[0.9em] text-[#14213D]"
        >
          {content}
        </code>
      );
    } else {
      const def = markDefs.find((m) => m._key === mark);
      if (def?._type === "link" && def.href) {
        const isExternal =
          def.href.startsWith("http://") || def.href.startsWith("https://");
        content = (
          <a
            key={`${span._key ?? idx}-link`}
            href={def.href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="font-semibold text-[#0e8e97] underline decoration-[#0e8e97]/40 underline-offset-2 transition hover:text-[#648430]"
          >
            {content}
          </a>
        );
      }
    }
  }

  return <React.Fragment key={span._key ?? idx}>{content}</React.Fragment>;
}

function renderBlockChildren(block: SanityTextBlock): React.ReactNode {
  const children = block.children ?? [];
  const markDefs = block.markDefs ?? [];
  return children.map((span, idx) => renderSpan(span, markDefs, idx));
}

export default function PortableTextRenderer({
  blocks,
}: {
  blocks: SanityBodyBlock[];
}) {
  if (!Array.isArray(blocks) || blocks.length === 0) {
    return null;
  }

  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < blocks.length) {
    const raw = blocks[i];

    // Group consecutive list items into <ul> / <ol>
    if (
      raw &&
      (raw as SanityTextBlock)._type === "block" &&
      (raw as SanityTextBlock).listItem
    ) {
      const listType = (raw as SanityTextBlock).listItem;
      const items: SanityTextBlock[] = [];

      while (
        i < blocks.length &&
        (blocks[i] as SanityTextBlock)?._type === "block" &&
        (blocks[i] as SanityTextBlock)?.listItem === listType
      ) {
        items.push(blocks[i] as SanityTextBlock);
        i++;
      }

      if (listType === "number") {
        elements.push(
          <ol
            key={`ol-${i}`}
            className="my-4 list-decimal space-y-2 pl-6 text-[16px] leading-[1.75] text-[#2f3b52]"
          >
            {items.map((item, idx) => (
              <li key={item._key ?? idx}>{renderBlockChildren(item)}</li>
            ))}
          </ol>
        );
      } else {
        elements.push(
          <ul
            key={`ul-${i}`}
            className="my-4 list-disc space-y-2 pl-6 text-[16px] leading-[1.75] text-[#2f3b52]"
          >
            {items.map((item, idx) => (
              <li key={item._key ?? idx}>{renderBlockChildren(item)}</li>
            ))}
          </ul>
        );
      }
      continue;
    }

    if (raw && (raw as SanityTextBlock)._type === "block") {
      const block = raw as SanityTextBlock;
      const key = block._key ?? `block-${i}`;
      const children = renderBlockChildren(block);

      switch (block.style) {
        case "h1":
          elements.push(
            <h2
              key={key}
              className="mt-9 font-heading text-[28px] font-semibold leading-[1.22] text-[#14213D]"
            >
              {children}
            </h2>
          );
          break;
        case "h2":
          elements.push(
            <h2
              key={key}
              className="mt-9 font-heading text-[24px] font-semibold leading-[1.26] text-[#14213D] md:text-[26px]"
            >
              {children}
            </h2>
          );
          break;
        case "h3":
          elements.push(
            <h3
              key={key}
              className="mt-7 font-heading text-[20px] font-semibold leading-[1.3] text-[#14213D]"
            >
              {children}
            </h3>
          );
          break;
        case "h4":
          elements.push(
            <h4
              key={key}
              className="mt-5 font-heading text-[18px] font-semibold text-[#14213D]"
            >
              {children}
            </h4>
          );
          break;
        case "blockquote":
          elements.push(
            <blockquote
              key={key}
              className="my-6 rounded-r-2xl border-l-4 border-[#648430] bg-[#eef5e4] px-5 py-4 text-[15.5px] italic leading-[1.7] text-[#263814]"
            >
              {children}
            </blockquote>
          );
          break;
        default:
          elements.push(
            <p
              key={key}
              className="my-4 text-[16px] leading-[1.8] text-[#2f3b52]"
            >
              {children}
            </p>
          );
      }
      i++;
      continue;
    }

    if (raw && (raw as SanityImageBlock)._type === "image") {
      const imgBlock = raw as SanityImageBlock;
      const src =
        imgBlock.asset?.url ?? buildSanityImageUrl(imgBlock.asset?._ref);
      if (src) {
        elements.push(
          <figure key={imgBlock._key ?? `img-${i}`} className="my-7">
            <img
              src={src}
              alt={imgBlock.alt || "JP Dental Care article image"}
              className="w-full rounded-2xl object-cover shadow-[0_10px_28px_rgba(28,41,71,0.09)]"
              loading="lazy"
            />
            {imgBlock.caption && (
              <figcaption className="mt-2 text-center text-[13px] text-[#4b5563]">
                {imgBlock.caption}
              </figcaption>
            )}
          </figure>
        );
      }
      i++;
      continue;
    }

    i++;
  }

  return <div>{elements}</div>;
}
