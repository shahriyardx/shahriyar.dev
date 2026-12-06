import type { Metadata } from "next"
import { Kinora } from "./components/kinora"

export const metadata: Metadata = {
  title: "Kinora — A beautiful, free video player",
  description:
    "Kinora plays almost any video and turns your folders into a library with posters, plots and episode names. Links, live TV, torrents and Skip Intro. Mac, Windows and Linux. GPL-3.0.",
  icons: {
    icon: "/apps/kinora/favicon.png",
    apple: "/apps/kinora/icon.png",
  },
  openGraph: {
    title: "Kinora — A beautiful, free video player",
    description:
      "Plays almost anything, keeps a library with posters, and streams to your other computers. Free and open source for Mac, Windows and Linux.",
    type: "website",
  },
}

export default function KinoraPage() {
  return <Kinora />
}
