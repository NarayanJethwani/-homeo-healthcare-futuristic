"use client";

import Image from "next/image";
import {
  ArrowRight, CalendarDays, Check, Flower2, Focus, Layers, Leaf, MessageCircle,
  Network, Presentation, Sprout, X,
} from "lucide-react";
import { useRef, useState } from "react";
import {
  CLINICAL_CARE_TIER_OPTIONS as tiers,
  ALLOWED_CARE_DURATIONS as periods,
  calculateTierCarePeriodTotalPaise,
  calculateTierListCarePeriodTotalPaise,
  type ClinicalCareDurationWeeks,
} from "@/features/store-clinical-care/domain/types";
import s from "./CarePlans.module.css";

const order = ["acute_mild", "acute_wellness", "focused", "integrated", "complex", "advanced"] as const;
type Plan = typeof order[number];
type Panel = "ask" | "review";
const plans = {
  acute_mild: { name: "Mild Wellness Care", scope: "Single mild, recent concern", icon: Leaf, period: "2 days" },
  acute_wellness: { name: "Moderate Wellness Care", scope: "Single moderate, recent concern", icon: Sprout, period: "4 days" },
  focused: { name: tiers.focused.name, scope: "1 organ system", icon: Focus },
  integrated: { name: tiers.integrated.name, scope: "2 organ systems", icon: Flower2 },
  complex: { name: tiers.complex.name, scope: "3 organ systems", icon: Layers },
  advanced: { name: tiers.advanced.name, scope: "4+ organ systems", icon: Network },
} as const;
const periodLabel = (weeks: ClinicalCareDurationWeeks) => weeks === 1 ? "7 days" : weeks + " weeks";
const modes = [
  ["In person in Baner", "I’d like an in-person consultation at your Baner clinic in Pune. Could you share the next available slots and the clinic address?"],
  ["Online consultation", "I’d like an online consultation. Could you share the next available slots and let me know how to join?"],
  ["Help me decide", "Could you help me decide whether to visit the Baner clinic or consult online? Please share the available timings for both options."],
];
const clinic = "918446056789";
const money = (paise: number) => "₹" + (paise / 100).toLocaleString("en-IN");

export default function CarePlans() {
  const [selected, select] = useState<Plan>("focused");
  const [weeks, setWeeks] = useState<ClinicalCareDurationWeeks>(1);
  const [panel, setPanel] = useState<Panel>("ask");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const modal = useRef<HTMLDialogElement>(null);
  const [showPresentation, setShowPresentation] = useState(false);
  const presentation = useRef<HTMLDialogElement>(null);
  const draft = useRef<HTMLParagraphElement>(null);
  const plan = plans[selected];
  const text = "Hello Dr Jethwani, " + message + " Thank you.";
  const duration = (id: Plan) => {
    const item = plans[id];
    return "period" in item ? item.period : periodLabel(weeks);
  };
  const fee = (id: Plan) => calculateTierCarePeriodTotalPaise(id, weeks);
  const list = calculateTierListCarePeriodTotalPaise(selected, weeks);
  const total = fee(selected);
  const summary = [plan.name, duration(selected)].join(" · ");

  function open(view: Panel) {
    setMessage("");
    setStatus("");
    setPanel(view);
    if (!modal.current?.open) modal.current?.showModal();
  }

  function choose(id: Plan) {
    if ("period" in plans[id]) setWeeks(1);
    select(id);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Message copied.");
    } catch {
      if (draft.current) window.getSelection()?.selectAllChildren(draft.current);
      setStatus("Copy the selected text and paste it into WhatsApp.");
    }
  }

  function comparison(presenting: boolean) {
    const Heading = presenting ? "h2" : "h1";
    return (
      <div className={s.wrap}>
        <div className={s.intro}>
          <div>
            <div className={s.eyebrow}>Homeo Healthcare &nbsp; / &nbsp; Baner, Pune &amp; Online</div>
            <Heading>Choose your personalised care plan</Heading>
            <p>Fees are per person. Your doctor confirms the plan and fee before you pay.</p>
          </div>
          <div className={s.controls}>
            {presenting ? (
              <button className={s.outline} onClick={() => presentation.current?.close()}>
                <X size={18} aria-hidden />Exit presentation
              </button>
            ) : <>
              <a href="#plan-estimate" className={s.jump}>View estimate</a>
              <button className={s.outline} onClick={() => {
                setShowPresentation(true);
                presentation.current?.showModal();
              }}>
                <Presentation size={18} aria-hidden />Present plans
              </button>
              <button className={s.primary} onClick={() => open("ask")}>
                <MessageCircle size={18} aria-hidden />Ask the doctor
              </button>
            </>}
          </div>
        </div>
        <div className={s.grid} role="group" aria-label="Care plans">
          {order.map(id => {
            const { icon: Icon, name, scope } = plans[id];
            return (
              <button key={id} className={s.choice} data-plan={id} aria-pressed={id === selected}
                onClick={() => choose(id)}>
                <span className={s.cardTop}>
                  <span className={s.icon}><Icon size={23} strokeWidth={1.7} aria-hidden /></span>
                  <span className={s.name}>{name}</span>
                  <span className={s.tick} aria-hidden>{id === selected && <Check size={14} strokeWidth={3} />}</span>
                </span>
                <span className={s.scope}>{scope}</span>
                <span className={s.cardBottom}>
                  <strong>{money(fee(id))}</strong>
                  <span className={s.duration}><CalendarDays size={16} aria-hidden />{duration(id)}</span>
                </span>
              </button>
            );
          })}
        </div>
        <aside id={presenting ? undefined : "plan-estimate"} className={s.estimate} aria-label="Estimated care fee">
          <div className={s.total} aria-live="polite" aria-atomic="true">
            <b>{plan.name}</b>
            <div><strong>{money(total)}</strong> · {duration(selected)}</div>
            {list > total && <small><s>{money(list)}</s> &nbsp; You save {money(list - total)}</small>}
          </div>
          {"period" in plan ? (
            <div className={s.fixed}>{plan.scope}<br />{plan.period} of wellness care</div>
          ) : (
            <div className={s.periods} role="group" aria-label="Clinical care period">
              <span>Clinical care period</span>
              <div>{periods.map(n =>
                <button key={n} aria-pressed={weeks === n} onClick={() => setWeeks(n)}>{periodLabel(n)}</button>
              )}</div>
            </div>
          )}
          <div className={s.review}>
            {presenting ? <b>Estimated care fee</b> : (
              <button className={s.primary} onClick={() => open("review")}>
                Request doctor review <ArrowRight size={17} aria-hidden />
              </button>
            )}
            <small>Delivery to be confirmed · No payment now</small>
          </div>
        </aside>
        <p className={s.note}>Organ system counts are a guide. Several symptoms can involve the same system.</p>
      </div>
    );
  }

  return (
    <div className={s.store}>
      <section className={s.compare} id="care-pathways-pricing" aria-label="Compare care plans">
        <Image src="/store/wild-rose.webp" width={1200} height={800} alt="" className={s.art} loading="eager" fetchPriority="high" />
        {comparison(false)}
      </section>
      <dialog ref={presentation} className={s.presentation} aria-label="Present care plans"
        onClose={() => setShowPresentation(false)} data-lenis-prevent="">
        {showPresentation && comparison(true)}
      </dialog>
      <section className={s.doctor}>
        <Image src="/images/dr_jethwani_profile.png" alt="Dr Narayan Jethwani" width={155} height={155} />
        <div><div className={s.eyebrow}>Your physician</div>
          <h2>Dr Narayan Jethwani</h2>
          <p>MD (Hom.) · Baner, Pune · Online consultations</p>
          <button className={s.link} onClick={() => open("ask")}>Explore appointment options →</button>
        </div>
      </section>
      <dialog className={s.modal} ref={modal} aria-labelledby="consult-title">
        <button className={s.close} aria-label="Close" onClick={() => modal.current?.close()}><X /></button>
        <div className={s.eyebrow}>Homeo Healthcare · WhatsApp</div>
        <h2 id="consult-title">{panel === "ask" ? "Ask the doctor" : "Review your estimate"}</h2>
        {panel === "review" && <p>{summary} · {plan.scope} · {money(total)} before delivery. Your estimate stays on this page.</p>}
        <p>Choose how you’d like to consult Dr Narayan Jethwani. We’ll prepare a WhatsApp message for you.</p>
        <div className={s.modes}>{modes.map(([label, body]) =>
          <button key={label} aria-pressed={message === body} onClick={() => { setMessage(body); setStatus(""); }}>{label}</button>
        )}</div>
        <p className={s.note}>Clinic WhatsApp <b>+91 84460 56789</b></p>
        {message && <>
          <p ref={draft} className={s.draft} aria-live="polite">{text}</p>
          <a className={s.primary} href={"https://wa.me/" + clinic + "?text=" + encodeURIComponent(text)} target="_blank" rel="noopener noreferrer">Open WhatsApp ↗</a>
          <small>Edit and tap Send in WhatsApp. The clinic will confirm your appointment.</small>
          <button className={s.link} onClick={copy}>Copy message</button>
          <div role="status">{status}</div>
        </>}
      </dialog>
    </div>
  );
}
