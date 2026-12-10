import type { MetadataRoute } from "next";
import { SITE } from "@/src/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Rotas internas do Next.js e de API não são páginas para a busca.
      disallow: ["/api/"],
    },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
