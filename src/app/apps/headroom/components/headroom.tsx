import Image from "next/image"

const REPO = "https://github.com/shahriyardx/headroom"
const RELEASES = "https://github.com/shahriyardx/headroom/releases"
const LINUX_INSTALL =
  "curl -fsSL https://raw.githubusercontent.com/shahriyardx/headroom/main/get.sh | sh"

// Headroom brand — monochrome, with the green "Safe" dot from its icon.
const BG = "#0B0B0C"
const PANEL = "#111113"
const EDGE = "#262626"
const GREEN = "#4CC38A"
const DIM = "#A1A1AA"
const TEXT = "#EDEDEF"

const groups = [
  { name: "Idle project folders", why: "no commits for 14+ days" },
  { name: "Docker", why: "unused images and build cache" },
  { name: "Developer caches", why: "npm, pnpm, bun, uv, pip, cargo, go…" },
  { name: "App caches and logs", why: "keeps the newest of each" },
  { name: "Old packages", why: "keeps the 2 newest versions" },
  { name: "Large files", why: "the biggest things in your home folder" },
]

const features = [
  "Cleans build folders in projects you have not touched for two weeks.",
  "Frees space from Docker, developer caches, app caches, logs, old packages and the Trash.",
  "Finds large files in your home folder.",
  "Uninstalls apps together with the cache and settings they leave behind.",
  "Never deletes anything without your confirmation.",
]

const installs = [
  {
    os: "macOS",
    how: "Open the .dmg and drag Headroom to Applications. If macOS blocks it, go to System Settings → Privacy & Security → Open Anyway.",
  },
  {
    os: "Windows",
    how: "Run the setup .exe. If Windows protects your PC, click More info, then Run anyway.",
  },
  {
    os: "Linux",
    how: "Run the script below — run it again to update. Or use the .deb, .rpm or .AppImage.",
  },
]

export function Headroom() {
  return (
    <div
      className="min-h-screen font-sans"
      style={{ backgroundColor: BG, color: TEXT }}
    >
      <header
        className="sticky top-0 z-50 border-b backdrop-blur-md"
        style={{ borderColor: EDGE, backgroundColor: `${BG}d9` }}
      >
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-5 py-3">
          <Image
            src="/apps/headroom/icon.png"
            alt=""
            width={26}
            height={26}
            className="size-6.5"
          />
          <span className="text-sm font-semibold">Headroom</span>
          <nav className="ml-auto flex items-center gap-1 text-sm">
            <a
              href={REPO}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md px-3 py-1.5 transition-colors hover:bg-white/5"
              style={{ color: DIM }}
            >
              Source
            </a>
            <a
              href={RELEASES}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md px-3.5 py-1.5 font-medium transition-opacity hover:opacity-90"
              style={{ backgroundColor: TEXT, color: BG }}
            >
              Download
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-24">
        <section className="pt-16 md:pt-24">
          <p className="text-sm" style={{ color: DIM }}>
            Safe to clean
          </p>
          <h1 className="mt-1 font-mono text-[clamp(3.5rem,12vw,7rem)] leading-none font-semibold tracking-tighter">
            171.2
            <span className="ml-2 text-[0.4em]" style={{ color: DIM }}>
              GB
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-snug md:text-2xl">
            A small, fast disk cleaner for developers.
          </p>
          <p className="mt-3 max-w-2xl leading-relaxed" style={{ color: DIM }}>
            Headroom finds what fills your disk and tells you why each item is
            safe to remove. It deletes only what you confirm.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={RELEASES}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90"
              style={{ backgroundColor: TEXT, color: BG }}
            >
              Download
            </a>
            <span className="font-mono text-xs" style={{ color: DIM }}>
              macOS · Windows · Linux · MIT
            </span>
          </div>

          <Image
            src="/apps/headroom/overview.webp"
            alt="The Headroom overview: 171.2 GB safe to clean, with a ticked list of build caches, Docker cache, developer caches, unused images, idle projects, logs and old packages"
            width={1276}
            height={703}
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="mt-14 h-auto w-full rounded-lg border"
            style={{ borderColor: EDGE }}
          />
        </section>

        <section className="pt-20">
          <h2 className="font-sans text-sm" style={{ color: DIM }}>
            What it looks at
          </h2>
          <ul className="mt-4 border-t" style={{ borderColor: EDGE }}>
            {groups.map((g) => (
              <li
                key={g.name}
                className="flex items-center gap-4 border-b py-3.5"
                style={{ borderColor: EDGE }}
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{g.name}</p>
                  <p className="text-xs" style={{ color: DIM }}>
                    {g.why}
                  </p>
                </div>
                <span
                  className="rounded px-2 py-0.5 text-xs font-medium"
                  style={{ backgroundColor: `${GREEN}1f`, color: GREEN }}
                >
                  Safe
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="pt-20">
          <h2 className="font-sans text-sm" style={{ color: DIM }}>
            Features
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm">
                <span
                  aria-hidden="true"
                  className="mt-1.5 size-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: GREEN }}
                />
                <span style={{ color: DIM }}>{f}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="pt-20">
          <h2 className="font-sans text-sm" style={{ color: DIM }}>
            Install
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {installs.map((i) => (
              <div
                key={i.os}
                className="rounded-lg border p-5"
                style={{ borderColor: EDGE, backgroundColor: PANEL }}
              >
                <h3 className="font-sans text-sm font-semibold">{i.os}</h3>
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
            className="mt-4 overflow-x-auto rounded-lg border p-4 font-mono text-xs"
            style={{ borderColor: EDGE, backgroundColor: PANEL }}
          >
            <code>
              <span aria-hidden="true" style={{ color: GREEN }}>
                ${" "}
              </span>
              {LINUX_INSTALL}
            </code>
          </pre>
          <p className="mt-4 text-xs" style={{ color: DIM }}>
            Headroom is not code-signed yet, so Windows and macOS warn the first
            time you open it.
          </p>
        </section>
      </main>

      <footer className="border-t" style={{ borderColor: EDGE }}>
        <div
          className="mx-auto flex max-w-5xl items-center gap-4 px-5 py-6 font-mono text-xs"
          style={{ color: DIM }}
        >
          <span>Headroom · MIT</span>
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
