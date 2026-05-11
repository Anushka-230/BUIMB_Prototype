const SectionHeading = ({ badge, title, highlight, description, align = "center", className = "" }) => {
  const alignmentCls = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  }[align];

  return (
    <div className={`mb-12 md:mb-16 ${alignmentCls} ${className} max-w-3xl`}>
      {badge && (
        <div className={`inline-flex items-center gap-2 px-4 py-1.5 bg-brand-red/10 border border-brand-red/20 rounded-full mb-6 ${align === "center" ? "mx-auto" : ""}`}>
          <span className="text-brand-red text-xs font-bold tracking-wider uppercase">
            {badge}
          </span>
        </div>
      )}
      
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-5 leading-tight tracking-tight">
        {title}{" "}
        {highlight && <span className="text-brand-red">{highlight}</span>}
      </h2>
      
      {description && (
        <p className="text-base md:text-lg text-gray-500 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
