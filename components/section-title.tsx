export function SectionTitle({
  title,
  description,
  className = "",
  id,
}: {
  title: string;
  description?: string;
  className?: string;
  id?: string;
}) {
  return (
    <div className={"section-heading " + className}>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export function PageHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="page-heading page-wrap">
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}
