"use client";

import { useI18n } from "@/lib/i18n";
import type { MenteeRow } from "@/lib/seed";
import InitialsAvatar from "@/components/InitialsAvatar";
import StatusBadge from "@/components/StatusBadge";

export default function MenteesTable({ mentees }: { mentees: MenteeRow[] }) {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <div className="text-center">
        <h1 className="font-heading text-3xl font-bold text-navy-ink sm:text-4xl">
          {t("mentees.title")}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-slate-soft">
          {t("mentees.subtitle")}
        </p>
      </div>

      <div className="mt-10 overflow-x-auto rounded-card bg-white shadow-soft">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-mist font-heading text-xs uppercase tracking-wider text-slate-soft">
              <th className="px-5 py-4 font-semibold">{t("mentees.colName")}</th>
              <th className="px-5 py-4 font-semibold">{t("mentees.colCategory")}</th>
              <th className="px-5 py-4 font-semibold">{t("mentees.colStatus")}</th>
            </tr>
          </thead>
          <tbody>
            {mentees.map((row) => (
              <tr
                key={row.id}
                className="border-b border-mist/50 last:border-0 hover:bg-ice-halo/60"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <InitialsAvatar
                      name={row.name}
                      photoUrl={row.photoUrl}
                      sizeClass="h-9 w-9 text-xs"
                    />
                    <span className="font-medium text-navy-ink">{row.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-slate-soft">{row.category}</td>
                <td className="px-5 py-3.5">
                  <StatusBadge
                    status={row.status}
                    detail={
                      row.status === "ONGOING" && row.sessionsDone != null
                        ? `${row.sessionsDone}/${row.sessionsTotal} ${t("mentees.sessions")}`
                        : undefined
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
