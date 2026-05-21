import React from "react";
import { Link } from "react-router-dom";

function PageBanner({ title, breadcrumbs }) {
  return (
    <section className="bg-[#F6F5FF] py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-[#101750]">
          {title}
        </h1>
        <div className="flex items-center gap-2 mt-2 text-sm">
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={index}>
              {index > 0 && <span className="text-gray-400">.</span>}
              {crumb.link ? (
                <Link
                  to={crumb.link}
                  className="text-[#0D0E43] hover:text-[#FB2E86] transition-colors"
                >
                  {crumb.name}
                </Link>
              ) : (
                <span className="text-[#FB2E86] font-medium">{crumb.name}</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PageBanner;
