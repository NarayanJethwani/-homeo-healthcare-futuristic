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

  it("keeps scope, period and estimate together", () => {
    const estimate = screen.getByRole("complementary");
    press(/^4 weeks$/);
    expect(estimate).toHaveTextContent("₹10,800");
    expect(estimate).toHaveTextContent("−₹1,200");
    for (const [i, name] of [/Focused Clinical/, /Integrated Chronic/, /Complex Chronic/, /Advanced Chronic/].entries()) {
      press(name);
      const scopes = ["1 organ system", "2 organ systems", "3 organ systems", "4 or more organ systems"];
      expect(estimate).toHaveTextContent(scopes[i]);
      expect(estimate).toHaveTextContent("₹" + ((i+1)*10800).toLocaleString("en-IN"));
    }
    press(/^Recent$/);
    expect(estimate).not.toHaveTextContent("Care scope");
    expect(estimate).toHaveTextContent("₹1,000");
    expect(estimate).toHaveTextContent("2 days");
    press(/Acute Wellness/);
    expect(estimate).toHaveTextContent("4 days");
    expect(estimate).toHaveTextContent("₹2,000");
    expect(screen.queryByText(/membership/i)).toBeNull();
    expect(screen.queryByText("Payment period")).toBeNull();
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
