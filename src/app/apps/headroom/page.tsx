import type { Metadata } from "next"
import { Headroom } from "./components/headroom"

export const metadata: Metadata = {
  title: "Headroom — A small, fast disk cleaner for developers",
  description:
    "Headroom finds old node_modules, Python environments, build folders, Docker images, caches and big files, tells you why each is safe to remove, and deletes only what you confirm. Mac, Windows and Linux. MIT.",
  icons: {
    icon: "/apps/headroom/favicon.png",
    apple: "/apps/headroom/icon.png",
  },
  openGraph: {
    title: "Headroom — A small, fast disk cleaner for developers",
    description:
      "Free up space from build folders, Docker, dev caches and big files. Nothing is deleted without your confirmation.",
    type: "website",
  },
}

export default function HeadroomPage() {
  return <Headroom />
}
