import { SITE } from "@/src/data/site";

/**
 * Dados estruturados (JSON-LD) da página inicial.
 *
 * Usa só informações públicas e confirmadas: nome, site, telefone,
 * cidade atendida, serviços, técnico responsável e Instagram.
 * Não inclui endereço de rua, horário, preço nem avaliações.
 */
export default function StructuredData() {
  const businessId = `${SITE.url}/#empresa`;
  const websiteId = `${SITE.url}/#site`;

  const areaServed = SITE.contact.serviceArea.map((city) => ({
    "@type": "City",
    name: city,
    containedInPlace: {
      "@type": "State",
      name: "Minas Gerais",
    },
  }));

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${SITE.url}/`,
        name: SITE.shortName,
        alternateName: [SITE.brand, "pstmanutencao.com.br"],
        inLanguage: "pt-BR",
        publisher: { "@id": businessId },
      },
      {
        // schema.org não tem um tipo específico para conserto de
        // eletrodomésticos, então usamos LocalBusiness e descrevemos
        // os serviços no catálogo abaixo.
        "@type": "LocalBusiness",
        "@id": businessId,
        name: SITE.brand,
        alternateName: [SITE.shortName, "PST Manutenção em Linha Branca"],
        description: SITE.seo.description,
        url: `${SITE.url}/`,
        telephone: SITE.contact.phoneE164,
        logo: `${SITE.url}/images/pst-logo.png`,
        image: [`${SITE.url}/opengraph-image.png`, `${SITE.url}${SITE.about.photo}`],
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE.contact.city,
          addressRegion: SITE.contact.state,
          addressCountry: "BR",
        },
        areaServed,
        sameAs: [SITE.instagram],
        employee: {
          "@type": "Person",
          name: SITE.about.name,
          jobTitle: "Técnico em Eletrotécnica",
        },
        knowsLanguage: "pt-BR",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Serviços de conserto e higienização de eletrodomésticos",
          itemListElement: SITE.services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name:
                service.id === "higienizacao"
                  ? service.title
                  : `Conserto de ${service.title.toLowerCase()}`,
              description: service.description,
              areaServed,
            },
          })),
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
