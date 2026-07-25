"use client";

import type { ChangeEvent } from "react";
import { useI18n } from "@/lib/i18n";

export type PersonInfo = {
  nama: string;
  email: string;
  telp: string;
  birthDate: string;
  school: string;
};

export const emptyPerson = (): PersonInfo => ({
  nama: "",
  email: "",
  telp: "",
  birthDate: "",
  school: "",
});

export const personComplete = (p: PersonInfo) =>
  p.nama.trim() !== "" &&
  p.email.trim() !== "" &&
  p.telp.trim() !== "" &&
  p.birthDate !== "" &&
  p.school.trim() !== "";

/** Reusable Personal Information field set (Master Prompt §6 step 2). */
export default function PersonFields({
  value,
  onChange,
}: {
  value: PersonInfo;
  onChange: (p: PersonInfo) => void;
}) {
  const { t } = useI18n();
  const set =
    (k: keyof PersonInfo) => (e: ChangeEvent<HTMLInputElement>) =>
      onChange({ ...value, [k]: e.target.value });

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label className="field-label">{t("register.fName")}</label>
        <input
          className="field-input"
          value={value.nama}
          onChange={set("nama")}
          placeholder={t("register.fName")}
        />
      </div>
      <div>
        <label className="field-label">{t("register.fEmail")}</label>
        <input
          type="email"
          className="field-input"
          value={value.email}
          onChange={set("email")}
          placeholder="nama@email.com"
        />
      </div>
      <div>
        <label className="field-label">{t("register.fPhone")}</label>
        <input
          type="tel"
          className="field-input"
          value={value.telp}
          onChange={set("telp")}
          placeholder="08xxxxxxxxxx"
        />
      </div>
      <div>
        <label className="field-label">{t("register.fBirth")}</label>
        <input
          type="date"
          className="field-input"
          value={value.birthDate}
          onChange={set("birthDate")}
        />
      </div>
      <div>
        <label className="field-label">{t("register.fSchool")}</label>
        <input
          className="field-input"
          value={value.school}
          onChange={set("school")}
          placeholder={t("register.fSchool")}
        />
      </div>
    </div>
  );
}
