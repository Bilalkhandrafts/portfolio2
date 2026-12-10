import { Brands } from "@/components/brands/brands";
import { ContactFooter } from "@/components/footer/contact-footer";
import HeroSection from "@/components/hero/HeroSection";

import { ProjectGallery } from "@/components/gallery/project-gallery";
import { UiCarousel } from "@/components/gallery/ui-carousel";
import { collections } from "@/content/portfolio";

export default function Home() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to work
      </a>
      <HeroSection />
      <main
        id="work"
        className="mx-auto mt-12 max-w-[87rem] space-y-12 px-5 sm:mt-20 sm:space-y-20 sm:px-[5.5%]"
      >
        {collections.map((collection) => (
          collection.id === "ui" ? (
            <UiCarousel key={collection.id} collection={collection} />
          ) : (
            <ProjectGallery key={collection.id} collection={collection} />
          )
        ))}
        <Brands />
      </main>
      <ContactFooter />
    </>
  );
}
