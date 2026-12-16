import { contactFaqs } from "@/lib/config/seo";
import { cn, sectionPadY } from "@/lib/utils";

export function ContactFaq() {
  return (
    <section
      aria-labelledby="contact-faq-heading"
      className={cn("bg-cream text-ink", sectionPadY)}
    >
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="mx-auto max-w-[620px] text-center">
          <p className="kicker text-[11.5px] text-ink/70">
            Questions
          </p>
          <h2
            id="contact-faq-heading"
            className="display mt-3 text-ink"
          >
            Before you visit.
          </h2>
        </div>
        <dl className="mt-12 grid gap-x-16 gap-y-0 md:grid-cols-2">
          {contactFaqs.map((item) => (
            <div
              key={item.question}
              className="border-b border-ink/10 py-6"
            >
              <dt className="header-wordmark text-[22px] leading-snug text-ink">
                {item.question}
              </dt>
              <dd className="mt-3 text-[15.5px] leading-7 text-ink/70">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
