import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Colleges",
  description:
    "Explore our Medical College in Ambassa, Tripura, and Nursing College in Nimta, Kolkata.",
};

const colleges = [
  {
    title: "Medical College",
    location: "Ambassa, Tripura",
    href: "/medical-college",
    image: "/banner/hero2.webp",
    description:
      "Medical education, clinical learning and compassionate healthcare.",
    alt: "Medical College campus concept",
  },
  {
    title: "Nursing College",
    location: "Nimta, Kolkata",
    href: "/nursing-college",
    image: "/nursing/nimta-campus.webp",
    description:
      "Professional nursing education and hospital-integrated clinical training.",
    alt: "Proposed Nimta Nursing College building",
  },
];

export default function CollegeSelectionPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#f5f7fb] text-navy">

      <main className="flex flex-1 items-center justify-center px-5 py-8 sm:px-8 lg:py-12">

        <div className="grid w-full max-w-[1050px] gap-5 md:grid-cols-2 lg:gap-6">

          {colleges.map((college) => (
            <Link
              key={college.href}
              href={college.href}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-navy/10 bg-white shadow-sm transition-all duration-300 hover:border-red/40 hover:shadow-xl motion-safe:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
            >
              {/* Campus Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-light-blue">

                <Image
                  src={college.image}
                  alt={college.alt}
                  fill
                  priority
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />

              </div>

              {/* College Details */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">

                <h2 className="text-[26px] font-bold leading-tight tracking-tight sm:text-[30px]">
                  {college.title}
                </h2>

                <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-navy/70">
                  <MapPin
                    className="size-4 shrink-0 text-red"
                    aria-hidden="true"
                  />
                  {college.location}
                </p>

                <p className="mb-5 mt-3 text-sm leading-relaxed text-muted-foreground">
                  {college.description}
                </p>

                {/* Explore Button */}
                <div className="mt-auto flex items-center justify-between border-t border-navy/10 pt-4">

                  <span className="text-sm font-semibold transition-colors group-hover:text-red">
                    Explore {college.title}
                  </span>

                  <span className="flex size-10 items-center justify-center rounded-lg bg-navy text-white transition-colors duration-300 group-hover:bg-red">
                    <ArrowUpRight
                      className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>

                </div>
              </div>

              {/* Hover Accent */}
              <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100" />

            </Link>
          ))}

        </div>
      </main>

      <footer className="px-5 py-4 text-center text-xs text-navy/50">
        © {new Date().getFullYear()} H P Ghosh Memorial Foundation.
        All rights reserved.
      </footer>

    </div>
  );
}