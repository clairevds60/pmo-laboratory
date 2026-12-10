import type { MetadataRoute } from "next";
import { SITE } from "@/components/site";

export const dynamic = "force-static";

/*
 * Rien d'interdit ici, volontairement : /connexion et /app portent une balise
 * noindex, et un moteur doit pouvoir lire une page pour y voir cette balise.
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE}/sitemap.xml` };
}
