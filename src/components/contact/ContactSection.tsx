import { contactData } from "@/data/contactData";
import Link from "next/link";
import ContactForm from "./ContactForm";
import ContactOrbital from "./ContactOrbital";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="min-h-[100svh] bg-[#10121A] p-3 text-[#17181D] sm:p-4 lg:p-6"
    >
      <div className="mx-auto flex min-h-[calc(100svh-1.5rem)] max-w-[1320px] flex-col overflow-hidden rounded-[16px] bg-[#F5F6F8] p-4 sm:min-h-[calc(100svh-2rem)] sm:p-6 lg:min-h-[calc(100svh-3rem)] lg:p-8">
        <header className="border-b border-[#DADDE3] pb-4 pt-2 sm:pb-5">
          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-3 whitespace-nowrap text-base font-bold tracking-[0.01em] text-[#07101D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6381CE]"
          >
            <span aria-hidden="true" className="size-2.5 bg-[#6381CE]" />
            ASHISH CHAUDHARY<span className="-ml-2 text-[#6381CE]">.</span>
          </Link>
          <div className="flex items-center justify-between gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7188D2] sm:text-xs">
              {contactData.formEyebrow}
            </p>
            <p className="pr-10 text-right text-[10px] font-medium uppercase tracking-[0.12em] text-[#444954] sm:pr-12 sm:text-xs">
              {contactData.topStatements.right}
            </p>
          </div>
        </header>

        <div className="grid flex-1 gap-4 pt-4 sm:pt-6 md:grid-cols-[minmax(0,0.62fr)_minmax(0,1fr)] md:gap-0">
          <div className="relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-xl bg-[#171B27] px-5 py-6 text-white sm:px-7 sm:py-8 md:min-h-0 md:rounded-r-none md:rounded-l-xl lg:px-9">
            <div className="relative z-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.17em] text-[#A6B6E9] sm:text-xs">
                {contactData.eyebrow}
              </p>
              <h1
                id="contact-heading"
                className="mt-4 text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.045em]"
              >
                {contactData.heading.before}
                <span className="text-[#A6B6E9]">
                  {contactData.heading.highlight}
                </span>
              </h1>
              <p className="mt-4 max-w-[18rem] text-sm leading-6 text-[#B9BECA]">
                {contactData.topStatements.left}
              </p>
            </div>

            <div className="relative my-2 flex min-h-[190px] flex-1 items-center justify-center">
              <ContactOrbital />
            </div>

            <p className="relative z-10 text-[10px] font-medium uppercase tracking-[0.16em] text-[#D4D9E7] sm:text-xs">
              {contactData.supportingWords.join(" ")}
            </p>
          </div>

          <div className="flex items-center rounded-xl bg-[#F5F6F8] px-5 py-6 sm:px-7 sm:py-8 md:rounded-l-none md:rounded-r-xl lg:px-10">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
