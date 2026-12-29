import Image from "next/image";
import { business } from "@/lib/config/business";
import {
  formatPrice,
  serviceGroups,
  services,
  type Service,
  type ServiceGroup,
} from "@/lib/config/services";

function menuPrice(pence: number) {
  return pence % 100 === 0 ? `£${pence / 100}` : formatPrice(pence);
}

function menuDuration(minutes: number) {
  if (minutes === 60) return "1 hr";
  if (minutes > 60 && minutes % 60 === 0) return `${minutes / 60} hr`;
  return `${minutes} min`;
}

function ServiceRow({ service }: { service: Service }) {
  return (
    <a className="m-row" href={business.bookingUrl} target="_blank" rel="noreferrer">
      <span className="m-name">
        {service.name}
        <span className="m-sub">
          {menuDuration(service.durationMinutes)}
          {service.description ? ` · ${service.description}` : ""}
        </span>
      </span>
      <span className="m-lead" aria-hidden />
      <span className="m-meta">
        <span className="m-price">{menuPrice(service.pricePence)}</span>
        <span className="m-go" aria-hidden>
          <svg viewBox="0 0 16 16" fill="none">
            <path
              d="M6 3.5 10.5 8 6 12.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
    </a>
  );
}

function MenuGroup({ group }: { group: ServiceGroup }) {
  const label = serviceGroups.find((item) => item.id === group)?.label;
  const items = services.filter((service) => service.group === group);
  if (!label || items.length === 0) return null;

  return (
    <div className="menu-grp">
      <h4>{label}</h4>
      {items.map((service) => (
        <ServiceRow key={service.id} service={service} />
      ))}
    </div>
  );
}

export function ServicesList({
  heading = "Prices & Services",
  intro = "Pick a service and book that time. The price on the menu is the price you pay.",
  pageStart = false,
}: {
  heading?: string;
  intro?: string;
  pageStart?: boolean;
}) {
  const featured = services.find((service) => service.featured);
  const TitleTag = pageStart ? "h1" : "h2";

  return (
    <section id="services" className={pageStart ? "club-menu club-menu-start" : "club-menu"}>
      <div className="wrap">
        <div className="menu-head">
          <span className="label">The menu</span>
          <TitleTag>{heading}</TitleTag>
          <p>{intro}</p>
        </div>

        {featured ? (
          <a className="signature" href={business.bookingUrl} target="_blank" rel="noreferrer">
            <div className="img">
              <Image
                src="/images/cuts/cut-hot-towel-shave.jpg"
                alt="Hot towel and shave during the Gold Package"
                fill
                sizes="(min-width: 720px) 42vw, 100vw"
              />
            </div>
            <div className="body">
              <div className="tagline">Signature · The full sitting</div>
              <h3>{featured.name}</h3>
              {featured.description ? (
                <p className="desc">
                  {featured.description}. The full treatment, start to finish, in one chair.
                </p>
              ) : null}
              <div className="foot">
                <div className="pr">
                  {menuPrice(featured.pricePence)}
                  <small>{menuDuration(featured.durationMinutes)}</small>
                </div>
                <span className="btn btn-out">Book this →</span>
              </div>
            </div>
          </a>
        ) : null}

        <div className="menu-cols">
          <div>
            <MenuGroup group="hair" />
          </div>
          <div>
            <MenuGroup group="beard" />
            <MenuGroup group="packages" />
          </div>
        </div>

        <div className="menu-foot">
          <a className="btn btn-brass" href={business.bookingUrl} target="_blank" rel="noreferrer">
            Book online
          </a>
          <p className="menu-note">
            Pick a time online, or call Omer on {business.phoneDisplay}.
          </p>
        </div>
      </div>
    </section>
  );
}
