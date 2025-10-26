import { Instagram, Music2, ExternalLink } from "lucide-react";

// ————————————————————————————————
// edit your links here — меняй только этот массив
const LINKS = [
  {
    label: "Instagram — @nickshirman",
    href: "https://instagram.com/nickshirman",
    icon: Instagram,
  },
  {
    label: "Mother Agency — @nikmodelmanagement",
    href: "https://instagram.com/nikmodelmanagement",
    icon: ExternalLink,
  },
  {
    label: "Mother Agency — Website",
    href: "https://nikmodelmanagement.com/",
    icon: ExternalLink,
  },
  {
    label: "Music Band — @bagsthebags",
    href: "https://instagram.com/bagsthebags",
    icon: Music2,
  },
];
// ————————————————————————————————

export default function Page() {
  return (
    <main className="min-h-screen bg-white text-neutral-900 antialiased">
      {/* header image (30% высоты) */}
      <div className="w-full overflow-hidden" style={{ height: "30vh" }}>
        <img
          src="/header.jpg"
          alt=""
          className="h-full w-full object-cover"
          loading="eager"
        />
      </div>

      {/* content container */}
      <div className="mx-auto max-w-xl px-6 py-16">
        {/* links */}
        <section className="space-y-3">
          {LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex items-center justify-between rounded-2xl border border-neutral-200 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <span className="flex items-center gap-3">
                <span className="rounded-full border border-neutral-200 p-2">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <span className="text-base font-medium">{label}</span>
              </span>
              <span className="opacity-0 transition group-hover:opacity-100">
                <ExternalLink className="h-4 w-4" aria-hidden />
              </span>
            </a>
          ))}
        </section>

        {/* footer */}
        <footer className="mt-16 text-center text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} nick shirman — all rights reserved</p>
        </footer>
      </div>
    </main>
  );
}
