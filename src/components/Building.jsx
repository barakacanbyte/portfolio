import { building } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";

const Label = ({ children }) => (
  <p className="text-sm font-semibold uppercase tracking-wider text-primary-dark">
    {children}
  </p>
);

const Tag = ({ children, filled = false }) => (
  <span
    className={`inline-block px-3 py-1 rounded-full text-xs sm:text-sm ${
      filled
        ? "bg-primary-dark text-white"
        : "border border-primary text-black bg-white"
    }`}
  >
    {children}
  </span>
);

const LinkButton = ({ href, children, primary = false }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={
      primary
        ? "px-6 py-3 rounded-full bg-primary-dark text-white font-medium text-center hover:bg-black transition-colors duration-300"
        : "button-hover-effect px-6 py-3 rounded-full border border-primary-dark bg-white font-medium text-center"
    }
  >
    <span>{children} ↗</span>
  </a>
);

const Role = ({ children }) => (
  <div className="border-l-2 border-primary pl-3 py-0.5">
    <p className="text-sm sm:text-base font-medium">{children}</p>
  </div>
);

const ScreenshotSlot = ({ image, name }) =>
  image ? (
    <img
      src={image}
      alt={`${name} workspace screenshot`}
      className="w-full h-auto rounded-lg border border-muted shadow-sm"
    />
  ) : (
    <div
      className="w-full aspect-[16/10] rounded-lg border border-dashed border-primary bg-muted flex flex-col items-center justify-center gap-3 text-center p-6"
      aria-hidden
    >
      <i className="fas fa-shield-halved text-4xl text-primary" />
      <span className="text-2xl font-semibold">{name}</span>
      <span className="text-secondary text-sm">
        Systems · Risks · Controls · Evidence
      </span>
    </div>
  );

const Building = () => {
  const { company, product } = building;

  return (
    <section id="building" className="bg-muted py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="What I'm building" number="02" />

        {/* 1. The company */}
        <article className="bg-white rounded-2xl p-6 sm:p-10 flex flex-col gap-5">
          <Label>{company.label}</Label>
          <h3 className="text-3xl sm:text-4xl font-semibold">
            {company.name}
            <span className="text-secondary font-normal">
              : {company.tagline.toLowerCase()}
            </span>
          </h3>
          <p className="text-secondary text-base sm:text-lg leading-relaxed max-w-3xl">
            {company.text} Our motto is{" "}
            <span className="text-black font-medium">
              &ldquo;{company.motto}&rdquo;
            </span>
          </p>
          <ul className="flex flex-wrap gap-2" aria-label="What Braintel does">
            {company.services.map((service) => (
              <li key={service}>
                <Tag>{service}</Tag>
              </li>
            ))}
          </ul>
          <Role>My role: {company.role}</Role>
          <div className="flex flex-wrap gap-3 pt-1">
            <LinkButton href={company.url}>{company.linkLabel}</LinkButton>
          </div>
        </article>

        {/* Connector: grcHero comes from Braintel */}
        <div className="flex flex-col items-center py-2" aria-hidden>
          <div className="w-px h-8 bg-primary" />
          <span className="text-sm text-primary-dark font-medium px-4 py-1.5 rounded-full border border-primary bg-white">
            Braintel is building
          </span>
          <div className="w-px h-8 bg-primary" />
          <i className="fas fa-chevron-down text-primary text-xs -mt-1" />
        </div>

        {/* 2. The product */}
        <article className="bg-white rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center border-2 border-primary">
          <div className="flex flex-col gap-5 min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <Label>{product.label}</Label>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-green-100 text-green-800">
                <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
                {product.badge}
              </span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-semibold">
              {product.name}
              <span className="text-secondary font-normal">
                : {product.tagline.toLowerCase()}
              </span>
            </h3>
            <p className="text-secondary text-base sm:text-lg leading-relaxed">
              {product.text}
            </p>
            <Role>My role: {product.role}</Role>
            <ul className="flex flex-wrap gap-2" aria-label="grcHero tech">
              {product.tech.map((t) => (
                <li key={t}>
                  <Tag filled>{t}</Tag>
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              {product.links.map((link) => (
                <LinkButton
                  key={link.href}
                  href={link.href}
                  primary={link.primary}
                >
                  {link.label}
                </LinkButton>
              ))}
            </div>
          </div>
          <ScreenshotSlot image={product.image} name={product.name} />
        </article>
      </div>
    </section>
  );
};

export default Building;
