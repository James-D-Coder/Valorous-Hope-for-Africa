import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { MediaGalleryInteractive } from "@/components/sections/MediaGalleryInteractive";

export const metadata: Metadata = {
  title: "Media & Gallery",
  description:
    "Original VHAY field photographs and documented videos showcasing vocational training, equipment handovers, school support, medical outreaches, and Ebonyi community visits.",
};

export default function MediaPage() {
  return (
    <main>
      <PageHero
        breadcrumb="Media & Gallery"
        title="Original Photographs &"
        highlight="Documented Field Stories"
        description="Every image and video in this archive documents authentic VHAY activities, beneficiaries, and community engagements — never stock imagery passed off as impact."
      />

      <section className="py-12 sm:py-16 bg-[var(--vhay-ivory)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MediaGalleryInteractive />
        </div>
      </section>
    </main>
  );
}
