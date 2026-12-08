import logos from "@/components/illustrations/brand-paths.json";

const brandNames = [
  "Signature brand mark",
  "Chalo Bus",
  "misa",
  "WeSchool",
  "Complimento",
  "SMOOR",
  "Arzurat",
  "SPJIMR",
  "ask Nivi",
  "fixmyscore",
  "Monogram brand mark",
  "Zabella",
  "CAO Jewellery",
  "Fratelli Vineyards",
  "CherryBlossom",
  "Diamond Sorrie",
  "Skylish Pet Food",
  "Kalakarihaath",
];

export function Brands() {
  return (
    <section aria-labelledby="brand-title">
      <h2
        id="brand-title"
        className="mb-6 text-center text-base font-medium sm:mb-9 sm:text-xl"
      >
        Brands I worked with
      </h2>
      <div
        className="brand-marquee overflow-hidden"
        tabIndex={0}
        aria-label="Brand logos. Focus or hover to pause animation."
      >
        <div className="brand-marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className="flex shrink-0 items-center gap-10 pr-10 sm:gap-16 sm:pr-16"
            >
              {logos.map(({ viewBox, d }, index) => (
                <li
                  key={index}
                  className="flex h-24 w-36 shrink-0 items-center justify-center sm:h-28 sm:w-44"
                >
                  <svg
                    viewBox={viewBox}
                    role="img"
                    aria-label={brandNames[index]}
                    className="h-full w-full fill-current"
                  >
                    <path d={d} fillRule="evenodd" />
                  </svg>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
