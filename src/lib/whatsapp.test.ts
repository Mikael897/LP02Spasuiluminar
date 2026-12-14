import { describe, expect, it } from "vitest";

import { WHATSAPP_NUMBER, registrationWhatsAppLink, whatsappLink } from "./whatsapp";

describe("WhatsApp links", () => {
  it("uses the configured number and the site contact message", () => {
    expect(WHATSAPP_NUMBER).toBe("5551994102121");
    const url = new URL(whatsappLink());
    expect(url.origin + url.pathname).toBe("https://wa.me/5551994102121");
    expect(url.searchParams.get("text")).toBe(
      "Olá! Conheci o SpaSu Iluminar pelo site e gostaria de saber mais sobre os atendimentos.",
    );
    expect(url.searchParams.get("utm_source")).toBe("LP02");
    expect(url.searchParams.get("utm_medium")).toBe("website");
    expect(url.searchParams.get("utm_campaign")).toBe("LP02");
  });

  it("creates a personalized message for a selected service", () => {
    const url = new URL(whatsappLink("a Massagem Terapêutica"));
    expect(url.searchParams.get("text")).toBe("Olá! Quero saber mais sobre a Massagem Terapêutica.");
    expect(url.searchParams.get("utm_campaign")).toBe("LP02");
  });

  it("creates a registration message with the submitted details", () => {
    const url = new URL(registrationWhatsAppLink("Maria Silva", "(51) 99999-9999", "maria@example.com"));
    expect(url.searchParams.get("text")).toContain("Nome: Maria Silva");
    expect(url.searchParams.get("utm_campaign")).toBe("LP02");
  });
});
