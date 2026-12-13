import type { ProfileDetail } from "@/types/content";

export function ProfileDetails({ details }: { details: ProfileDetail[] }) {
  return (
    <dl className="mt-3 flex flex-col gap-4 border-t border-line pt-7 text-sm tracking-[1.5px] uppercase">
      {details.map(({ label, value }) => (
        <div key={label} className="flex items-center justify-between gap-4">
          <dt className="font-semibold text-muted">{label}</dt>
          <dd className="text-right font-bold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
