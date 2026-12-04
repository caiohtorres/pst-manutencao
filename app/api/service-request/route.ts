import { SITE } from "@/src/data/site";

export const runtime = "nodejs";

type ServiceRequest = {
  name?: unknown;
  phone?: unknown;
  appliance?: unknown;
  description?: unknown;
  website?: unknown;
};

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  let body: ServiceRequest;

  try {
    body = (await request.json()) as ServiceRequest;
  } catch {
    return Response.json({ error: "Não foi possível ler o formulário." }, { status: 400 });
  }

  // Campo invisível: bots costumam preenchê-lo; pessoas não.
  if (clean(body.website, 200)) {
    return Response.json({ message: "Pedido recebido." });
  }

  const name = clean(body.name, 100);
  const phone = clean(body.phone, 20);
  const applianceId = clean(body.appliance, 60);
  const description = clean(body.description, 1500);
  const service = SITE.services.find((item) => item.id === applianceId);
  const phoneIsValid = /^[0-9+()\s-]{10,20}$/.test(phone);

  if (name.length < 2 || !phoneIsValid || !service || description.length < 8) {
    return Response.json(
      { error: "Confira nome, telefone, aparelho e descrição antes de enviar." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = SITE.contact.email;

  if (!apiKey || !from || !to) {
    return Response.json(
      {
        error:
          "O formulário ainda precisa de configuração de e-mail. Fale com o Pablo pelo WhatsApp enquanto isso.",
      },
      { status: 503 },
    );
  }

  const emailBody = [
    "Novo pedido de serviço — PST Manutenção",
    "",
    `Nome: ${name}`,
    `Telefone: ${phone}`,
    `Aparelho: ${service.title}`,
    "",
    "Descrição do problema:",
    description,
  ].join("\n");

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `${SITE.email.subjectPrefix}: ${service.title}`,
        text: emailBody,
      }),
    });

    if (!resendResponse.ok) {
      return Response.json(
        { error: "O serviço de e-mail não aceitou o pedido. Tente pelo WhatsApp." },
        { status: 502 },
      );
    }

    return Response.json({ message: "Pedido enviado. Em breve o Pablo entrará em contato." });
  } catch {
    return Response.json(
      { error: "Não foi possível conectar ao serviço de e-mail. Tente pelo WhatsApp." },
      { status: 502 },
    );
  }
}
