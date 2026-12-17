"use client";

import Image from "next/image";
import { ArrowRight, Flower2, MessageCircle, Signpost, Sprout, X } from "lucide-react";
import { useRef, useState } from "react";
import {
  CLINICAL_CARE_TIER_OPTIONS as tiers,
  ALLOWED_CARE_DURATIONS as periods,
  calculateTierCarePeriodTotalPaise,
  calculateTierListCarePeriodTotalPaise,
  type ClinicalCareDurationWeeks,
} from "@/features/store-clinical-care/domain/types";
import s from "./CarePlans.module.css";

const ongoing = ["focused", "integrated", "complex", "advanced"] as const;
const recent = ["acute_mild", "acute_wellness", "subacute"] as const;
type Plan = typeof recent[number] | typeof ongoing[number];
type Panel = "ask" | "guide" | "review";
const plans: Record<Plan, { scope?: string; detail: string; period?: string }> = {
  acute_mild: { period: "2 days", detail: "One mild, recent concern with a short review period." },
  acute_wellness: { period: "4 days", detail: "One recent concern with a longer review window." },
  subacute: { period: "1 week", detail: "A persisting concern that needs reassessment." },
  focused: { scope: "1 organ system", detail: "Planned weekly follow-up." },
  integrated: { scope: "2 organ systems", detail: "Joint review of related concerns and reports." },
  complex: { scope: "3 organ systems", detail: "Frequent follow-up across concerns." },
  advanced: { scope: "4 or more organ systems", detail: "Comprehensive review and coordination." },
};
const modes = [
  ["In person in Baner", "I’d like an in-person consultation at your Baner clinic in Pune. Could you share the next available slots, clinic address and consultation fee?"],
  ["Online consultation", "I’d like an online consultation. Could you share the next available slots, consultation fee and how to join?"],
  ["Help me decide", "Could you help me decide whether to visit the Baner clinic or consult online? Please share the available timings and fees for both options."],
];
const clinic = "918446056789";
const displayName = (id: Plan) => id === "acute_mild" ? "Mild Acute Care" : tiers[id].name;
const money = (paise: number) => "₹" + (paise / 100).toLocaleString("en-IN");

export default function CarePlans() {
  const [selected, select] = useState<Plan>("focused");
  const [weeks, setWeeks] = useState<ClinicalCareDurationWeeks>(1);
  const [panel, setPanel] = useState<Panel>("ask");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const modal = useRef<HTMLDialogElement>(null);
  const compare = useRef<HTMLElement>(null);
  const draft = useRef<HTMLParagraphElement>(null);
  const isOngoing = tiers[selected].family === "chronic";
  const options: readonly Plan[] = isOngoing ? ongoing : recent;
  const text = "Hello Dr Jethwani, " + message + " Thank you.";
  const scope = plans[selected].scope;
  const duration = (id: Plan) => plans[id].period ?? (weeks === 1 ? "1 week" : weeks + " weeks");
  const fee = (id: Plan) => calculateTierCarePeriodTotalPaise(id, weeks);
  const list = calculateTierListCarePeriodTotalPaise(selected, weeks);
  const total = fee(selected);
  const summary = [displayName(selected), duration(selected)].join(" · ");

  function open(view: Panel) {
    setMessage("");
    setStatus("");
    setPanel(view);
    if (!modal.current?.open) modal.current?.showModal();
  }

  function choose(id: Plan) {
    modal.current?.close();
    setWeeks(1);
    select(id);
    compare.current?.focus({ preventScroll: true });
    compare.current?.scrollIntoView({ block: "start" });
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

  return (
    <div className={s.store}>
      <section className={s.hero}>
        <div className={s.wrap}>
          <Image src="/store/wild-rose.webp" width={1200} height={800} alt="" className={s.art} loading="eager" fetchPriority="high" />
          <div className={s.eyebrow}>Baner, Pune &nbsp; / &nbsp; Online</div>
          <h1>Care plans &amp; fees</h1>
          <p>Your doctor confirms your plan and fees before you pay.</p>
          <div className={s.actions}>
            <a href="#care-pathways-pricing" className={s.primary}>Compare fees</a>
            <button className={s.outline} onClick={() => open("ask")}><MessageCircle size={20} aria-hidden />Ask the doctor</button>
          </div>
        </div>
      </section>
      <section className={s.start}>
        <h2>Where would you like to start?</h2>
        <div className={s.cards}>
          <button onClick={() => choose("acute_mild")}><Sprout aria-hidden />Recent concern<ArrowRight aria-hidden /></button>
          <button onClick={() => choose("focused")}><Flower2 aria-hidden />Ongoing concern<ArrowRight aria-hidden /></button>
          <button onClick={() => open("guide")}><Signpost aria-hidden />Help me choose<ArrowRight aria-hidden /></button>
        </div>
      </section>
      <section className={s.compare} ref={compare} id="care-pathways-pricing" tabIndex={-1} aria-label="Compare care plans">
        <div className={s.wrap}>
          <div className={s.eyebrow}>Fee calculator</div>
          <h2>Compare care plans</h2>
          <p>Choose a plan to see the estimated fee for one person.</p>
          <div className={s.actions}>
            <button aria-pressed={!isOngoing} onClick={() => { if (isOngoing) choose("acute_mild"); }}>Recent</button>
            <button aria-pressed={isOngoing} onClick={() => { if (!isOngoing) choose("focused"); }}>Ongoing</button>
          </div>
          {isOngoing && <p className={s.note}>Use the organ system counts as a guide. Several symptoms can involve the same system. Your doctor confirms the plan and fee based on your concerns and follow-up needs.</p>}
          <div className={s.grid}>
            <div>
              {options.map(id => (
                <button key={id} className={s.choice} aria-pressed={id === selected} onClick={() => select(id)}>
                  <span className={s.row}><b>{displayName(id)}</b><strong>{money(fee(id))} / {duration(id)}</strong></span>
                  <small>{plans[id].scope && <strong>{plans[id].scope} </strong>}{plans[id].detail}</small>
                </button>
              ))}
              {isOngoing && <>
                <h3>Payment period</h3>
                <div className={s.actions}>{periods.map(n =>
                  <button key={n} aria-pressed={weeks === n} onClick={() => setWeeks(n)}>{n} {n === 1 ? "week" : "weeks"}</button>
                )}</div>
              </>}
            </div>
            <aside className={s.estimate}>
              <div className={s.eyebrow}>Estimated care fee</div>
              <div aria-live="polite" aria-atomic="true">
                <div className={s.fee}>{money(total)}</div>
                <p>{summary}</p>
                {scope && <div className={s.row}>Care scope <strong>{scope}</strong></div>}
                <div className={s.row}>Care fee <strong>{money(list)}</strong></div>
                {list > total && <div className={s.row}>Continuity saving <strong>−{money(list-total)}</strong></div>}
                <div className={s.row}>Delivery <strong>To be confirmed</strong></div>
                <div className={s.row}>Estimate before delivery <strong>{money(total)}</strong></div>
              </div>
              <button className={s.primary} onClick={() => open("review")}>Request doctor review</button>
              <small>No payment now</small>
            </aside>
          </div>
        </div>
      </section>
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
        <div className={s.eyebrow}>Homeo Healthcare {panel !== "guide" && "· WhatsApp"}</div>
        <h2 id="consult-title">{panel === "guide" ? "What brings you here?" : panel === "ask" ? "Ask the doctor" : "Review your estimate"}</h2>
        {panel === "guide" ? <>
          <button className={s.primary} onClick={() => choose("acute_mild")}>A recent concern</button>
          <button className={s.outline} onClick={() => choose("focused")}>An ongoing concern</button>
          <button className={s.outline} onClick={() => open("ask")}>I’m not sure</button>
        </> : <>
          {panel === "review" && <p>{summary} {scope && "· " + scope} · {money(total)} before delivery. Your estimate stays on this page.</p>}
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
        </>}
      </dialog>
    </div>
  );
}
