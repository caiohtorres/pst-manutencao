"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLenis } from "lenis/react";
import { SITE } from "@/src/data/site";
import ScrollGear from "@/components/scroll-gear";

type FormState = "idle" | "sending" | "success" | "error";

export default function ServiceRequestForm() {
  const lenis = useLenis();
  const formRef = useRef<HTMLFormElement>(null);
  const [appliance, setAppliance] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const [whatsappFallback, setWhatsappFallback] = useState("");

  useEffect(() => {
    function onServiceSelected(event: Event) {
      const customEvent = event as CustomEvent<string>;
      setAppliance(customEvent.detail);
      setState("idle");
      setMessage("");

      const section = document.getElementById("orcamento");
      if (!section) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (lenis && !reducedMotion) {
        lenis.scrollTo(section, { offset: -96, duration: 1 });
      } else {
        section.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }

      window.setTimeout(() => formRef.current?.querySelector("input")?.focus(), 650);
    }

    window.addEventListener("service:select", onServiceSelected);
    return () => window.removeEventListener("service:select", onServiceSelected);
  }, [lenis]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formRef.current) return;

    setState("sending");
    setMessage("");
    setWhatsappFallback("");

    const formData = new FormData(formRef.current);
    const payload = {
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      appliance: String(formData.get("appliance") ?? ""),
      description: String(formData.get("description") ?? ""),
      website: String(formData.get("website") ?? ""),
    };

    try {
      const response = await fetch("/api/service-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        throw new Error(result.error || "Não foi possível enviar seu pedido.");
      }

      setState("success");
      setMessage(result.message || "Pedido enviado. Em breve entraremos em contato.");
      formRef.current.reset();
      setAppliance("");
    } catch (error) {
      setState("error");
      const selectedService = SITE.services.find((service) => service.id === payload.appliance);
      const whatsappText = [
        "Olá, Pablo! Gostaria de solicitar um orçamento.",
        "",
        `Nome: ${payload.name}`,
        `Telefone: ${payload.phone}`,
        `Aparelho: ${selectedService?.title ?? payload.appliance}`,
        "",
        "Descrição do problema:",
        payload.description,
      ].join("\n");
      setWhatsappFallback(
        `https://wa.me/${SITE.contact.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`,
      );
      setMessage(
        error instanceof Error
          ? error.message
          : "Ocorreu um erro. Tente novamente ou chame pelo WhatsApp.",
      );
    }
  }

  const inputClass =
    "mt-2 min-h-12 w-full rounded-xl border border-ink/10 bg-surface-input px-4 text-sm text-ink outline-none transition placeholder:text-ink/30 focus:border-brand-orange/70 focus:ring-2 focus:ring-brand-orange/15";

  return (
    <section
      id="orcamento"
      aria-labelledby="request-title"
      className="relative overflow-hidden bg-surface-1 px-6 py-24 text-ink sm:px-10 sm:py-32 lg:px-14"
    >
      <ScrollGear teeth={18} turns={-0.5} className="absolute -bottom-40 -left-40 size-[26rem] text-ink/[0.07]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div data-reveal>
          <p className="text-xs uppercase tracking-[0.22em] text-brand-orange">
            Vamos conversar
          </p>
          <h2 id="request-title" className="mt-4 font-display text-5xl leading-[0.97] tracking-[-0.06em] sm:text-6xl">
            Conte o que
            <br />
            aconteceu.
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-6 text-ink/55">
            Envie os detalhes para a PST. O pedido vai por e-mail quando os dados
            de envio forem configurados; se preferir, fale direto com o Pablo no
            WhatsApp.
          </p>
          <div className="mt-8 flex items-center gap-3 text-sm text-ink/70">
            <span className="grid size-10 place-items-center rounded-full border border-brand-orange/30 bg-brand-orange/10 text-brand-orange">
              35
            </span>
            Lavras · Minas Gerais
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={submit}
          className="rounded-[1.75rem] border border-ink/10 bg-surface-2 p-5 sm:p-8"
          data-reveal
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-xs text-ink/70">
              Seu nome
              <input
                name="name"
                type="text"
                autoComplete="name"
                required
                minLength={2}
                maxLength={100}
                placeholder="Como podemos chamar você?"
                className={inputClass}
              />
            </label>
            <label className="text-xs text-ink/70">
              Telefone / WhatsApp
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                required
                minLength={10}
                maxLength={20}
                pattern="[0-9+() -]{10,20}"
                placeholder="(35) 99999-9999"
                className={inputClass}
              />
            </label>
          </div>

          <label className="mt-5 block text-xs text-ink/70">
            Aparelho
            <select
              name="appliance"
              required
              value={appliance}
              onChange={(event) => setAppliance(event.target.value)}
              className={inputClass}
            >
              <option value="" disabled>
                Selecione o aparelho
              </option>
              {SITE.services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.title}
                </option>
              ))}
            </select>
          </label>

          <label className="mt-5 block text-xs text-ink/70">
            O que está acontecendo?
            <textarea
              name="description"
              required
              minLength={8}
              maxLength={1500}
              rows={5}
              placeholder="Descreva o problema e quando ele começou."
              className={`${inputClass} resize-y py-3`}
            />
          </label>

          <label className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
            Não preencha este campo
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>

          <button
            type="submit"
            disabled={state === "sending"}
            className="mt-6 inline-flex min-h-14 w-full items-center justify-center rounded-full bg-brand-orange px-6 text-sm font-semibold text-[#11111a] transition hover:bg-[#ff9638] disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
          >
            {state === "sending" ? "Enviando pedido…" : "Enviar pedido de serviço"}
          </button>

          {message && (
            <p
              role="status"
              className={`mt-4 rounded-xl border px-4 py-3 text-sm ${
                state === "success"
                  ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-100 light:border-emerald-600/30 light:text-emerald-800"
                  : "border-red-400/25 bg-red-400/10 text-red-100 light:border-red-600/30 light:text-red-800"
              }`}
            >
              {message}
            </p>
          )}

          {state === "error" && whatsappFallback && (
            <a
              href={whatsappFallback}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-full border border-emerald-300/30 bg-emerald-400/10 px-6 text-sm font-semibold text-emerald-100 light:border-emerald-600/40 light:text-emerald-800 transition hover:bg-emerald-400/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
            >
              Enviar esses dados pelo WhatsApp
            </a>
          )}

          <p className="mt-4 text-center text-[10px] leading-5 text-ink/35">
            Seus dados são usados apenas para responder a este pedido.
          </p>
        </form>
      </div>
    </section>
  );
}
