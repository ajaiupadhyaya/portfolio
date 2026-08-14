import Link from "next/link";

const primaryNav = [
  { href: "/", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/stories", label: "Stories" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link href="/" className="text-xs font-medium tracking-[0.25em] uppercase">
          YZYGAP
        </Link>

        <nav className="hidden gap-10 text-sm font-medium md:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative inline-flex items-center text-muted transition-colors hover:text-foreground"
            >
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-xs font-medium">
          <button
            type="button"
            className="hidden rounded-full border border-border-subtle px-4 py-1.5 uppercase tracking-[0.16em] md:inline-flex"
          >
            Sign In
          </button>
          <button
            type="button"
            aria-label="Open cart"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle text-xs"
          >
            <span className="tracking-[0.18em]">Bag</span>
          </button>
        </div>
      </div>
    </header>
  );
}

