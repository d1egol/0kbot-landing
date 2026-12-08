import { createElement, type ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import { WHATSAPP_NUMBER } from "@/lib/constants";
import {
  almacenConRespaldo,
  CLAVE_ORIGEN_SESION,
  construirMensajeWhatsapp,
  construirUrlWhatsapp,
  leerOrigen,
  limpiarOrigen,
  nombrePagina,
  resolverOrigen,
  type AlmacenOrigen,
} from "@/lib/whatsapp";

function almacenFalso(inicial: Record<string, string> = {}): AlmacenOrigen & { datos: Record<string, string> } {
  const datos = { ...inicial };
  return {
    datos,
    getItem: (k) => (k in datos ? datos[k] : null),
    setItem: (k, v) => {
      datos[k] = v;
    },
  };
}

function textoDe(url: string): string {
  return new URL(url).searchParams.get("text") ?? "";
}

describe("nombrePagina", () => {
  it("usa la ruta sin query, ancla ni barra final", () => {
    expect(nombrePagina("/servicios/")).toBe("/servicios");
    expect(nombrePagina("/blog/mi-articulo?x=1#h")).toBe("/blog/mi-articulo");
  });
  it("muestra la portada como inicio", () => {
    expect(nombrePagina("/")).toBe("/ (inicio)");
    expect(nombrePagina("")).toBe("/ (inicio)");
    expect(nombrePagina(null)).toBe("/ (inicio)");
    expect(nombrePagina(undefined)).toBe("/ (inicio)");
  });
  it("antepone la barra y acota el largo", () => {
    expect(nombrePagina("contacto")).toBe("/contacto");
    expect(nombrePagina(`/${"a".repeat(300)}`).length).toBeLessThanOrEqual(80);
  });
});

describe("limpiarOrigen / leerOrigen", () => {
  it("normaliza a minúsculas sin tildes ni símbolos raros", () => {
    expect(limpiarOrigen("Correo-Constructora Ñandú!")).toBe("correo-constructora-nandu");
    expect(limpiarOrigen("  ")).toBeNull();
    expect(limpiarOrigen(null)).toBeNull();
    expect(limpiarOrigen("***")).toBeNull();
  });
  it("acota el largo", () => {
    const o = limpiarOrigen("x".repeat(200));
    expect(o?.length).toBe(40);
  });
  it("lee ?origen= y ?utm_source=, con prioridad para origen", () => {
    expect(leerOrigen("?origen=correo")).toBe("correo");
    expect(leerOrigen("?utm_source=linkedin")).toBe("linkedin");
    expect(leerOrigen("?utm_source=linkedin&origen=correo-acme")).toBe("correo-acme");
    expect(leerOrigen("?origen=&utm_source=newsletter")).toBe("newsletter");
  });
  it("devuelve null sin origen", () => {
    expect(leerOrigen("")).toBeNull();
    expect(leerOrigen(null)).toBeNull();
    expect(leerOrigen("?otra=1")).toBeNull();
  });
});

describe("construirMensajeWhatsapp / construirUrlWhatsapp", () => {
  it("termina con «Vengo de: <página>»", () => {
    const m = construirMensajeWhatsapp("/servicios");
    expect(m.startsWith("Hola, vi 0kbot.com")).toBe(true);
    expect(m.endsWith("Vengo de: /servicios")).toBe(true);
  });
  it("suma el origen: «Vengo de: /servicios · correo»", () => {
    expect(construirMensajeWhatsapp("/servicios", "correo").endsWith("Vengo de: /servicios · correo")).toBe(true);
  });
  it("arma una URL wa.me con el número de 0kbot y el texto codificado", () => {
    const url = construirUrlWhatsapp("/contacto", "correo-acme");
    expect(url.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`)).toBe(true);
    expect(textoDe(url)).toBe(construirMensajeWhatsapp("/contacto", "correo-acme"));
    expect(url).not.toContain(" ");
  });
});

describe("resolverOrigen", () => {
  it("toma el origen de la URL y lo recuerda para el resto de la visita", () => {
    const almacen = almacenFalso();
    expect(resolverOrigen("?origen=correo-acme", almacen)).toBe("correo-acme");
    expect(almacen.datos[CLAVE_ORIGEN_SESION]).toBe("correo-acme");
    expect(resolverOrigen("", almacen)).toBe("correo-acme");
  });
  it("un origen nuevo en la URL reemplaza al recordado", () => {
    const almacen = almacenFalso({ [CLAVE_ORIGEN_SESION]: "correo-acme" });
    expect(resolverOrigen("?utm_source=linkedin", almacen)).toBe("linkedin");
    expect(almacen.datos[CLAVE_ORIGEN_SESION]).toBe("linkedin");
  });
  it("sin almacén o con almacén que falla no lanza", () => {
    expect(resolverOrigen("?origen=correo", null)).toBe("correo");
    expect(resolverOrigen("", undefined)).toBeNull();
    const roto: AlmacenOrigen = {
      getItem: () => {
        throw new Error("bloqueado");
      },
      setItem: () => {
        throw new Error("bloqueado");
      },
    };
    expect(resolverOrigen("?origen=correo", roto)).toBe("correo");
    expect(resolverOrigen("", roto)).toBeNull();
  });
  it("con respaldo en memoria, el origen sobrevive a la navegación aunque el almacén falle (revisión DeepSeek, MEDIA)", () => {
    const roto: AlmacenOrigen = {
      getItem: () => {
        throw new Error("bloqueado");
      },
      setItem: () => {
        throw new Error("bloqueado");
      },
    };
    const almacen = almacenConRespaldo(roto);
    expect(resolverOrigen("?origen=correo-acme", almacen)).toBe("correo-acme");
    expect(resolverOrigen("", almacen)).toBe("correo-acme");
    const sinNavegador = almacenConRespaldo(null);
    expect(resolverOrigen("?origen=correo-b", sinNavegador)).toBe("correo-b");
    expect(resolverOrigen("", sinNavegador)).toBe("correo-b");
  });
  it("el respaldo prefiere el almacén real cuando funciona", () => {
    const real = almacenFalso({ [CLAVE_ORIGEN_SESION]: "linkedin" });
    const almacen = almacenConRespaldo(real);
    expect(resolverOrigen("", almacen)).toBe("linkedin");
    expect(resolverOrigen("?origen=correo-acme", almacen)).toBe("correo-acme");
    expect(real.datos[CLAVE_ORIGEN_SESION]).toBe("correo-acme");
  });
});

describe("entradas hostiles (revisión DeepSeek, BAJA)", () => {
  it("el origen no puede inyectar parámetros, saltos de línea ni etiquetas", () => {
    expect(leerOrigen("?origen=foo%26text%3Dx")).toBe("foo-text-x");
    expect(leerOrigen("?origen=%0A%0Ainyectado")).toBe("inyectado");
    expect(leerOrigen("?origen=%3Cscript%3Ealert(1)%3C%2Fscript%3E")).toBe("script-alert-1-script");
    const url = construirUrlWhatsapp("/", leerOrigen("?origen=a%0Atext%3Dhola%26x"));
    expect([...new URL(url).searchParams.keys()]).toEqual(["text"]);
    expect(textoDe(url).split("\n")).toHaveLength(2);
  });
  it("la ruta no mete caracteres de control en el mensaje", () => {
    expect(nombrePagina("/blog/a\nb\r\tc")).toBe("/blog/abc");
    expect(construirMensajeWhatsapp("/x\n\nVengo de: falso").split("\n")).toHaveLength(2);
  });
});

describe("WhatsAppLink (render del servidor)", () => {
  const propsBase = { ctaName: "t", location: "t", className: "x" };
  it("renderiza sin romper y ya trae «Vengo de» en el href", () => {
    const html = renderToStaticMarkup(
      createElement(WhatsAppLink, { ...propsBase, children: "Escríbenos" } as ComponentProps<typeof WhatsAppLink>),
    );
    const href = /href="([^"]+)"/.exec(html)?.[1]?.replaceAll("&amp;", "&") ?? "";
    expect(href.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`)).toBe(true);
    expect(textoDe(href)).toContain("Vengo de:");
    expect(html).toContain("Escríbenos");
  });
  it("abre en pestaña nueva con rel seguro si se pide", () => {
    const html = renderToStaticMarkup(
      createElement(WhatsAppLink, { ...propsBase, nuevaPestana: true, children: "WhatsApp" } as ComponentProps<typeof WhatsAppLink>),
    );
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
  });
});
