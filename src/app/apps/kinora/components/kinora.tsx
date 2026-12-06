import Image from "next/image"

const REPO = "https://github.com/shahriyardx/kinora"
const RELEASE = "https://github.com/shahriyardx/kinora/releases/latest"
const LINUX_INSTALL =
  "curl -fsSL https://github.com/shahriyardx/kinora/releases/latest/download/install.sh | sh"

// Kinora brand — read off its own icon and hero art.
const BG = "#06100F"
const PANEL = "#0B1A19"
const EDGE = "#173230"
const TEAL = "#01E5C4"
const DIM = "#8FA6A3"
const TEXT = "#ECF5F3"

const features = [
  {
    title: "Plays everything",
    body: "MKV, MP4, AVI, HEVC, AV1 and more, with subtitles and every audio track. Playback by mpv.",
  },
  {
    title: "A library that looks after itself",
    body: "Drop in a folder. New files are picked up and it all works offline. Films get posters; recordings get frame thumbnails.",
  },
  {
    title: "Links, live TV and torrents",
    body: "YouTube and other sites, M3U playlists and magnet links, in the same player.",
  },
  {
    title: "Small things done right",
    body: "Skip Intro, resume where you stopped, picture and sound adjustments, rebindable keys.",
  },
]

const steps = [
  "On the computer with the films: Settings → Sharing → turn on Let my devices watch this library.",
  "On the other computer: Settings → Sharing → Connect. Confirm the same 6-digit code on both.",
  "Its films and series join your library. Press play — nothing is copied.",
]

const installs = [
  {
    os: "Mac",
    note: "macOS 15+, Apple Silicon",
    how: "Download the .dmg and drag Kinora to Applications. The first time, right-click it and choose Open.",
  },
  {
    os: "Windows",
    note: "x64",
    how: "Run the setup .exe. If Windows warns you, choose More info, then Run anyway.",
  },
  {
    os: "Linux",
    note: "x86_64 and ARM64",
    how: "Run the install script below, or grab the .tar.gz from the release.",
  },
]

export function Kinora() {
  return (
    <div
      className="min-h-screen font-sans"
      style={{
        color: TEXT,
        background: `radial-gradient(ellipse 80% 50% at 20% 0%, #0D2A26 0%, ${BG} 60%)`,
        backgroundColor: BG,
      }}
    >
      <header
        className="sticky top-0 z-50 border-b backdrop-blur-md"
        style={{ borderColor: EDGE, backgroundColor: `${BG}d9` }}
      >
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-3">
          <Image
            src="/apps/kinora/icon.png"
            alt=""
            width={28}
            height={28}
            className="size-7 rounded-md"
          />
          <span className="font-semibold tracking-tight">Kinora</span>
          <nav className="ml-auto flex items-center gap-1 text-sm">
            <a
              href={REPO}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-3 py-1.5 transition-colors hover:bg-white/5"
              style={{ color: DIM }}
            >
              Source
            </a>
            <a
              href={RELEASE}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-4 py-1.5 font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: TEAL, color: BG }}
            >
              Download
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-24">
        <section className="pt-16 md:pt-24">
          <Image
            src="/apps/kinora/icon.png"
            alt="Kinora logo"
            width={80}
            height={80}
            className="size-20 rounded-2xl"
            style={{ boxShadow: `0 0 60px ${TEAL}33` }}
          />
          <h1 className="font-sans mt-8 text-[clamp(3rem,10vw,6rem)] leading-none font-bold tracking-tight">
            Kinora
          </h1>
          <p
            className="mt-5 max-w-xl text-xl leading-snug md:text-2xl"
            style={{ color: DIM }}
          >
            A beautiful, free video player. Library, posters, streams, torrents.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {["Mac", "Windows", "Linux"].map((os, i) => (
              <a
                key={os}
                href={RELEASE}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border px-5 py-2 text-sm font-semibold transition-opacity hover:opacity-85"
                style={
                  i === 0
                    ? { backgroundColor: TEAL, borderColor: TEAL, color: BG }
                    : { borderColor: EDGE, color: TEXT }
                }
              >
                {os}
              </a>
            ))}
          </div>
          <p className="mt-3 text-xs" style={{ color: DIM }}>
            Free and open source · GPL-3.0
          </p>

          <div className="mt-14 grid gap-4 md:grid-cols-2">
            <Image
              src="/apps/kinora/player.webp"
              alt="Kinora playing a film with its controls at the bottom of the window"
              width={1800}
              height={1068}
              priority
              sizes="(max-width: 768px) 100vw, 560px"
              className="h-auto w-full rounded-xl border"
              style={{ borderColor: EDGE }}
            />
            <Image
              src="/apps/kinora/library.webp"
              alt="The Kinora library, a grid of film posters with a sidebar for movies, series and streams"
              width={1800}
              height={1068}
              sizes="(max-width: 768px) 100vw, 560px"
              className="h-auto w-full rounded-xl border"
              style={{ borderColor: EDGE }}
            />
          </div>
        </section>

        <section className="pt-20">
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-xl border p-6"
                style={{ borderColor: EDGE, backgroundColor: PANEL }}
              >
                <h2 className="font-sans font-semibold tracking-tight">
                  {f.title}
                </h2>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: DIM }}
                >
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="pt-20">
          <h2 className="font-sans text-2xl font-bold tracking-tight md:text-3xl">
            Watch from your other computers
          </h2>
          <p className="mt-3 max-w-2xl" style={{ color: DIM }}>
            Films on the desktop, but you are on the laptop? Kinora streams them
            over your home network. Only devices you allowed can see your
            library, and everything between them is encrypted.
          </p>
          <ol className="mt-8 flex flex-col gap-3">
            {steps.map((s, i) => (
              <li key={s} className="flex items-start gap-4">
                <span
                  className="flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
                  style={{ backgroundColor: `${TEAL}1f`, color: TEAL }}
                >
                  {i + 1}
                </span>
                <span className="pt-0.5 text-sm" style={{ color: DIM }}>
                  {s}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="pt-20">
          <h2 className="font-sans text-2xl font-bold tracking-tight md:text-3xl">
            Install
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {installs.map((i) => (
              <div
                key={i.os}
                className="rounded-xl border p-6"
                style={{ borderColor: EDGE, backgroundColor: PANEL }}
              >
                <div className="flex items-baseline gap-2">
                  <h3 className="font-sans font-semibold">{i.os}</h3>
                  <span className="text-xs" style={{ color: DIM }}>
                    {i.note}
                  </span>
                </div>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: DIM }}
                >
                  {i.how}
                </p>
              </div>
            ))}
          </div>
          <pre
            className="mt-4 overflow-x-auto rounded-xl border p-4 font-mono text-xs"
            style={{ borderColor: EDGE, backgroundColor: PANEL }}
          >
            <code>
              <span aria-hidden="true" style={{ color: TEAL }}>
                ${" "}
              </span>
              {LINUX_INSTALL}
            </code>
          </pre>
          <p
            className="mt-6 max-w-2xl text-xs leading-relaxed"
            style={{ color: DIM }}
          >
            Posters need a free TMDB key; online subtitles need a free
            OpenSubtitles key. Your files are only read, never changed. Kinora
            is a player: it does not provide or search for content. This product
            uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
        </section>
      </main>

      <footer className="border-t" style={{ borderColor: EDGE }}>
        <div
          className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-6 text-xs"
          style={{ color: DIM }}
        >
          <span>Kinora · GPL-3.0 · Rust, Qt and mpv</span>
          <a
            href={REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto transition-colors hover:text-white"
          >
            Source
          </a>
        </div>
      </footer>
    </div>
  )
}
