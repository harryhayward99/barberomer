import { contactFaqs } from "@/lib/config/seo";
import { cn, sectionPadY } from "@/lib/utils";

export function ContactFaq() {
  return (
    <section
      aria-labelledby="contact-faq-heading"
      className={cn("bg-cream", sectionPadY)}
    >
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="mx-auto max-w-[620px] text-center">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.34em] text-barber">
            Questions
          </p>
          <h2
            id="contact-faq-heading"
            className="mt-3 font-heading text-[40px] font-medium leading-[1.05] tracking-tight lg:text-[50px]"
          >
            Before you visit.
          </h2>
        </div>
        <dl className="mt-12 grid gap-x-16 gap-y-0 md:grid-cols-2">
          {contactFaqs.map((item) => (
            <div
              key={item.question}
              className="border-b py-6"
              style={{ borderBottomColor: "rgba(32, 25, 15, 0.12)" }}
            >
              <dt className="font-heading text-[22px] font-medium leading-snug text-ink">
                {item.question}
              </dt>
              <dd className="mt-3 text-[15.5px] leading-7 text-muted">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
