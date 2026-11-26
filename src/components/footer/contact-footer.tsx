import { contact } from "@/content/portfolio";
import { ContactScene } from "@/components/illustrations/contact-scene";

export function ContactFooter() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="relative mx-auto mt-14 max-w-360 scroll-mt-8 sm:mt-20"
    >
      <div className="relative z-10 mx-auto mb-4 w-[90%] rounded-4xl border-2 border-black bg-white p-5 text-center sm:absolute sm:top-[18%] sm:left-[50.5%] sm:mb-0 sm:w-[34%] sm:-translate-x-1/2 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:text-[clamp(0.75rem,1.67vw,1.5rem)]">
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
      <div className="overflow-hidden">
        <ContactScene className="footer-scene block h-auto w-full max-sm:mt-[-30%]" />
      </div>
    </footer>
  );
}
