import { Suspense } from "react";
import type { Metadata } from "next";
import BlogPostClient from "../../components/BlogPostClient";
import SiteFooter from "../../components/SiteFooter";

export const metadata: Metadata = {
  title: "Dental Blog | JP Dental Care — Paramathi Velur",
  description:
    "Read dentist-reviewed dental guides and tips from JP Dental Care, Paramathi Velur.",
};

export default function BlogPostPage() {
  return (
    <>
      <main className="flex w-full flex-1 flex-col bg-[#f8fbfc]">
        <Suspense
          fallback={
            <div className="mx-auto max-w-3xl px-5 py-20 text-center text-[15px] text-[#4b5563]">
              Loading article...
            </div>
          }
        >
          <BlogPostClient />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
