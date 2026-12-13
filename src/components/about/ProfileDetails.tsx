import type { ProfileDetail } from "@/types/content";

/**
 * Profile details as a ruled list: a muted label and a bold value per row.
 * Rows put the label left and value right; pass `stacked` styles through
 * `className` to put the label above the value in narrow columns.
 */
export function ProfileDetails({
  details,
  className = "",
}: {
  details: ProfileDetail[];
  className?: string;
}) {
  return (
    <dl
      className={`flex flex-col gap-4 border-t border-line pt-7 text-sm tracking-[1.5px] uppercase ${className}`}
    >
      {details.map(({ label, value }) => (
        <div key={label} className="flex items-center justify-between gap-4">
          <dt className="font-semibold text-muted">{label}</dt>
          <dd className="text-right font-bold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
