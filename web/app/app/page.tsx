import type { Metadata } from "next";
import EspaceOutil from "./EspaceOutil";

export const metadata: Metadata = {
  title: "PMO Lab — l'outil",
  robots: { index: false, follow: false },
};

export default function AppPage() {
  return <EspaceOutil />;
}
