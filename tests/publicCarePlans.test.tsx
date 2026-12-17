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

  it("links the rose hero directly to the calculator and opens consultation choices", () => {
    expect(screen.getByRole("heading", { level: 1, name: "Care plans & fees" })).toBeVisible();
    const grid = screen.getByRole("region", { name: "Compare care plans" });
    expect(screen.getByRole("link", { name: "View plans" })).toHaveAttribute("href", "#" + grid.id);
    press(/^Ask the doctor$/);
    expect(screen.getByRole("dialog", { name: "Ask the doctor" })).toBeVisible();
  });

  it("shows only the six public plans together at their starting prices", () => {
    const grid = within(screen.getByRole("group", { name: "Care plans" }));
    const cards = grid.getAllByRole("button");
    expect(cards).toHaveLength(6);
    const plans = [
      ["Mild Wellness Care", "Single mild, recent concern", "₹1,000", "1 week"],
      ["Moderate Wellness Care", "Single moderate, recent concern", "₹2,000", "1 week"],
      ["Focused Clinical Care", "1 organ system", "₹3,000", "1 week"],
      ["Integrated Chronic Care", "2 organ systems", "₹6,000", "1 week"],
      ["Complex Chronic Care", "3 organ systems", "₹9,000", "1 week"],
      ["Advanced Chronic Care", "4+ organ systems", "₹12,000", "1 week"],
    ];
    plans.forEach((fields, i) => fields.forEach(field => expect(cards[i]).toHaveTextContent(field)));
    expect(document.body).not.toHaveTextContent(/membership|subacute|₹1,500|3 days|7 days|seven days/i);
    expect(screen.queryByRole("button", { name: /^(Recent|Ongoing)$/ })).toBeNull();
  });

  it.each([
    ["1 week", 1000], ["2 weeks", 2000], ["4 weeks", 3600], ["8 weeks", 6800], ["12 weeks", 9600],
  ] as const)("uses consistent prices for all six single plans at %s", (label, mildFee) => {
    const estimate = screen.getByRole("complementary");
    press(new RegExp(`^${label}$`));
    const cards = within(screen.getByRole("group", { name: "Care plans" })).getAllByRole("button");
    [1, 2, 3, 6, 9, 12].forEach((factor, index) => {
      const amount = "₹" + (factor * mildFee).toLocaleString("en-IN");
      expect(cards[index]).toHaveTextContent(amount + label);
      fireEvent.click(cards[index]);
      expect(estimate).toHaveTextContent(amount + " · " + label);
    });
    expect(document.body).not.toHaveTextContent(/new plans only/i);
  });

  it("applies individual periods and savings to both wellness plans in a combination", () => {
    press(/^Mild Wellness/);
    press(/^4 weeks$/);
    press(/^Combine plans$/);
    press(/^Moderate Wellness/);
    const mild = screen.getByRole("combobox", { name: "Mild Wellness Care duration" });
    const moderate = screen.getByRole("combobox", { name: "Moderate Wellness Care duration" });
    expect(mild).toHaveValue("4");
    for (const select of [mild, moderate]) {
      expect(within(select).getAllByRole("option").map(option => option.textContent))
        .toEqual(["1 week", "2 weeks", "4 weeks", "8 weeks", "12 weeks"]);
    }
    fireEvent.change(moderate, { target: { value: "12" } });
    const estimate = screen.getByRole("complementary");
    expect(estimate).toHaveTextContent("Total for 2 plans₹22,800");
    expect(estimate).toHaveTextContent("You save ₹5,200");
    fireEvent.change(mild, { target: { value: "2" } });
    expect(estimate).toHaveTextContent("Total for 2 plans₹21,200");
    expect(estimate).toHaveTextContent("You save ₹4,800");
    press(/Request doctor review/);
    const review = screen.getByRole("dialog");
    expect(review).toHaveTextContent("Mild Wellness Care · 2 weeks · ₹2,000");
    expect(review).toHaveTextContent("Moderate Wellness Care · 12 weeks · ₹19,200");
    expect(review).toHaveTextContent("Total ₹21,200 before delivery");
  });

  it("quotes two one-week Mild plans plus one two-week Moderate plan for ₹6,000", () => {
    expect(screen.queryByRole("button", { name: /Increase .* quantity/ })).toBeNull();
    press(/^Mild Wellness/);
    press(/^Combine plans$/);
    press(/^Increase Mild/);
    press(/^Moderate Wellness/);
    fireEvent.change(screen.getByRole("combobox", { name: "Moderate Wellness Care duration" }), { target: { value: "2" } });
    const estimate = screen.getByRole("complementary");
    expect(estimate).toHaveTextContent("Total for 3 plans₹6,000");
    expect(button(/^Mild Wellness/)).toHaveTextContent("₹2,0002 × 1 week");
    press(/Request doctor review/);
    const review = screen.getByRole("dialog");
    expect(review).toHaveTextContent("2 × Mild Wellness Care · 1 week · ₹2,000");
    expect(review).toHaveTextContent("1 × Moderate Wellness Care · 2 weeks · ₹4,000");
    expect(review).toHaveTextContent("Total ₹6,000 before delivery");
    press(/^Close$/);
    press(/^Remove Mild/);
    expect(estimate).toHaveTextContent("Total for 1 plan₹4,000");
    press(/^Mild Wellness/);
    expect(estimate).toHaveTextContent("Total for 2 plans₹5,000");
  });

  it("limits quantities, discounts duration only, and returns to one copy in single mode", () => {
    press(/^Mild Wellness/);
    press(/^Combine plans$/);
    expect(button(/^Decrease Mild/)).toBeDisabled();
    const estimate = screen.getByRole("complementary");
    for (let i = 1; i < 4; i++) press(/^Increase Mild/);
    expect(button(/^Increase Mild/)).toBeDisabled();
    expect(estimate).toHaveTextContent("Total for 4 plans₹4,000");
    expect(estimate).not.toHaveTextContent(/You save/);
    fireEvent.change(screen.getByRole("combobox", { name: "Mild Wellness Care duration" }), { target: { value: "4" } });
    expect(estimate).toHaveTextContent("Total for 4 plans₹14,400");
    expect(estimate).toHaveTextContent("You save ₹1,600");
    press(/^Decrease Mild/);
    expect(estimate).toHaveTextContent("Total for 3 plans₹10,800");
    press(/^Combine plans$/);
    expect(estimate).toHaveTextContent("₹3,600 · 4 weeks");
    expect(screen.queryByRole("button", { name: /Increase .* quantity/ })).toBeNull();
  });

  it("combines a week of Moderate Wellness and two weeks of Focused Care without transmitting estimates", () => {
    press(/Moderate Wellness/);
    press(/^Combine plans$/);
    press(/Focused Clinical/);
    const estimate = screen.getByRole("complementary");
    const control = screen.getByRole("combobox", { name: "Focused Clinical Care duration" });
    fireEvent.change(control, { target: { value: "2" } });
    expect(estimate).toHaveTextContent("Total for 2 plans₹8,000");
    expect(screen.getAllByRole("combobox")).toHaveLength(2);
    expect(button(/^Focused Clinical/)).toHaveTextContent("₹6,0002 weeks");
    press(/Request doctor review/);
    const review = screen.getByRole("dialog");
    expect(review).toHaveTextContent("Moderate Wellness Care · 1 week · ₹2,000");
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
    expect(estimate).toHaveTextContent("₹9,000 · 1 week");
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
