export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-10">
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-sm text-zinc-400 sm:text-base">{subtitle}</p>
      )}
    </div>
  );
}
