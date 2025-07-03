interface PageHeaderProps {
  title: string;
  description?: string;
}

export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="mb-8">
      <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">{title}</h1>
      {description && <p className="text-neutral-400 text-lg max-w-2xl">{description}</p>}
    </div>
  );
}
