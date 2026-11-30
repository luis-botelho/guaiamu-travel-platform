import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prévia registrada",
  robots: { index: false, follow: false },
};

export default function ClaimSuccessLayout({ children }: { children: React.ReactNode }) {
  return children;
}
