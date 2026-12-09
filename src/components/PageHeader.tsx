import React from "react";
import { Link } from "react-router-dom";

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface PageHeaderProps {
  badge?: string;
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
}

const PageHeader: React.FC<PageHeaderProps> = ({
  badge,
  title,
  description,
  breadcrumbs,
}) => {
  return (
    <div className="bg-[#041633] text-white pt-28 pb-10 sm:pt-32 sm:pb-12 border-b border-white/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-3" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-brand-gold transition-colors">Home</Link>
            {breadcrumbs.map((b, idx) => (
              <React.Fragment key={idx}>
                <span className="text-slate-600">/</span>
                {b.path ? (
                  <Link to={b.path} className="hover:text-brand-gold transition-colors">
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-slate-200">{b.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        {badge && (
          <div className="text-[11px] font-bold text-brand-gold uppercase tracking-wider mb-2">
            {badge}
          </div>
        )}

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
          {title}
        </h1>

        {description && (
          <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default PageHeader;
