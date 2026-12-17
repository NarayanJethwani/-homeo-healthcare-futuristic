import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import CarePlans from "@/app/store/CarePlans";

import { headers } from "next/headers";
import StorePage, { generateMetadata } from "@/app/store/page";
import StorePlannerClassicPage from "@/app/store-planner-classic/page";

vi.mock("next/headers", () => ({ headers: vi.fn() }));
vi.mock("@/app/store-planner-classic/page", () => ({ default: () => null }));

describe("Public store routing", () => {
  it.each([
    ["homeo.healthcare", true],
    ["www.homeo.healthcare", true],
    ["treatments.homeo.healthcare", false],
    ["portal.homeo.healthcare", false],
    ["unknown.example", false],
  ] as const)("selects the correct page and metadata for %s", async (host, enabled) => {
    vi.mocked(headers).mockResolvedValue(new Headers({ host }));
    expect((await StorePage()).type).toBe(enabled ? CarePlans : StorePlannerClassicPage);
    const metadata = await generateMetadata();
    if (enabled) expect(metadata.description).toContain("Compare fees");
    else expect(metadata).toEqual({});
  });
});

const button = (name: RegExp) => screen.getByRole("button", { name });
const press = (name: RegExp) => fireEvent.click(button(name));

describe("Public care plans", () => {
  beforeEach(() => {
    HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    HTMLDialogElement.prototype.close = function () { this.open = false; };
    HTMLElement.prototype.scrollIntoView = vi.fn();
    render(<CarePlans />);
  });
  afterEach(cleanup);

  it("shows only the six public plans together at their starting prices", () => {
    const grid = within(screen.getByRole("group", { name: "Care plans" }));
    const cards = grid.getAllByRole("button");
    expect(cards).toHaveLength(6);
    const plans = [
      ["Mild Wellness Care", "Single mild, recent concern", "₹1,000", "7 days"],
      ["Moderate Wellness Care", "Single moderate, recent concern", "₹2,000", "7 days"],
      ["Focused Clinical Care", "1 organ system", "₹3,000", "7 days"],
      ["Integrated Chronic Care", "2 organ systems", "₹6,000", "7 days"],
      ["Complex Chronic Care", "3 organ systems", "₹9,000", "7 days"],
      ["Advanced Chronic Care", "4+ organ systems", "₹12,000", "7 days"],
    ];
    plans.forEach((fields, i) => fields.forEach(field => expect(cards[i]).toHaveTextContent(field)));
    expect(document.body).not.toHaveTextContent(/membership|subacute|₹1,500|3 days/i);
    expect(screen.queryByRole("button", { name: /^(Recent|Ongoing)$/ })).toBeNull();
  });

  it("keeps wellness periods fixed and updates all four clinical fees together", () => {
    const estimate = screen.getByRole("complementary");
    press(/^4 weeks$/);
    expect(estimate).toHaveTextContent("You save ₹1,200");
    for (const [i, name] of [/Focused Clinical/, /Integrated Chronic/, /Complex Chronic/, /Advanced Chronic/].entries()) {
      const amount = "₹" + ((i + 1) * 10800).toLocaleString("en-IN");
      expect(button(name)).toHaveTextContent(amount);
      press(name);
      expect(estimate).toHaveTextContent(amount);
    }
    press(/Mild Wellness/);
    expect(estimate).toHaveTextContent("₹1,000");
    expect(estimate).toHaveTextContent("7 days");
    expect(screen.queryByRole("group", { name: "Clinical care period" })).toBeNull();
    press(/Moderate Wellness/);
    expect(estimate).toHaveTextContent("7 days");
    expect(estimate).toHaveTextContent("₹2,000");
    press(/Focused Clinical/);
    expect(estimate).toHaveTextContent("7 days");
    expect(estimate).toHaveTextContent("₹3,000");
  });

  it.each([
    ["Mild Wellness Care", "₹1,000"],
    ["Moderate Wellness Care", "₹2,000"],
  ])("keeps %s at its fixed seven-day fee for new plans through review", (name, fee) => {
    const card = new RegExp(name);
    const estimate = screen.getByRole("complementary");
    for (const weeks of [2, 4, 8, 12]) {
      press(new RegExp(`^${weeks} weeks$`));
      expect(button(card)).toHaveTextContent(fee + "7 days");
    }
    press(card);
    expect(estimate).toHaveTextContent(fee + " · 7 days");
    expect(estimate).toHaveTextContent("Existing plans continue as agreed.");
    expect(estimate).not.toHaveTextContent(/You save|weeks/);
    expect(screen.queryByRole("group", { name: "Clinical care period" })).toBeNull();
    press(/Request doctor review/);
    const review = screen.getByRole("dialog");
    expect(review).toHaveTextContent(name + " · 7 days");
    expect(review).toHaveTextContent(fee + " before delivery");
    press(/In person in Baner/);
    const draft = new URL(within(review).getByRole("link").getAttribute("href")!);
    expect(draft.searchParams.get("text")).not.toMatch(/₹|fees?|days|Wellness/i);
    press(/^Close$/);
    press(/Focused Clinical/);
    expect(estimate).toHaveTextContent("₹3,000 · 7 days");
  });

  it("combines a week of Moderate Wellness and two weeks of Focused Care without transmitting estimates", () => {
    press(/Moderate Wellness/);
    press(/^Combine plans$/);
    press(/Focused Clinical/);
    const estimate = screen.getByRole("complementary");
    const control = screen.getByRole("combobox", { name: "Focused Clinical Care duration" });
    fireEvent.change(control, { target: { value: "2" } });
    expect(estimate).toHaveTextContent("Total for 2 plans₹8,000");
    expect(screen.getByText(/Existing plans continue/)).toBeVisible();
    expect(screen.getAllByRole("combobox")).toHaveLength(1);
    expect(button(/^Focused Clinical/)).toHaveTextContent("₹6,0002 weeks");
    press(/Request doctor review/);
    const review = screen.getByRole("dialog");
    expect(review).toHaveTextContent("Moderate Wellness Care · 7 days · ₹2,000");
    expect(review).toHaveTextContent("Focused Clinical Care · 2 weeks · ₹6,000");
    expect(review).toHaveTextContent("Total ₹8,000 before delivery");
    press(/Online consultation/);
    const url = new URL(within(review).getByRole("link").getAttribute("href")!);
    expect(url.searchParams.get("text")).not.toMatch(/₹|fees?|days|weeks|Wellness|Focused/i);
  });

  it("prices each duration independently and handles removal, the four-plan limit and empty state", () => {
    const estimate = screen.getByRole("complementary");
    press(/^4 weeks$/);
    press(/^Combine plans$/);
    press(/^Integrated Chronic/);
    fireEvent.change(screen.getByRole("combobox", { name: "Integrated Chronic Care duration" }), { target: { value: "8" } });
    press(/^Mild Wellness/);
    expect(estimate).toHaveTextContent("Total for 3 plans₹52,600");
    expect(estimate).toHaveTextContent("You save ₹8,400");
    press(/^Advanced Chronic/);
    expect(estimate).toHaveTextContent("Total for 4 plans₹64,600");
    expect(button(/^Complex Chronic/)).toBeDisabled();
    press(/^Remove Integrated/);
    expect(estimate).toHaveTextContent("Total for 3 plans₹23,800");
    expect(button(/^Complex Chronic/)).toBeEnabled();
    expect(screen.getByRole("combobox", { name: "Focused Clinical Care duration" })).toHaveValue("4");
    press(/^Advanced Chronic/);
    press(/^Mild Wellness/);
    press(/^Focused Clinical/);
    expect(button(/Request doctor review/)).toBeDisabled();
    expect(estimate).toHaveTextContent("Select up to four plans");
    press(/^Complex Chronic/);
    press(/^Combine plans$/);
    expect(estimate).toHaveTextContent("₹9,000 · 7 days");
    expect(screen.queryByRole("combobox")).toBeNull();
  });

  it("shows the estimate directly and carries the selection into doctor review", () => {
    expect(screen.queryByRole("button", { name: /Present plans/i })).toBeNull();
    expect(document.querySelector('dialog[aria-label="Present care plans"]')).toBeNull();
    press(/Integrated Chronic/);
    press(/^4 weeks$/);
    expect(screen.getByRole("complementary")).toHaveTextContent("₹21,600");
    press(/Request doctor review/);
    const dialog = screen.getByRole("dialog", { name: "Review your estimate" });
    expect(dialog).toHaveTextContent("Integrated Chronic Care");
    expect(dialog).toHaveTextContent("₹21,600");
    press(/^Close$/);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("uses reviewed WhatsApp drafts without sending fee or clinical details", () => {
    press(/Request doctor review/);
    const dialog = within(screen.getByRole("dialog"));
    expect(dialog.queryByRole("link")).toBeNull();
    for (const [choice, phrase] of [[/In person in Baner/, "in-person consultation"], [/Online consultation/, "online consultation"], [/Help me decide/, "help me decide"]] as const) {
      press(choice);
      const url = new URL(dialog.getByRole("link").getAttribute("href")!);
      expect(url.origin + url.pathname).toBe("https://wa.me/918446056789");
      expect(url.searchParams.get("text")).toContain(phrase);
      expect(url.searchParams.get("text")).not.toMatch(/₹|\bfees?\b|organ system|Focused/i);
    }
  });
});
