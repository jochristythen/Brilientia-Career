"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import {
  products,
  metaOf,
  COMP_TEAM_PER_PERSON,
  COMP_INDIVIDU_PRICE,
  type Mode,
} from "@/lib/seed";
import { formatIDR } from "@/lib/format";
import PersonFields, {
  emptyPerson,
  personComplete,
  type PersonInfo,
} from "@/components/PersonFields";

type CompType = "" | "BPC" | "BCC";

function Section({
  step,
  title,
  children,
}: {
  step: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-card bg-white p-6 shadow-soft">
      <h2 className="flex items-center gap-3 font-heading text-lg font-semibold text-navy-ink">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brilian-blue text-sm text-white">
          {step}
        </span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function PurposeOption({
  active,
  onClick,
  title,
  desc,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  desc: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-card-sm border p-4 text-left transition-colors ${
        active ? "border-brilian-blue bg-ice-halo" : "border-mist hover:border-brilian-blue/50"
      }`}
    >
      <span className="flex items-center gap-2 font-heading font-semibold text-navy-ink">
        <span
          className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${
            active ? "border-brilian-blue" : "border-mist"
          }`}
        >
          {active && <span className="h-2 w-2 rounded-full bg-brilian-blue" />}
        </span>
        {title}
      </span>
      <span className="mt-1 block pl-6 text-sm text-slate-soft">{desc}</span>
    </button>
  );
}

export default function RegisterPage() {
  const { t, lang } = useI18n();
  const router = useRouter();
  const { addItem } = useCart();
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id ?? "";
  const product = products.find((p) => p.id === id);
  const meta = metaOf(id);

  const [mode, setMode] = useState<Mode>(meta.defaultMode ?? "individu");
  const [compType, setCompType] = useState<CompType>(
    meta.competitionSelect ? "BPC" : ""
  );
  const [individu, setIndividu] = useState<PersonInfo>(emptyPerson());
  const [leader, setLeader] = useState<PersonInfo>(emptyPerson());
  const [members, setMembers] = useState<PersonInfo[]>([
    emptyPerson(),
    emptyPerson(),
  ]);
  const [ideaHas, setIdeaHas] = useState<"" | "yes" | "no">("");
  const [ideaDesc, setIdeaDesc] = useState("");
  const [purposeType, setPurposeType] = useState<"" | "learn" | "competing">("");
  const [comp, setComp] = useState({
    name: "",
    organizer: "",
    start: "",
    end: "",
    guidebook: "",
    notes: "",
  });
  const [consent, setConsent] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <p className="text-lg text-slate-soft">{t("register.notFound")}</p>
        <Link href="/#products" className="btn-primary mt-6">
          {t("register.browse")}
        </Link>
      </div>
    );
  }

  const showMode = !!meta.supportsTeam;
  const showCompType = !!meta.competitionSelect;
  const showIdea = showCompType && compType === "BPC";
  const showPurpose = !!meta.askPurpose;
  const isTeam = showMode && mode === "team";
  const teamSize = 1 + members.length;

  const personsOk = isTeam
    ? personComplete(leader) && members.every(personComplete)
    : personComplete(individu);
  const compTypeOk = !showCompType || compType !== "";
  const ideaOk =
    !showIdea || (ideaHas !== "" && (ideaHas !== "yes" || ideaDesc.trim() !== ""));
  const compFilled =
    comp.name.trim() !== "" &&
    comp.organizer.trim() !== "" &&
    comp.start !== "" &&
    comp.end !== "";
  const purposeOk =
    !showPurpose ||
    (purposeType !== "" && (purposeType !== "competing" || compFilled));
  const canSubmit = personsOk && compTypeOk && ideaOk && purposeOk && consent;

  const previewTotal = showCompType
    ? isTeam
      ? COMP_TEAM_PER_PERSON * teamSize
      : COMP_INDIVIDU_PRICE
    : meta.priceValue;

  let stepNo = 0;
  const next = () => ++stepNo;

  function handleSubmit() {
    if (!canSubmit || !product) return;
    const category = showCompType
      ? `${compType} [${isTeam ? "Team" : "Individu"}]`
      : meta.orderCategory ?? product.name;
    const lineTotal = showCompType
      ? isTeam
        ? COMP_TEAM_PER_PERSON * teamSize
        : COMP_INDIVIDU_PRICE
      : meta.priceValue;
    const priceLabel =
      lineTotal != null
        ? { id: formatIDR(lineTotal), en: formatIDR(lineTotal) }
        : { id: product.price.id, en: product.price.en };

    addItem({
      id: crypto.randomUUID(),
      productId: product.id,
      productName: product.name,
      category,
      mode: isTeam ? "team" : "individu",
      teamSize: isTeam ? teamSize : undefined,
      lineTotal,
      priceLabel,
      details: {
        roster: isTeam ? { leader, members } : individu,
        idea: showIdea ? { ideaHas, ideaDesc } : null,
        purpose: showPurpose ? { purposeType, comp } : null,
      },
    });
    router.push("/cart");
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/#products"
        className="text-sm font-medium text-brilian-blue hover:underline"
      >
        ← {t("register.back")}
      </Link>

      <div className="mt-4">
        <h1 className="font-heading text-2xl font-bold text-navy-ink sm:text-3xl">
          {product.name}
        </h1>
        <p className="mt-1 text-slate-soft">{product.desc[lang]}</p>
      </div>

      <div className="mt-8 space-y-6">
        {showMode && (
          <Section step={next()} title={t("register.modeTitle")}>
            <div className="seg">
              {(["individu", "team"] as Mode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`seg-btn ${
                    mode === m
                      ? "bg-brilian-blue text-white"
                      : "text-slate-soft hover:text-brilian-blue"
                  }`}
                >
                  {t(`register.mode${m === "team" ? "Team" : "Individu"}`)}
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm text-slate-soft">
              {mode === "team"
                ? `${formatIDR(COMP_TEAM_PER_PERSON)} / ${t("cart.people")}`
                : formatIDR(COMP_INDIVIDU_PRICE)}
            </p>
          </Section>
        )}

        {showCompType && (
          <Section step={next()} title={t("register.compTypeTitle")}>
            <div className="seg">
              {(["BPC", "BCC"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCompType(c)}
                  className={`seg-btn ${
                    compType === c
                      ? "bg-brilian-blue text-white"
                      : "text-slate-soft hover:text-brilian-blue"
                  }`}
                >
                  {t(`register.comp${c}`)}
                </button>
              ))}
            </div>
          </Section>
        )}

        <Section step={next()} title={t("register.personalTitle")}>
          {isTeam ? (
            <div className="space-y-6">
              <p className="text-sm text-slate-soft">{t("register.teamHint")}</p>
              <div>
                <h3 className="mb-3 font-heading text-sm font-semibold uppercase tracking-wide text-brilian-blue">
                  {t("register.leader")}
                </h3>
                <PersonFields value={leader} onChange={setLeader} />
              </div>
              {members.map((m, i) => (
                <div key={i}>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-brilian-blue">
                      {t("register.member")} {i + 1}
                    </h3>
                    {members.length > 2 && (
                      <button
                        type="button"
                        onClick={() =>
                          setMembers(members.filter((_, idx) => idx !== i))
                        }
                        className="text-xs font-medium text-status-rejected-fg hover:underline"
                      >
                        {t("register.remove")}
                      </button>
                    )}
                  </div>
                  <PersonFields
                    value={m}
                    onChange={(p) =>
                      setMembers(members.map((x, idx) => (idx === i ? p : x)))
                    }
                  />
                </div>
              ))}
              {members.length < 4 && (
                <button
                  type="button"
                  onClick={() => setMembers([...members, emptyPerson()])}
                  className="btn-outline"
                >
                  + {t("register.addMember")}
                </button>
              )}
            </div>
          ) : (
            <PersonFields value={individu} onChange={setIndividu} />
          )}
        </Section>

        {showIdea && (
          <Section step={next()} title={t("register.ideaTitle")}>
            <div className="flex gap-3">
              {(["yes", "no"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setIdeaHas(v)}
                  className={`seg-btn border ${
                    ideaHas === v
                      ? "border-brilian-blue bg-ice-halo text-brilian-blue"
                      : "border-mist text-slate-soft"
                  }`}
                >
                  {t(`register.idea${v === "yes" ? "Yes" : "No"}`)}
                </button>
              ))}
            </div>
            {ideaHas === "yes" && (
              <div className="mt-4">
                <label className="field-label">{t("register.ideaDesc")}</label>
                <textarea
                  className="field-input min-h-[100px]"
                  value={ideaDesc}
                  onChange={(e) => setIdeaDesc(e.target.value)}
                  placeholder={t("register.ideaDescPlaceholder")}
                />
              </div>
            )}
            {ideaHas === "no" && (
              <p className="mt-4 rounded-card-sm bg-ice-halo px-4 py-3 text-sm text-brilian-blue">
                {t("register.ideaNoHint")}
              </p>
            )}
          </Section>
        )}

        {showPurpose && (
          <Section step={next()} title={t("register.purposeTitle")}>
            <div className="space-y-3">
              <PurposeOption
                active={purposeType === "learn"}
                onClick={() => setPurposeType("learn")}
                title={t("register.purposeLearn")}
                desc={t("register.purposeLearnDesc")}
              />
              <PurposeOption
                active={purposeType === "competing"}
                onClick={() => setPurposeType("competing")}
                title={t("register.purposeCompeting")}
                desc={t("register.purposeCompetingDesc")}
              />
            </div>
            {purposeType === "competing" && (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="field-label">{t("register.compName")}</label>
                  <input
                    className="field-input"
                    value={comp.name}
                    onChange={(e) => setComp({ ...comp, name: e.target.value })}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="field-label">
                    {t("register.compOrganizer")}
                  </label>
                  <input
                    className="field-input"
                    value={comp.organizer}
                    onChange={(e) =>
                      setComp({ ...comp, organizer: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="field-label">{t("register.compStart")}</label>
                  <input
                    type="date"
                    className="field-input"
                    value={comp.start}
                    onChange={(e) => setComp({ ...comp, start: e.target.value })}
                  />
                </div>
                <div>
                  <label className="field-label">{t("register.compEnd")}</label>
                  <input
                    type="date"
                    className="field-input"
                    value={comp.end}
                    onChange={(e) => setComp({ ...comp, end: e.target.value })}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="field-label">
                    {t("register.compGuidebook")}{" "}
                    <span className="text-slate-soft">
                      ({t("register.optional")})
                    </span>
                  </label>
                  <input
                    className="field-input"
                    value={comp.guidebook}
                    onChange={(e) =>
                      setComp({ ...comp, guidebook: e.target.value })
                    }
                    placeholder={t("register.compGuidebookPlaceholder")}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="field-label">
                    {t("register.compNotes")}{" "}
                    <span className="text-slate-soft">
                      ({t("register.optional")})
                    </span>
                  </label>
                  <textarea
                    className="field-input"
                    value={comp.notes}
                    onChange={(e) => setComp({ ...comp, notes: e.target.value })}
                    placeholder={t("register.compNotesPlaceholder")}
                  />
                </div>
              </div>
            )}
          </Section>
        )}

        <Section step={next()} title={t("register.consentTitle")}>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 rounded border-mist accent-brilian-blue"
            />
            <span className="text-sm leading-relaxed text-navy-ink">
              {t("register.consentText")}
            </span>
          </label>
        </Section>

        <div className="sticky bottom-0 -mx-4 border-t border-mist bg-frost-white/95 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-card sm:border sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div className="text-sm">
              <span className="text-slate-soft">Total: </span>
              <span className="font-heading text-lg font-bold text-brilian-blue">
                {previewTotal != null ? formatIDR(previewTotal) : t("cart.priceTBA")}
              </span>
            </div>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!canSubmit}
              className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
            >
              {t("register.submit")}
            </button>
          </div>
          {!consent && (
            <p className="mt-2 text-right text-xs text-slate-soft">
              {t("register.submitHint")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
