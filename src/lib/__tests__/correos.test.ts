import { describe, expect, it } from "vitest";
import { AGENDA_URL, CONTACT_EMAIL } from "@/lib/constants";
import type { DiagnosticoInput, LeadInput, OnboardingInput } from "@/lib/validations";
import { armarCorreo } from "@/lib/email";
import {
  enlaceWhatsappTelefono,
  escaparHtml,
  htmlATexto,
  textoReflejable,
} from "@/lib/email-templates/shared";
import { leadConfirmationHtml } from "@/lib/email-templates/lead-confirmation";
import { leadNotificationHtml } from "@/lib/email-templates/lead-notification";
import { diagnosticoConfirmationHtml } from "@/lib/email-templates/diagnostico-confirmation";
import { diagnosticoNotificationHtml } from "@/lib/email-templates/diagnostico-notification";
import { onboardingConfirmationHtml } from "@/lib/email-templates/onboarding-confirmation";
import { onboardingNotificationHtml } from "@/lib/email-templates/onboarding-notification";

const ENLACE = '<a href="https://phishing.example">x</a>';
const SCRIPT = '"><script>alert(1)</script>';
const ATAQUE = `${ENLACE} ${SCRIPT}`;

// Todos los campos de texto libre (y los de lista, forzados) con el ataque.
const leadAtaque = {
  nombre: ATAQUE,
  email: `${ATAQUE}@ejemplo.cl`,
  empresa: ATAQUE,
  cargo: ATAQUE,
  tamano_empresa: ATAQUE,
  problema: ATAQUE,
  fuente: ATAQUE,
  estado: "nuevo",
  consent: true,
} as unknown as LeadInput;

const diagnosticoAtaque = {
  nombre: ATAQUE,
  email: `${ATAQUE}@ejemplo.cl`,
  telefono: ATAQUE,
  empresa: ATAQUE,
  tamano: ATAQUE,
  industria: ATAQUE,
  dolor: ATAQUE,
  intentadoAntes: true,
  intentadoDetalle: ATAQUE,
  timeline: ATAQUE,
  servicioInteres: ATAQUE,
  consent: true,
} as unknown as DiagnosticoInput;

const onboardingAtaque = {
  nombre: ATAQUE,
  email: `${ATAQUE}@ejemplo.cl`,
  empresa: ATAQUE,
  telefono: ATAQUE,
  rubro: ATAQUE,
  tamano: ATAQUE,
  proceso_principal: ATAQUE,
  intentado_antes: ATAQUE,
  resultado_ideal: ATAQUE,
  plazo: ATAQUE,
  presupuesto: ATAQUE,
  consent: true,
} as unknown as OnboardingInput;

const leadNormal: LeadInput = {
  nombre: "Ana Pérez",
  email: "ana@ejemplo.cl",
  empresa: "ACME & Hijos",
  cargo: "Gerenta",
  tamano_empresa: "20-50",
  problema: "Tenemos planillas por todos lados",
  fuente: "landing_hero",
  estado: "nuevo",
  consent: true,
};

const diagnosticoNormal: DiagnosticoInput = {
  nombre: "Ana Pérez",
  email: "ana@ejemplo.cl",
  telefono: "+56 9 1234 5678",
  empresa: "ACME",
  tamano: "20-50",
  industria: "Retail",
  dolor: "Inventario descuadrado",
  intentadoAntes: false,
  timeline: "En los próximos 3 meses",
  consent: true,
};

const onboardingNormal: OnboardingInput = {
  nombre: "Ana Pérez",
  email: "ana@ejemplo.cl",
  empresa: "ACME",
  telefono: "9 1234 5678",
  rubro: "Retail / Comercio",
  tamano: "6-20",
  proceso_principal: "Conciliar ventas con bodega",
  intentado_antes: "Excel / hojas de cálculo",
  resultado_ideal: "Saber el stock real cada día",
  plazo: "1-3 meses",
  presupuesto: "12 a 40 UF",
  consent: true,
};

const PLANTILLAS: Array<[string, () => string]> = [
  ["lead-confirmation", () => leadConfirmationHtml(leadAtaque)],
  ["lead-notification", () => leadNotificationHtml(leadAtaque)],
  ["diagnostico-confirmation", () => diagnosticoConfirmationHtml(diagnosticoAtaque)],
  ["diagnostico-notification", () => diagnosticoNotificationHtml(diagnosticoAtaque)],
  ["onboarding-confirmation", () => onboardingConfirmationHtml(onboardingAtaque)],
  ["onboarding-notification", () => onboardingNotificationHtml(onboardingAtaque)],
];

describe("escaparHtml", () => {
  it("escapa & < > \" '", () => {
    expect(escaparHtml(`&<>"'`)).toBe("&amp;&lt;&gt;&quot;&#39;");
  });
  it("devuelve cadena vacía con null o undefined", () => {
    expect(escaparHtml(null)).toBe("");
    expect(escaparHtml(undefined)).toBe("");
  });
  it("no vuelve a escapar texto sin caracteres especiales y convierte números", () => {
    expect(escaparHtml("Hola Ana")).toBe("Hola Ana");
    expect(escaparHtml(42 as unknown as string)).toBe("42");
  });
});

describe("las 6 plantillas escapan lo que escribe la persona", () => {
  it.each(PLANTILLAS)("%s no deja enlaces ni scripts activos", (_nombre, generar) => {
    const html = generar();
    expect(html).not.toContain('<a href="https://phishing.example"');
    expect(html).not.toContain("<script");
    expect(html).toContain("&lt;a");
  });
});

describe("htmlATexto", () => {
  it("convierte saltos, quita etiquetas y junta líneas en blanco", () => {
    const t = htmlATexto("<p>Hola</p><p>Mundo<br>otra línea</p><div></div><div></div><p>Fin</p>");
    expect(t).toBe("Hola\n\nMundo\notra línea\n\nFin");
    expect(t).not.toMatch(/<[^>]+>/);
  });
  it("conserva la URL de los enlaces: T (U), o solo U si coinciden", () => {
    expect(htmlATexto('<a href="https://0kbot.com/privacidad">Política</a>')).toBe(
      "Política (https://0kbot.com/privacidad)"
    );
    expect(htmlATexto('<a href="https://0kbot.com">https://0kbot.com</a>')).toBe("https://0kbot.com");
  });
  it("decodifica las 5 entidades de escaparHtml y &nbsp;", () => {
    expect(htmlATexto("<p>a &amp; b &lt;c&gt; &quot;d&quot; &#39;e&#39;&nbsp;f</p>")).toBe(
      `a & b <c> "d" 'e' f`
    );
  });
  it("ignora la cabecera y no decodifica dos veces", () => {
    expect(htmlATexto("<head><meta charset=\"UTF-8\"></head><body><p>&amp;lt;</p></body>")).toBe("&lt;");
  });
  it("separa las celdas de una fila con dos puntos", () => {
    expect(htmlATexto("<table><tr><td>Empresa</td><td>ACME</td></tr><tr><td>Rubro</td><td>Retail</td></tr></table>")).toBe(
      "Empresa: ACME\nRubro: Retail"
    );
  });
});

describe("enlaceWhatsappTelefono", () => {
  it("deja solo dígitos y antepone 56 a los móviles de 9 dígitos", () => {
    expect(enlaceWhatsappTelefono("9 1234 5678")).toBe("https://wa.me/56912345678");
    expect(enlaceWhatsappTelefono("912345678")).toBe("https://wa.me/56912345678");
  });
  it("deja igual los que ya empiezan con 56", () => {
    expect(enlaceWhatsappTelefono("+56 9 1234 5678")).toBe("https://wa.me/56912345678");
    expect(enlaceWhatsappTelefono("56912345678")).toBe("https://wa.me/56912345678");
  });
  it("antepone 56 a cualquier número chileno de 9 dígitos, también la red fija", () => {
    expect(enlaceWhatsappTelefono("2 2123 4567")).toBe("https://wa.me/56221234567");
    expect(enlaceWhatsappTelefono("+56 2 2123 4567")).toBe("https://wa.me/56221234567");
    expect(enlaceWhatsappTelefono("41 234 5678")).toBe("https://wa.me/56412345678");
  });
  it("con 8 dígitos el número es ambiguo (formato antiguo) y no lleva enlace", () => {
    expect(enlaceWhatsappTelefono("22123456")).toBeNull();
    expect(enlaceWhatsappTelefono("12345678")).toBeNull();
  });
  it("los internacionales de 10 a 15 dígitos quedan igual", () => {
    expect(enlaceWhatsappTelefono("+1 415 555 0100")).toBe("https://wa.me/14155550100");
  });
  it("no hay enlace con menos de 8 dígitos, vacío o sin dígitos", () => {
    expect(enlaceWhatsappTelefono("1234567")).toBeNull();
    expect(enlaceWhatsappTelefono("")).toBeNull();
    expect(enlaceWhatsappTelefono(undefined)).toBeNull();
    expect(enlaceWhatsappTelefono("sin número")).toBeNull();
  });
});

describe("avisos internos con teléfono", () => {
  it("diagnóstico: enlace wa.me junto al número", () => {
    const html = diagnosticoNotificationHtml(diagnosticoNormal);
    expect(html).toContain('href="https://wa.me/56912345678"');
    expect(html).toContain("+56 9 1234 5678");
  });
  it("onboarding: enlace wa.me junto al número", () => {
    const html = onboardingNotificationHtml(onboardingNormal);
    expect(html).toContain('href="https://wa.me/56912345678"');
  });
  it("teléfono corto: solo el texto, sin enlace wa.me", () => {
    const corto = { ...diagnosticoNormal, telefono: "123" };
    const html = diagnosticoNotificationHtml(corto);
    expect(html).not.toContain("wa.me/");
    expect(html).toContain("123");
    const corto2 = { ...onboardingNormal, telefono: "<b>12</b>" };
    const html2 = onboardingNotificationHtml(corto2);
    expect(html2).not.toContain("wa.me/");
    expect(html2).toContain("&lt;b&gt;12&lt;/b&gt;");
  });
});

describe("armarCorreo", () => {
  const casos = [
    ["lead", leadNormal],
    ["diagnostico", diagnosticoNormal],
    ["onboarding", onboardingNormal],
  ] as const;

  it.each(casos)("%s: trae texto plano no vacío y sin etiquetas", (flow, payload) => {
    for (const kind of ["confirmation", "notification"] as const) {
      const correo = armarCorreo(flow, kind, payload as never);
      expect(correo.html.length).toBeGreaterThan(0);
      expect(correo.text.trim().length).toBeGreaterThan(0);
      expect(correo.text).not.toMatch(/<\/?[a-z][^>]*>/i);
      expect(correo.from).toContain(CONTACT_EMAIL);
    }
  });

  it.each(casos)("%s: la confirmación va a la persona y responde a hola@", (flow, payload) => {
    const correo = armarCorreo(flow, "confirmation", payload as never);
    expect(correo.to).toBe(payload.email);
    expect(correo.replyTo).toBe(CONTACT_EMAIL);
  });

  it.each(casos)("%s: el aviso interno responde a la persona", (flow, payload) => {
    const correo = armarCorreo(flow, "notification", payload as never);
    expect(correo.replyTo).toBe(payload.email);
    expect(correo.to).not.toBe(payload.email);
  });

  it("el texto de la confirmación conserva las URL de los enlaces", () => {
    const correo = armarCorreo("lead", "confirmation", leadNormal);
    expect(correo.text).toContain(AGENDA_URL);
    expect(correo.text).toContain("https://0kbot.com/privacidad");
    expect(correo.text).toContain("ACME & Hijos");
  });

  it("asuntos nuevos de las confirmaciones", () => {
    expect(armarCorreo("lead", "confirmation", leadNormal).subject).toBe("Recibimos tu mensaje — 0kbot");
    expect(armarCorreo("diagnostico", "confirmation", diagnosticoNormal).subject).toBe(
      "Recibimos tus respuestas — 0kbot"
    );
    expect(armarCorreo("onboarding", "confirmation", onboardingNormal).subject).toBe(
      "Todo listo para nuestra reunión — 0kbot"
    );
  });
});

describe("copy de las confirmaciones", () => {
  const confirmaciones: Array<[string, string, string]> = [
    ["lead", leadConfirmationHtml(leadNormal), armarCorreo("lead", "confirmation", leadNormal).subject],
    [
      "diagnostico",
      diagnosticoConfirmationHtml(diagnosticoNormal),
      armarCorreo("diagnostico", "confirmation", diagnosticoNormal).subject,
    ],
    [
      "onboarding",
      onboardingConfirmationHtml(onboardingNormal),
      armarCorreo("onboarding", "confirmation", onboardingNormal).subject,
    ],
  ];

  it.each(confirmaciones)("%s: WhatsApp, razón social y privacidad", (_flow, html) => {
    expect(html).toContain("wa.me/56940829815");
    expect(html).toContain("0KBOT CONSULTING SPA");
    expect(html).toContain("0kbot.com/privacidad");
    expect(html).toContain("Usamos tus datos solo para responderte.");
    expect(html).not.toContain("identificamos dónde están tus pérdidas");
    expect(html).not.toContain("Cualquier consulta");
  });

  it("lead y diagnóstico traen el enlace de la agenda", () => {
    expect(leadConfirmationHtml(leadNormal)).toContain(AGENDA_URL);
    expect(diagnosticoConfirmationHtml(diagnosticoNormal)).toContain(AGENDA_URL);
  });

  it("lead: caja y líneas exactas", () => {
    const html = leadConfirmationHtml(leadNormal);
    expect(html).toContain("En la conversación (30 minutos, sin costo)");
    expect(html).toContain("→ Revisamos lo que nos contaste de ACME &amp; Hijos");
    expect(html).toContain("→ Entendemos cómo funciona hoy tu operación");
    expect(html).toContain("→ Te decimos con franqueza si conviene un diagnóstico");
    const sinEmpresa = leadConfirmationHtml({ ...leadNormal, empresa: undefined });
    expect(sinEmpresa).not.toContain("Revisamos lo que nos contaste");
  });

  it("diagnóstico: no dice «tu diagnóstico» ni en el asunto ni en el cuerpo", () => {
    const html = diagnosticoConfirmationHtml(diagnosticoNormal);
    const asunto = armarCorreo("diagnostico", "confirmation", diagnosticoNormal).subject;
    expect(html.toLowerCase()).not.toContain("tu diagnóstico");
    expect(asunto.toLowerCase()).not.toContain("tu diagnóstico");
    expect(html).toContain("Resumen de tus respuestas");
    expect(html).toContain("Recibimos tus respuestas.");
  });

  it("onboarding: sin primera persona singular y con el texto propio", () => {
    const html = onboardingConfirmationHtml(onboardingNormal);
    expect(html).not.toMatch(/Recibí\b|revisaré|tengo todo|Ya tengo/i);
    expect(html).toContain("Recibimos tu formulario.");
    expect(html).toContain("Lo que revisamos antes de vernos");
    expect(html).toContain("→ El proceso que nos contaste de ACME");
    expect(html).toContain("→ Qué datos y herramientas suelen intervenir en ese proceso en el rubro Retail / Comercio");
    expect(html).toContain("→ Una primera idea de por dónde partir");
    expect(html).toContain("escríbenos por WhatsApp");
  });
});

describe("textoReflejable", () => {
  it("omite https, www y dominios sueltos con o sin ruta", () => {
    expect(textoReflejable("mira https://phishing.example/x ya", 80)).toBe("mira [enlace omitido] ya");
    expect(textoReflejable("www.phishing.cl", 80)).toBe("[enlace omitido]");
    expect(textoReflejable("phishing.cl/pago", 80)).toBe("[enlace omitido]");
    expect(textoReflejable("ventas en algo.com y más", 80)).toBe("ventas en [enlace omitido] y más");
  });
  it("conserva «S.A.» y textos normales", () => {
    expect(textoReflejable("ACME S.A.", 80)).toBe("ACME S.A.");
    expect(textoReflejable("Inversiones Pérez Ltda.", 80)).toBe("Inversiones Pérez Ltda.");
  });
  it("quita caracteres de control, junta espacios y corta con «…»", () => {
    expect(textoReflejable("a\n\tb\u0000   c", 80)).toBe("a b c");
    expect(textoReflejable("x".repeat(200), 160)).toBe(`${"x".repeat(160)}…`);
    expect(textoReflejable("corto", 160)).toBe("corto");
  });
  it("devuelve el resultado ya escapado y vacío con null", () => {
    expect(textoReflejable("<b>&</b>", 80)).toBe("&lt;b&gt;&amp;&lt;/b&gt;");
    expect(textoReflejable(null, 80)).toBe("");
    expect(textoReflejable(undefined, 80)).toBe("");
  });
});

describe("las confirmaciones no reflejan enlaces ni textos largos", () => {
  const URLS = "https://phishing.example www.phishing.cl phishing.cl/pago";
  const campo = `ACME ${URLS}`;
  const lead = { ...leadNormal, nombre: `Ana ${URLS}`, empresa: campo } as LeadInput;
  const diag = {
    ...diagnosticoNormal,
    nombre: `Ana ${URLS}`,
    empresa: campo,
    industria: campo,
    dolor: campo,
    timeline: campo,
  } as DiagnosticoInput;
  const onb = { ...onboardingNormal, nombre: `Ana ${URLS}`, empresa: campo, rubro: campo } as unknown as OnboardingInput;

  const casos = [
    ["lead", lead],
    ["diagnostico", diag],
    ["onboarding", onb],
  ] as const;

  it.each(casos)("%s: ni html ni text contienen «phishing»", (flow, payload) => {
    const correo = armarCorreo(flow, "confirmation", payload as never);
    expect(correo.html).not.toContain("phishing");
    expect(correo.text).not.toContain("phishing");
    expect(correo.html).toContain("[enlace omitido]");
    expect(correo.html).toContain("ACME");
  });

  it.each(casos)("%s: el nombre que es solo URL saluda «Hola,»", (flow, payload) => {
    const soloUrl = { ...payload, nombre: "https://phishing.example/pago" };
    const correo = armarCorreo(flow, "confirmation", soloUrl as never);
    expect(correo.html).toContain("Hola,</p>");
    expect(correo.html).not.toContain("Hola [enlace omitido]");
    expect(correo.text).toMatch(/^Hola,$/m);
    const www = armarCorreo(flow, "confirmation", { ...payload, nombre: "www.phishing.cl" } as never);
    expect(www.html).toContain("Hola,</p>");
  });

  it("el saludo normal conserva el primer nombre", () => {
    expect(leadConfirmationHtml(leadNormal)).toContain("Hola Ana,</p>");
  });

  it("«ACME S.A.» se conserva en las confirmaciones", () => {
    expect(leadConfirmationHtml({ ...leadNormal, empresa: "ACME S.A." })).toContain("de ACME S.A.<br>");
    expect(diagnosticoConfirmationHtml({ ...diagnosticoNormal, empresa: "ACME S.A." })).toContain("ACME S.A.</td>");
    expect(onboardingConfirmationHtml({ ...onboardingNormal, empresa: "ACME S.A." })).toContain("de ACME S.A.<br>");
  });

  it("el dolor largo se corta a 160 con «…» y la empresa a 80", () => {
    const html = diagnosticoConfirmationHtml({
      ...diagnosticoNormal,
      dolor: "d".repeat(300),
      empresa: "e".repeat(300),
    });
    expect(html).toContain(`${"d".repeat(160)}…`);
    expect(html).not.toContain("d".repeat(161));
    expect(html).toContain(`${"e".repeat(80)}…`);
    expect(html).not.toContain("e".repeat(81));
  });

  it("los avisos internos SÍ conservan el dato completo, escapado", () => {
    const completo = "https://phishing.example/pago?a=1&b=2";
    const l = leadNotificationHtml({ ...leadNormal, empresa: completo, problema: completo });
    expect(l).toContain("https://phishing.example/pago?a=1&amp;b=2");
    const d = diagnosticoNotificationHtml({ ...diagnosticoNormal, empresa: completo, dolor: "x".repeat(400) });
    expect(d).toContain("https://phishing.example/pago?a=1&amp;b=2");
    expect(d).toContain("x".repeat(400));
    const o = onboardingNotificationHtml({ ...onboardingNormal, empresa: completo });
    expect(o).toContain("https://phishing.example/pago?a=1&amp;b=2");
  });
});

describe("asunto de los avisos internos", () => {
  it("no trae saltos de línea ni tabulaciones y se corta a 150", () => {
    const raro = "Ana\r\nBcc: x@y.cl\tZ";
    const largo = "E".repeat(400);
    const a = armarCorreo("lead", "notification", { ...leadNormal, nombre: raro, empresa: largo });
    expect(a.subject).not.toMatch(/[\r\n\t]/);
    expect(a.subject.length).toBeLessThanOrEqual(150);
    const b = armarCorreo("diagnostico", "notification", { ...diagnosticoNormal, nombre: raro });
    expect(b.subject).not.toMatch(/[\r\n\t]/);
    const c = armarCorreo("onboarding", "notification", { ...onboardingNormal, nombre: raro, empresa: largo });
    expect(c.subject).not.toMatch(/[\r\n\t]/);
    expect(c.subject.length).toBeLessThanOrEqual(150);
  });
  it("tampoco trae otros caracteres de control (NUL, DEL, etc.)", () => {
    const a = armarCorreo("lead", "notification", { ...leadNormal, nombre: "Ana\u0000\u0007\u001b\u007fPérez" });
    expect(a.subject).not.toMatch(/[\u0000-\u001f\u007f]/);
    expect(a.subject).toContain("Ana");
    expect(a.subject).toContain("Pérez");
  });
  it("un asunto normal queda igual", () => {
    expect(armarCorreo("lead", "notification", leadNormal).subject).toBe("Nuevo lead: Ana Pérez de ACME & Hijos");
  });
});

describe("onboarding: empresa que queda vacía al limpiarla", () => {
  it("no deja «nos contaste de» colgando", () => {
    const html = onboardingConfirmationHtml({ ...onboardingNormal, empresa: "\u0001\u0002" });
    expect(html).not.toMatch(/nos contaste de\s*<br>/);
    expect(html).toContain("Una primera idea de por dónde partir");
  });
});
