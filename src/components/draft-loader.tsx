export default function DraftLoader({ label }: { label: string }) {
  return (
    <span role="status" className="draft-loader-stack inline-block max-w-full overflow-hidden text-center text-sm text-gray-600 dark:text-gray-300">
      <span aria-hidden="true" className="draft-loader-icon" />
      <span className="draft-loader-label">{label}</span>
    </span>
  );
}
