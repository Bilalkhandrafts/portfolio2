/** Decorative four-point star; rotation is controlled by hero-section.css. */
export function Star({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`star ${className}`}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m20 2 3.5 14.5L38 20l-14.5 3.5L20 38l-3.5-14.5L2 20l14.5-3.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}
/** Original outline cat used only above the navigation pill. */
export function NavigationCat({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 52"
      fill="white"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <path d="M74 38c23 3 26-16 16-14M13 41c-8-1-8-10-3-13l5-4 2-15 12 8c8-3 15-3 22 0L62 9l4 15c9 3 14 10 12 17Z" />
      <path
        d="m25 28 3 1m21-1 3 1m-16 5 3 2 3-2M17 36l-10-2m11 5-10 2m49-5 11-2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Supplied Frame.svg cat, used only above the B in Bilal. */
export function Cat({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 77 59"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M56.3652 49.4839C63.9781 48.2151 66.833 44.4086 64.9297 38.0645C63.6609 34.8925 61.7577 34.2581 59.2201 36.1613"
        strokeWidth="1.04677"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#1A1A1A"
      />
      <path
        d="M21.1555 54.242C17.3491 52.9731 16.2389 50.5941 17.8249 47.1049C15.2872 44.25 15.7631 41.5538 19.2523 39.0162C17.9835 35.5269 19.4109 33.4651 23.5346 32.8307C25.4378 30.9274 27.6582 30.6102 30.1959 31.8791H46.3733C48.9109 30.6102 51.1313 30.9274 53.0346 32.8307C57.1582 33.4651 58.5856 35.5269 57.3168 39.0162C60.8061 41.5538 61.2819 44.25 58.7442 47.1049C60.3303 50.5941 59.22 52.9731 55.4136 54.242H21.1555Z"
        fill="#FBFAF6"
        strokeWidth="1.04677"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#1A1A1A"
      />
      <path
        d="M26.8651 24.7419C24.9619 22.2043 25.2791 19.9839 27.8167 18.0807C27.1823 14.9086 28.4511 13.0054 31.6232 12.371C33.5264 9.83334 35.7468 9.19893 38.2845 10.4678C40.8221 9.19893 43.0425 9.83334 44.9457 12.371C48.1178 13.0054 49.3866 14.9086 48.7522 18.0807C51.2898 19.9839 51.607 22.2043 49.7038 24.7419C50.3382 27.914 49.0694 29.8172 45.8974 30.4516C43.3597 32.3548 40.8221 32.6721 38.2845 31.4032C35.7468 32.6721 33.2092 32.3548 30.6716 30.4516C27.4995 29.8172 26.2307 27.914 26.8651 24.7419Z"
        fill="#FBFAF6"
        strokeWidth="1.04677"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#1A1A1A"
      />
      <path
        d="M29.2443 14.2742L27.8169 7.13712L33.5266 11.4194M47.325 14.2742L48.7524 7.13712L43.0427 11.4194"
        strokeWidth="1.04677"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#1A1A1A"
      />
      <path
        d="M31.6233 20.9355H35.9055M40.6636 20.9355H44.9459"
        strokeWidth="1.04677"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#1A1A1A"
      />
      <path
        d="M34.0021 23.3145C34.5277 23.3145 34.9538 22.8885 34.9538 22.3629C34.9538 21.8374 34.5277 21.4113 34.0021 21.4113C33.4766 21.4113 33.0505 21.8374 33.0505 22.3629C33.0505 22.8885 33.4766 23.3145 34.0021 23.3145Z"
        fill="#1A1A1A"
      />
      <path
        d="M42.5666 23.3145C43.0922 23.3145 43.5182 22.8885 43.5182 22.3629C43.5182 21.8374 43.0922 21.4113 42.5666 21.4113C42.041 21.4113 41.615 21.8374 41.615 22.3629C41.615 22.8885 42.041 23.3145 42.5666 23.3145Z"
        fill="#1A1A1A"
      />
      <path
        d="M38.2845 25.6936L39.2361 24.7419H37.3329L38.2845 25.6936ZM38.2845 25.6936C37.3329 26.6452 36.3813 26.9624 35.4297 26.6452M38.2845 25.6936C39.2361 26.6452 40.1878 26.9624 41.1394 26.6452"
        strokeWidth="1.04677"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#1A1A1A"
      />
      <path
        d="M30.6716 25.2177L24.4861 24.2661M30.6716 26.6452L24.4861 27.5968M45.8974 25.2177L52.0829 24.2661M45.8974 26.6452L52.0829 27.5968"
        strokeWidth="0.666129"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#1A1A1A"
      />
      <path
        d="M30.6714 32.3548C35.7467 34.5753 40.8219 34.5753 45.8972 32.3548"
        strokeWidth="2.37903"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#D4F22B"
      />
      <path
        d="M30.6714 54.2419C30.6714 51.7043 31.623 50.4355 33.5262 50.4355C35.4295 50.4355 36.3811 51.7043 36.3811 54.2419M40.1875 54.2419C40.1875 51.7043 41.1391 50.4355 43.0424 50.4355C44.9456 50.4355 45.8972 51.7043 45.8972 54.2419"
        strokeWidth="1.04677"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#1A1A1A"
      />
    </svg>
  );
}
