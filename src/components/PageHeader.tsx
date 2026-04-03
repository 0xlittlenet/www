const PageHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="text-center py-12">
    <h1 className="text-4xl font-bold text-foreground mb-3">{title}</h1>
    {subtitle && <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);

export default PageHeader;
