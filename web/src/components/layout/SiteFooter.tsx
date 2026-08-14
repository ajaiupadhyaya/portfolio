export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="tracking-[0.18em] uppercase">
          © {new Date().getFullYear()} YZYGAP — Portfolio Concept
        </p>
        <div className="flex flex-wrap gap-4">
          <button type="button" className="underline-offset-4 hover:underline">
            Privacy
          </button>
          <button type="button" className="underline-offset-4 hover:underline">
            Terms
          </button>
          <button type="button" className="underline-offset-4 hover:underline">
            Contact
          </button>
        </div>
      </div>
    </footer>
  );
}

