import { Head } from "@inertiajs/react";
import { useMemo, useState } from "react";
import { Footer } from "@/Layouts/Footer";
import { Header } from "@/Layouts/Topbar";
import { Input } from "@/Components/input";
import { church } from "@/data/site";
import heroImg from "@/assets/hero-worship.jpg";

const sectionLabelClass = "text-xs font-bold uppercase tracking-[0.24em] text-[#d90f14]";
const cardClass =
  "rounded-[24px] border border-zinc-200 bg-white px-6 py-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#12097f]/30 hover:shadow-xl";

export default function Announcement({ announcements = [] }) {
  const [query, setQuery] = useState("");
  const featuredAnnouncement = announcements.find((announcement) => announcement.is_featured) || announcements[0];

  const filteredAnnouncements = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return announcements;
    }

    return announcements.filter((announcement) => {
      return (
        announcement.title.toLowerCase().includes(normalizedQuery) ||
        announcement.content.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [query, announcements]);

  return (
    <>
      <Head title="Announcements">
        <meta
          name="description"
          content="Stay updated with the latest news and announcements from our church family."
        />
        <meta property="og:title" content={`Announcements - ${church.name}`} />
        <meta property="og:description" content="The latest updates from our church family." />
      </Head>

      <div className="min-h-screen bg-[#f7f7fb]">
        <Header />

        <main className="pb-20">
          <section className="relative isolate min-h-[calc(70vh-4rem)] overflow-hidden text-white">
            <img
              src={heroImg}
              alt="Church announcements"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#12097f]/60" />
            <div className="relative z-10 mx-auto flex min-h-[calc(70vh-4rem)] w-full max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
              <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#ff1111]">Announcements</span>
              <h1 className="mt-6 max-w-5xl font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
                The latest happenings at CJC.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
                What&apos;s coming up, what&apos;s new, and what you don&apos;t want to miss.
              </p>
            </div>
          </section>

          <section className="mx-auto mt-14 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[32px] bg-[#12097f] px-8 py-12 text-white shadow-2xl md:px-12">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#ff1111]">
                Featured
              </span>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-white sm:text-3xl md:text-4xl">
                {featuredAnnouncement?.title}
              </h2>
              <p className="mt-2 text-sm tracking-[0.08em] text-white/70">
                {featuredAnnouncement?.published_at}
              </p>
              <p className="mt-4 max-w-3xl text-white/85">{featuredAnnouncement?.content?.substring(0, 200)}...</p>
            </div>
          </section>

          <section className="mx-auto mt-12 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative max-w-md">
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search announcements..."
                className="h-12 rounded-full border-zinc-200 bg-white pl-11 shadow-sm focus:border-[#ff1111] focus:ring-[#ff1111]"
              />
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredAnnouncements.map((announcement) => (
                <article key={announcement.id} className={cardClass}>
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d90f14]">
                    {announcement.published_at}
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-zinc-950 sm:text-2xl">
                    {announcement.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-600">{announcement.content?.substring(0, 150)}...</p>
                </article>
              ))}
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

function SearchIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}
