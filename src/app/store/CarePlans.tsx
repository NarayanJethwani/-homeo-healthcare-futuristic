"use client";

import Image from "next/image";
import {
  ArrowRight, CalendarDays, Check, Flower2, Focus, Layers, Leaf, MessageCircle,
  Network, Sprout, X,
} from "lucide-react";
import { useRef, useState } from "react";
import {
  CLINICAL_CARE_TIER_OPTIONS as tiers,
  ALLOWED_CARE_DURATIONS as periods,
  calculateCarePeriodTotalPaise,
  calculateListCarePeriodTotalPaise,
  type ClinicalCareDurationWeeks,
} from "@/features/store-clinical-care/domain/types";
import s from "./CarePlans.module.css";

const order = ["acute_mild", "acute_wellness", "focused", "integrated", "complex", "advanced"] as const;
type Plan = typeof order[number];
type Panel = "ask" | "review";
// Public estimates use weekly pricing for all six plans. Booked plans keep their agreed terms.
const plans = {
  acute_mild: { name: "Mild Wellness Care", scope: "Single mild, recent concern", icon: Leaf },
  acute_wellness: { name: "Moderate Wellness Care", scope: "Single moderate, recent concern", icon: Sprout },
  focused: { name: tiers.focused.name, scope: "1 organ system", icon: Focus },
  integrated: { name: tiers.integrated.name, scope: "2 organ systems", icon: Flower2 },
  complex: { name: tiers.complex.name, scope: "3 organ systems", icon: Layers },
  advanced: { name: tiers.advanced.name, scope: "4+ organ systems", icon: Network },
} as const;
const periodLabel = (weeks: ClinicalCareDurationWeeks) => weeks === 1 ? "1 week" : weeks + " weeks";
type Selection = { id: Plan; weeks: ClinicalCareDurationWeeks; quantity: number };
const maxPlans = 4;
const maxQuantity = 4;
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
  const [combination, setCombination] = useState<Selection[] | null>(null);
  const [panel, setPanel] = useState<Panel>("ask");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const modal = useRef<HTMLDialogElement>(null);
  const draft = useRef<HTMLParagraphElement>(null);
  const plan = plans[selected];
  const text = "Hello Dr Jethwani, " + message + " Thank you.";
  const entries = combination ?? [{ id: selected, weeks, quantity: 1 }];
  const atLimit = entries.length >= maxPlans;
  const count = entries.reduce((sum, item) => sum + item.quantity, 0);
  function quote(id: Plan) {
    const entry = entries.find(item => item.id === id);
    const period = entry?.weeks ?? (combination ? 1 : weeks);
    const quantity = entry?.quantity ?? 1;
    const rate = tiers[id].weeklyRatePaise;
    // Continuity savings depend on the duration of one plan, never on quantity.
    return {
      duration: periodLabel(period),
      quantity,
      fee: quantity * calculateCarePeriodTotalPaise(rate, period),
      list: quantity * calculateListCarePeriodTotalPaise(rate, period),
    };
  }
  const rows = entries.map(({ id, weeks }) => ({ id, weeks, ...quote(id) }));
  const list = rows.reduce((sum, item) => sum + item.list, 0);
  const total = rows.reduce((sum, item) => sum + item.fee, 0);

  function changeQuantity(id: Plan, delta: -1 | 1) {
    setCombination(current => current?.map(item => item.id === id
      ? { ...item, quantity: Math.max(1, Math.min(maxQuantity, item.quantity + delta)) }
      : item) ?? null);
  }

  function toggleCombination() {
    if (combination) {
      if (combination.length) {
        select(combination[0].id);
        setWeeks(combination[0].weeks);
      }
      setCombination(null);
    } else {
      setCombination([{ id: selected, weeks, quantity: 1 }]);
    }
  }

  function changeDuration(id: Plan, value: string) {
    const period = periods.find(n => String(n) === value);
    if (period && combination) {
      setCombination(combination.map(item => item.id === id ? { ...item, weeks: period } : item));
    }
  }

  function open(view: Panel) {
    setMessage("");
    setStatus("");
    setPanel(view);
    if (!modal.current?.open) modal.current?.showModal();
  }

  function choose(id: Plan) {
    if (combination) {
      if (combination.some(item => item.id === id)) {
        setCombination(combination.filter(item => item.id !== id));
      } else if (!atLimit) {
        setCombination([...combination, { id, weeks: 1, quantity: 1 }]);
      }
      return;
    }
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

  return (
    <div className={s.store}>
      <section className={s.hero}>
        <div className={s.wrap}>
          <Image src="/store/wild-rose.webp" width={1200} height={800} alt="" className={s.art} loading="eager" fetchPriority="high" />
          <div className={s.eyebrow}>Baner, Pune &nbsp; / &nbsp; Online</div>
          <h1>Care plans &amp; fees</h1>
          <p>Your doctor confirms your plan and fees before you pay.</p>
          <div className={s.actions}>
            <a href="#care-pathways-pricing" className={s.primary}>View plans <ArrowRight size={18} aria-hidden /></a>
            <button className={s.outline} onClick={() => open("ask")}><MessageCircle size={20} aria-hidden />Ask the doctor</button>
          </div>
        </div>
      </section>
      <section className={s.compare} id="care-pathways-pricing" tabIndex={-1} aria-label="Compare care plans">
        <div className={s.wrap}>
          <div className={s.intro}>
            <div>
              <div className={s.eyebrow}>Fee calculator</div>
              <h2>Choose your personalised care plan</h2>
              <p aria-live="polite">{combination
                ? atLimit ? "4 plan types selected. Remove one to add another."
                  : `${entries.length} of 4 plan types selected. Set quantities and durations below.`
                : "For new and returning patients. Choose one plan or combine up to four."}</p>
            </div>
            <div className={s.controls}>
              <button className={s.combine} aria-pressed={!!combination} onClick={toggleCombination}>
                <Layers size={17} aria-hidden />Combine plans
              </button>
              <a href="#plan-estimate" className={s.jump}>View estimate</a>
            </div>
          </div>
          <div className={s.grid} role="group" aria-label="Care plans">
            {order.map(id => {
              const { icon: Icon, name, scope } = plans[id];
              const { fee, duration, quantity } = quote(id);
              const checked = entries.some(item => item.id === id);
              return (
                <button key={id} className={s.choice} data-plan={id} aria-pressed={checked} disabled={atLimit && !checked}
                  onClick={() => choose(id)}>
                  <span className={s.cardTop}>
                    <span className={s.icon}><Icon size={23} strokeWidth={1.7} aria-hidden /></span>
                    <span className={s.name}>{name}</span>
                    <span className={s.tick} aria-hidden>{checked && <Check size={14} strokeWidth={3} />}</span>
                  </span>
                  <span className={s.scope}>{scope}</span>
                  <span className={s.cardBottom}>
                    <strong>{money(fee)}</strong>
                    <span className={s.duration}><CalendarDays size={16} aria-hidden />{quantity > 1 && quantity + " × "}{duration}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <aside id="plan-estimate" className={s.estimate} aria-label="Estimated care fee">
            <div className={s.total} aria-live="polite" aria-atomic="true">
              <b>{combination ? `Total for ${count} ${count === 1 ? "plan" : "plans"}` : plan.name}</b>
              <div><strong>{money(total)}</strong>{!combination && ` · ${quote(selected).duration}`}</div>
              {list > total && <small><s>{money(list)}</s> &nbsp; You save {money(list - total)}</small>}
            </div>
            {combination ? (
              <div className={s.items} role="group" aria-label="Selected plans">
                {!entries.length && <span>Select up to four plans above.</span>}
                {rows.map(({ id, weeks: period, quantity, fee }) => (
                  <div className={s.item} key={id}>
                    <span>{plans[id].name}</span>
                    <div className={s.quantity} role="group" aria-label={plans[id].name + " quantity"}>
                      <button aria-label={"Decrease " + plans[id].name + " quantity"} disabled={quantity === 1}
                        onClick={() => changeQuantity(id, -1)}>−</button>
                      <span>{quantity}</span>
                      <button aria-label={"Increase " + plans[id].name + " quantity"} disabled={quantity === maxQuantity}
                        onClick={() => changeQuantity(id, 1)}>+</button>
                    </div>
                    <select aria-label={plans[id].name + " duration"} value={period}
                      onChange={event => changeDuration(id, event.target.value)}>
                      {periods.map(n => <option key={n} value={n}>{periodLabel(n)}</option>)}
                    </select>
                    <strong>{money(fee)}</strong>
                    <button aria-label={"Remove " + plans[id].name} onClick={() => choose(id)}><X size={16} /></button>
                  </div>
                ))}
              </div>
            ) : (
              <div className={s.periods} role="group" aria-label="Care period">
                <span>Care period</span>
                <div>{periods.map(n =>
                  <button key={n} aria-pressed={weeks === n} onClick={() => setWeeks(n)}>{periodLabel(n)}</button>
                )}</div>
              </div>
            )}
            <div className={s.review}>
              <button className={s.primary} disabled={!entries.length} onClick={() => open("review")}>
                Request doctor review <ArrowRight size={17} aria-hidden />
              </button>
              <small>Delivery to be confirmed · No payment now</small>
            </div>
          </aside>
          <p className={s.note}>{combination
            ? "Discounts depend on duration only. Your doctor checks for overlapping care and confirms the fee."
            : "Organ system counts are a guide. Several symptoms can involve the same system."}</p>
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
        <div className={s.eyebrow}>Homeo Healthcare · WhatsApp</div>
        <h2 id="consult-title">{panel === "ask" ? "Ask the doctor" : "Review your estimate"}</h2>
        {panel === "review" && (combination ? <>
          <ul className={s.breakdown}>
            {rows.map(({ id, quantity, duration, fee }) => (
              <li key={id}>{quantity} × {plans[id].name} · {duration} · {money(fee)}</li>
            ))}
          </ul>
          <p><b>Total {money(total)} before delivery.</b> Your doctor confirms the combination and timing. Your estimate stays on this page.</p>
        </> : <p>{plan.name} · {quote(selected).duration} · {plan.scope} · {money(total)} before delivery. Your estimate stays on this page.</p>)}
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
