import MotorcycleIllustration from "./MotorcycleIllustration";
/** Moving mountains, road markings, motorcycle, dust, and roadside character. */
export default function AnimatedLandscape() {
  return (
    <>
      <div className="landscape" aria-hidden="true">
        <div className="mountain-track">
          {/* Both ends meet at y=235, keeping the two-copy loop connected. */}
          {[0, 1].map((copyIndex) => (
            <svg
              key={copyIndex}
              viewBox="0 0 1440 300"
              preserveAspectRatio="none"
            >
              <path d="M0 235 80 139 183 246 267 117 363 223 418 178 497 267 565 192 637 252 744 92 859 257 940 133 1035 229 1092 190 1165 267 1269 150 1324 196 1380 163 1440 235" />
              <path d="m565 192-98 108m170-48-35 48m113-169 29-39 44 62-32-10-13 9-15-9-16 15-28-7m-28 82 7 4 7-8m291 4 9-20 10 24-10-6Z" />
              <path d="M631 260c28 8 50-5 37-10m-19 26c35 9 48-1 40-8" />
            </svg>
          ))}
        </div>
      </div>
      <div className="road">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      {/* Keep the greeting positioned relative to the bike at every screen size. */}
      <div className="bike-scene">
        <MotorcycleIllustration />
        <span className="rider-greeting">Hey There!</span>
      </div>
      <div className="road-dust" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
    </>
  );
}
