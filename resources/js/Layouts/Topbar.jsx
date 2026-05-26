import ApplicationLogo from "@/Components/ApplicationLogo";
import { Link, usePage } from "@inertiajs/react";
import { useState } from "react";
import { church } from "@/data/site";

const nav = [
  { href: "/", label: "Home" },
  { href: "/sermons", label: "Sermons" },
  { href: "/events", label: "Events" },
  { href: "/ministries", label: "Ministries" },
  { href: "/gallery", label: "Gallery" },
  { href: "/livestream", label: "Live" },
  { href: "/announcements", label: "News" },
  { href: "/devotional", label: "Devotional" },
  { href: "/about", label: "About Us" },
];

function MenuIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  );
}

function navLinkClass(active) {
  if (active) {
    return "px-1 py-2 text-sm font-semibold text-[#12097f]";
  }

  return "px-1 py-2 text-sm font-medium text-zinc-600 transition hover:text-[#d90f14]";
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePage().url.split("?")[0];

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3.5">
          <ApplicationLogo className="h-11 w-11 shrink-0 rounded-full object-contain" />
          <span className="flex flex-col leading-tight">
            <span className="max-w-[12rem] truncate text-lg font-semibold text-zinc-950 sm:max-w-none sm:text-xl">
              {church.short}
            </span>
            <span className="text-[11px] uppercase tracking-[0.22em] text-zinc-500">
              {church.subtitle}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={navLinkClass(pathname === item.href)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/prayer"
            className="inline-flex items-center rounded-full bg-[#12097f] px-5 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-[#120977]"
          >
            Prayer Request
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-950 transition hover:bg-zinc-50 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <div className="border-t border-zinc-200 bg-white lg:hidden">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6 lg:px-8">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-4 py-3 text-sm transition ${
                  pathname === item.href
                    ? "bg-[#12097f] font-semibold text-white"
                    : "font-medium text-zinc-600 hover:bg-zinc-100"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/prayer"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center rounded-full bg-[#12097f] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#d90f14]"
            >
              Prayer Request
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
