import { Head, Link } from "@inertiajs/react";
import { Footer } from "@/Layouts/Footer";
import { Header } from "@/Layouts/Topbar";
import {
  announcements,
  church,
  sermons,
  verseOfTheDay as fallbackVerseOfTheDay,
  worshipSchedule,
} from "@/data/site";
import heroImg from "@/assets/hero-worship.jpg";

const quickLinks = [
  { icon: CalendarIcon, label: "This Sunday", description: "9 & 11 AM", href: "/events" },
  { icon: PlayIcon, label: "Watch Live", description: "Sundays online", href: "/livestream" },
  { icon: BookIcon, label: "Sermons", description: "Listen anytime", href: "/sermons" },
  { icon: HandHeartIcon, label: "Prayer", description: "We're praying", href: "/prayer" },
];

const sectionLabelClass = "text-xs font-bold uppercase tracking-[0.24em] text-[#d90f14]";
const surfaceCardClass =
  "rounded-[24px] border border-zinc-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#12097f]/30 hover:shadow-xl";
const primaryButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[#ff1111] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#d90f14]";
const secondaryButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[#12097f]/20 bg-white px-5 py-3 text-sm font-semibold text-[#12097f] shadow-sm transition hover:border-[#12097f]/35 hover:bg-[#12097f]/5";

export default function Home({ verseOfTheDay = fallbackVerseOfTheDay }) {
  const featuredSermon = sermons.find((sermon) => sermon.featured) || sermons[0];
  const featuredAnnouncement = announcements.find((announcement) => announcement.featured) || announcements[0];
  const currentVerseOfTheDay = verseOfTheDay ?? fallbackVerseOfTheDay;

  return (
    <>
      <Head title="Home — CJC Mission Church">
        <meta
          name="description"
          content="Worship with us this Sunday. Sermons, ministries, events, and a community rooted in Christ."
        />
        <meta property="og:title" content={`${church.name} - Home`} />
        <meta
          property="og:description"
          content="Rooted in Christ. Growing in Grace. Reaching the World."
        />
      </Head>

      <div className="min-h-screen bg-[#f7f7fb]">
        <Header />

        <main>
          <section className="relative isolate min-h-[calc(100vh-4rem)] overflow-hidden text-white">
            <img
              src={heroImg}
              alt="Congregation worshipping together inside the church sanctuary"
              className="absolute inset-0 h-full w-full object-cover"
            />
           <div className="absolute inset-0 bg-[#12097f]/50" />
            <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-7xl flex-col justify-center px-4 pb-32 pt-20 sm:px-6 lg:px-8">
              <h1 className="mt-8 max-w-6xl font-serif text-lg font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
                {church.tagline}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
                A community of believers gathered to know Jesus, grow together, and carry His hope
                to every corner of our city.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/events"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#ff1111] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#d90f14]"
                >
                  Join Worship
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>

                <Link
                  href="/sermons"
                  className="inline-flex items-center justify-center rounded-2xl border border-white/30 bg-white/10 px-6 py-4 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
                >
                  View Sermons
                </Link>

                <Link
                  href="/prayer"
                  className="inline-flex items-center justify-center px-1 py-4 text-sm font-semibold text-white transition hover:text-white/80"
                >
                  Send a Prayer Request
                </Link>
              </div>
            </div>
          </section>

          <section className="relative z-20 -mt-20">
            <div className="mx-auto grid w-full max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
              {quickLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-4 rounded-[24px] bg-white px-5 py-6 shadow-[0_18px_40px_rgba(15,23,42,0.12)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_24px_48px_rgba(15,23,42,0.16)]"
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-[18px] bg-[#12097f] text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-serif text-xl font-semibold leading-tight text-zinc-950 sm:text-2xl">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-sm text-zinc-600 sm:text-base">{item.description}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="mx-auto mt-24 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[32px] bg-[#12097f] px-8 py-14 text-center text-white shadow-2xl md:px-14 md:py-20">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#ff1111]">
                Verse of the Day
              </span>
              <blockquote className="mx-auto mt-5 max-w-4xl font-serif text-2xl leading-tight text-white sm:text-3xl md:text-4xl">
                "{currentVerseOfTheDay.text}"
              </blockquote>
              <cite className="mt-6 block text-sm not-italic tracking-[0.08em] text-white/75">
                {currentVerseOfTheDay.reference}
              </cite>
            </div>
          </section>

          <section className="mx-auto mt-24 grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <span className={sectionLabelClass}>Worship With Us</span>
              <h2 className="mt-4 font-serif text-3xl font-semibold text-zinc-950 sm:text-4xl md:text-5xl">
                Our weekly rhythm of grace
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
                Whether you&apos;re exploring faith for the first time or have walked with Jesus for
                years, there&apos;s a place for you at our table.
              </p>
              <Link href="/contact" className={`${primaryButtonClass} mt-8`}>
                Plan Your Visit
              </Link>
            </div>

            <div className="space-y-4">
              {worshipSchedule.map((schedule) => (
                <div
                  key={`${schedule.day}-${schedule.title}`}
                  className={`${surfaceCardClass} flex items-center justify-between px-6 py-5`}
                >
                  <div>
                    <div className={sectionLabelClass}>{schedule.day}</div>
                    <div className="mt-2 font-serif text-xl font-semibold text-zinc-950 sm:text-2xl">
                      {schedule.title}
                    </div>
                  </div>
                  <div className="text-right text-sm font-semibold uppercase tracking-[0.16em] text-zinc-600">
                    {schedule.time}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto mt-24 grid w-full max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
            <article className="overflow-hidden rounded-[24px] border border-zinc-200 bg-white shadow-sm lg:col-span-3">
              <div className="aspect-video bg-zinc-100">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${featuredSermon.youtubeId}`}
                  title={featuredSermon.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="px-7 py-8">
                <span className={sectionLabelClass}>Latest Sermon</span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-zinc-950 sm:text-3xl">
                  {featuredSermon.title}
                </h3>
                <p className="mt-3 text-sm tracking-[0.08em] text-zinc-500">
                  {featuredSermon.speaker} &middot; {featuredSermon.date}
                </p>
                <p className="mt-4 text-zinc-600">{featuredSermon.excerpt}</p>
                <Link href="/sermons" className={`${primaryButtonClass} mt-6`}>
                  All sermons
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </article>

            <aside className="space-y-4 lg:col-span-2">
              <div className="rounded-[32px] bg-[#12097f] px-7 py-8 text-white shadow-xl">
                <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#ff1111]">
                  Featured
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-white sm:text-3xl">
                  {featuredAnnouncement.title}
                </h3>
                <p className="mt-2 text-sm tracking-[0.08em] text-white/70">
                  {featuredAnnouncement.date}
                </p>
                <p className="mt-4 text-white/85">{featuredAnnouncement.excerpt}</p>
              </div>

              {announcements.slice(1, 3).map((announcement) => (
                <div key={announcement.id} className={`${surfaceCardClass} px-6 py-6`}>
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d90f14]">
                    {announcement.date}
                  </div>
                  <div className="mt-2 font-serif text-xl font-semibold text-zinc-950 sm:text-2xl">
                    {announcement.title}
                  </div>
                  <p className="mt-3 text-sm leading-7 text-zinc-600">{announcement.excerpt}</p>
                </div>
              ))}

              <Link href="/announcements" className={`${secondaryButtonClass} w-full`}>
                All announcements
              </Link>
            </aside>
          </section>

          <section className="mx-auto mt-24 w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
            <div className="rounded-[24px] border border-zinc-200 bg-white px-8 py-14 text-center shadow-sm md:px-16">
              <h2 className="mx-auto max-w-3xl font-serif text-3xl font-semibold text-zinc-950 sm:text-4xl md:text-5xl">
                Carrying a burden? We&apos;d love to pray with you.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
                Share a request, anonymously if you&apos;d like. Our prayer team will lift you up this
                week.
              </p>
              <Link href="/prayer" className={`${primaryButtonClass} mt-8`}>
                Send a Prayer Request
              </Link>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

function IconBase({ children, className = "h-5 w-5" }) {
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
      {children}
    </svg>
  );
}

function ArrowRightIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </IconBase>
  );
}

function CalendarIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18" />
    </IconBase>
  );
}

function PlayIcon({ className }) {
  return (
    <IconBase className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m10 8 6 4-6 4z" />
    </IconBase>
  );
}

function BookIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
    </IconBase>
  );
}

function HandHeartIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M4 13c1.5-2 3.5-3 6-3 1.8 0 3 .6 4.1 1.6" />
      <path d="M2 17c1.8-1.8 3.8-2.7 6-2.7h2.4c.7 0 1.3.6 1.3 1.3S11.1 17 10.4 17H8.7" />
      <path d="m13 10 1.2-1.2a2.5 2.5 0 0 1 3.5 0 2.4 2.4 0 0 1 0 3.5L13 17l-4.7-4.7a2.4 2.4 0 0 1 0-3.5 2.5 2.5 0 0 1 3.5 0L13 10Z" />
      <path d="M13 17h3c1.2 0 2.1-.3 3-1l2-1.6" />
    </IconBase>
  );
}

function SparklesIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="m12 3 1.2 3.3L16.5 7.5l-3.3 1.2L12 12l-1.2-3.3L7.5 7.5l3.3-1.2Z" />
      <path d="m18 13 .7 1.8 1.8.7-1.8.7L18 18l-.7-1.8-1.8-.7 1.8-.7Z" />
      <path d="m5 14 .9 2.4 2.4.9-2.4.9L5 21l-.9-2.4-2.4-.9 2.4-.9Z" />
    </IconBase>
  );
}
