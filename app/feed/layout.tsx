import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Feed",
  description: "Relatos e histórias da comunidade Guaiamu.",
  robots: { index: false, follow: false },
};

export default function FeedLayout({ children }: { children: React.ReactNode }) {
  return children;
}
