import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentType } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ContactForm } from "@/components/forms/contact-form";
import { QuoteRequestForm } from "@/components/forms/quote-request-form";
import { ReferralForm } from "@/components/forms/referral-form";

type FormCase = Readonly<{
  name: string;
  Form: ComponentType;
  submitName: RegExp;
  firstField: RegExp;
  complete: (user: ReturnType<typeof userEvent.setup>) => Promise<void>;
}>;

const formCases: readonly FormCase[] = [
  {
    name: "quote request",
    Form: QuoteRequestForm,
    submitName: /create demo quote confirmation/i,
    firstField: /^full name$/i,
    complete: async (user) => {
      await user.type(
        screen.getByRole("textbox", { name: /^full name$/i }),
        "Taylor Morgan",
      );
      await user.type(
        screen.getByRole("textbox", { name: /^email$/i }),
        "taylor@example.com",
      );
      await user.selectOptions(
        screen.getByRole("combobox", { name: /^coverage interest$/i }),
        "personal",
      );
    },
  },
  {
    name: "contact",
    Form: ContactForm,
    submitName: /create demo contact confirmation/i,
    firstField: /^full name$/i,
    complete: async (user) => {
      await user.type(
        screen.getByRole("textbox", { name: /^full name$/i }),
        "Taylor Morgan",
      );
      await user.type(
        screen.getByRole("textbox", { name: /^email$/i }),
        "taylor@example.com",
      );
      await user.selectOptions(
        screen.getByRole("combobox", { name: /^topic$/i }),
        "general",
      );
      await user.type(
        screen.getByRole("textbox", { name: /^general question$/i }),
        "How should I prepare for a conversation?",
      );
    },
  },
  {
    name: "referral",
    Form: ReferralForm,
    submitName: /create demo referral confirmation/i,
    firstField: /^your name$/i,
    complete: async (user) => {
      await user.type(
        screen.getByRole("textbox", { name: /^your name$/i }),
        "Taylor Morgan",
      );
      await user.type(
        screen.getByRole("textbox", { name: /^work email$/i }),
        "taylor@example.com",
      );
      await user.type(
        screen.getByRole("textbox", { name: /^general referral context$/i }),
        "A general personal insurance introduction.",
      );
    },
  },
];

afterEach(() => {
  vi.restoreAllMocks();
});

describe("safe public demo forms", () => {
  it.each(formCases)(
    "$name shows disclosures, confirms no action, and clears state",
    async ({ Form, submitName, firstField, complete }) => {
      const user = userEvent.setup();
      const fetchSpy = vi.spyOn(globalThis, "fetch");
      const storageSetSpy = vi.spyOn(Storage.prototype, "setItem");

      render(<Form />);

      expect(screen.getByText("Demonstration only")).toBeInTheDocument();
      expect(
        screen.getByText(/do not enter sensitive personal/i),
      ).toBeInTheDocument();

      await complete(user);
      await user.click(screen.getByRole("button", { name: submitName }));

      expect(
        await screen.findByText("No information was sent or stored."),
      ).toBeInTheDocument();
      expect(fetchSpy).not.toHaveBeenCalled();
      expect(storageSetSpy).not.toHaveBeenCalled();

      await user.click(
        screen.getByRole("button", { name: /start another demo request/i }),
      );
      expect(screen.getByRole("textbox", { name: firstField })).toHaveValue("");
    },
  );

  it("announces validation errors and focuses the error summary", async () => {
    const user = userEvent.setup();
    render(<QuoteRequestForm />);

    await user.click(
      screen.getByRole("button", { name: /create demo quote confirmation/i }),
    );

    const summary = await screen.findByRole("alert");
    expect(summary).toHaveTextContent(/check the highlighted fields/i);
    expect(summary).toHaveFocus();
  });

  it("keeps referral file handling to metadata and confirms no upload", async () => {
    const user = userEvent.setup();
    render(<ReferralForm />);

    await user.type(
      screen.getByRole("textbox", { name: /^your name$/i }),
      "Taylor Morgan",
    );
    await user.type(
      screen.getByRole("textbox", { name: /^work email$/i }),
      "taylor@example.com",
    );
    await user.type(
      screen.getByRole("textbox", { name: /^general referral context$/i }),
      "A general personal insurance introduction.",
    );
    await user.upload(
      screen.getByLabelText(/supporting file metadata/i),
      new File(["bytes that production must never read"], "inspection.pdf", {
        type: "application/pdf",
      }),
    );

    expect(
      screen.getByText(/inspection\.pdf — metadata only/i),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", {
        name: /create demo referral confirmation/i,
      }),
    );

    expect(
      await screen.findByText(
        /no referral was submitted and no file was uploaded/i,
      ),
    ).toBeInTheDocument();
  });
});
