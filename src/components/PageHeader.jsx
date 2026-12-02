import { Link } from 'react-router-dom';

export default function PageHeader({ title, subtitle, breadcrumbs }) {
  return (
    <section className="bg-deep-navy text-light-on-primary py-gutter-xl px-gutter-lg border-b-2 border-muted-gold">
      <div className="max-w-7xl mx-auto flex flex-col gap-gutter-sm">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-gutter-xs text-body-sm text-light-primary-container"
        >
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <span key={crumb.label} className="inline-flex items-center gap-gutter-xs">
                {idx > 0 && (
                  <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                    chevron_right
                  </span>
                )}
                {isLast || !crumb.to ? (
                  <span className="text-muted-gold" aria-current={isLast ? 'page' : undefined}>
                    {crumb.label}
                  </span>
                ) : (
                  <Link to={crumb.to} className="hover:text-muted-gold">
                    {crumb.label}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary">
          {title}
        </h1>
        {subtitle && (
          <p className="font-body text-body-lg text-light-primary-container max-w-prose">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
