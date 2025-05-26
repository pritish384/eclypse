import Image from "next/image";
import { ExternalLink } from 'lucide-react';

export default function Home() {
  return (
    <div className="w-full px-4 sm:px-10 py-4 mt-10 flex flex-col items-start min-h-screen gap-5 font-[family-name:var(--font-geist-sans)]">
      <div className="flex flex-row w-full place-content-between items-end">
      <h1 className="text-5xl font-bold">Eclypse&reg;</h1>
      <span className="text-lg font-semibold tracking-tighter">
        &copy; 2025
      </span>
      </div>
      <Image
      src="/eclypse-hero.png"
      alt="Eclypse Hero"
      width={1139}
      height={530}
      className="w-full h-auto"
      style={{ maxWidth: "100%" }}
      />

      <p className="text-4xl font-extrabold mt-30 max-w-3xl leading-tight">
        Rooted in a philosophy of quiet luxury,<br />
        our garments are designed to speak softly<br />
        in cut, in movement, in presence.
      </p>

      <p className="text-xl font-bold mt-6 mb-30 max-w-2xl">
        <a
          href="https://eclypse.store"
          className="group inline-flex items-center px-5 py-2 rounded-md border border-transparent bg-transparent transition-all duration-200 underline underline-offset-4 decoration-2 hover:bg-black hover:text-white hover:decoration-transparent hover:border-black focus:outline-none"
          style={{ textUnderlinePosition: "under" }}
        >
          <span className="transform -translate-x-4 group-hover:translate-x-0 transition-all duration-300 ease-out">
        Learn more about Eclypse
          </span>
          <ExternalLink className="inline ml-2 align-baseline transition-transform duration-200 group-hover:hidden" />
        </a>
      </p>

      {/* make a grid */}
    <div className="w-full flex items-center justify-center">
      <div className="grid gap-2 max-w-7xl w-full">
        {/* Top Row: 2 images (left one wider) */}
        <div className="grid grid-cols-5 gap-2">
          <div className="relative col-span-3 aspect-[3/2]">
            <Image
              src="/grid-img-1.png"
              alt="Top Left"
              fill
              className="object-cover rounded-md"
            />
          </div>
          <div className="relative col-span-2 aspect-[3/2]">
            <Image
              src="/grid-img-2.png"
              alt="Top Right"
              fill
              className="object-cover rounded-md"
            />
          </div>
        </div>

        {/* Bottom Row: 3 equal images */}
        <div className="grid grid-cols-3 gap-2">
          {["3", "4", "5"].map((num) => (
            <div key={num} className="relative aspect-[3/2]">
              <Image
                src={`/grid-img-${num}.png`}
                alt={`Bottom ${num}`}
                fill
                className="object-cover rounded-md"
              />
            </div>
          ))}
        </div>
      </div>
    </div>

    </div>
  );
}
