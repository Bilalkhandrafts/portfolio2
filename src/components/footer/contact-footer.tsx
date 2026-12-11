import { contact } from "@/content/portfolio";
import { ContactScene } from "@/components/illustrations/contact-scene";

export function ContactFooter() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="relative mx-auto mt-14 max-w-360 scroll-mt-8 sm:mt-20"
    >
      <div className="relative mx-auto aspect-590/420 w-[72%] sm:static sm:aspect-auto sm:w-full">
        <svg
          aria-hidden="true"
          viewBox="440 60 590 420"
          fill="none"
          className="absolute inset-0 h-full w-full overflow-visible sm:hidden"
        >
          <path
            d="M1051.31 225.086L1107.32 240.551M1023.86 138.114L1073.9 116.643M979.74 58.2983L1007.12 7.04832"
            stroke="#111111"
            strokeWidth="6.35232"
            strokeLinecap="round"
          />
          <path
            d="M503.445 208.715C456.037 90.1952 681.225 19.0833 752.337 113.899C859.005 30.9353 1036.78 137.603 953.821 244.271C1048.64 327.235 894.561 445.755 799.745 386.495C716.781 493.163 503.445 445.755 539.001 350.939C432.333 339.087 420.481 232.419 503.445 208.715Z"
            fill="white"
            stroke="#111111"
            strokeWidth="6"
          />
        </svg>
        <div className="absolute top-[28%] left-1/2 z-10 w-[76%] -translate-x-1/2 text-center text-[clamp(0.625rem,2.6vw,1rem)] leading-snug sm:top-[18%] sm:left-[50.5%] sm:w-[34%] sm:text-[clamp(0.75rem,1.67vw,1.5rem)] sm:leading-normal">
          <h2 id="contact-title">Call me at</h2>
          <a
            href={`tel:${contact.telephone}`}
            className="font-bold hover:underline"
          >
            {contact.phone}
          </a>
          <p className="mt-2 lg:mt-5">And if you are shy, just email me at</p>
          <a
            href={`mailto:${contact.email}`}
            className="wrap-break-word font-bold hover:underline"
          >
            {contact.email}
          </a>
        </div>
      </div>
      <div className="relative max-sm:mt-[-30%]">
        <ContactScene className="footer-scene block h-auto w-full" />
      <a
        href="#home"
        aria-label="Back to top"
        title="Back to top"
        className="absolute right-[max(28px,5.7%)] bottom-[calc(23.6%+12px)] z-20 grid size-12 translate-x-1/2 place-items-center rounded-full border-2 border-[#111] bg-[#dcfa37] text-[#111] shadow-[3px_3px_0_#111] transition-transform hover:-translate-y-1 focus-visible:-translate-y-1 motion-reduce:transition-none sm:size-14"
      >
        <svg
          aria-hidden="true"
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 20V4M5 11l7-7 7 7" />
        </svg>
      </a>
      </div>
    </footer>
  );
}
