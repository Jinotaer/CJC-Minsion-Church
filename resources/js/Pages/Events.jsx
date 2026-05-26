import { Head, Link } from "@inertiajs/react";
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";

import { Header } from "@/Layouts/Topbar";
import { Footer } from "@/Layouts/Footer";
import { Button } from "@/components/button";
import { events } from "@/data/site";
import heroImg from "@/assets/hero-worship.jpg";

const statusStyles = {
    upcoming: "border-white/20 bg-white/10 text-white",
    ongoing: "border-green-200 bg-green-50 text-green-700",
    finished: "border-zinc-200 bg-zinc-100 text-zinc-600",
    cancelled: "border-red-200 bg-red-50 text-red-700",
};

const sectionLabelClass =
    "text-xs font-bold uppercase tracking-[0.24em] text-[#d90f14]";

const surfaceCardClass =
    "rounded-[24px] border border-zinc-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#12097f]/30 hover:shadow-xl";

export default function EventsPage() {
    const upcoming = events.filter((event) => event.status === "upcoming");
    const past = events.filter((event) => event.status !== "upcoming");

    return (
        <>
            <Head title="Events — CJC Mission Church">
                <meta
                    name="description"
                    content="Upcoming services, retreats, outreaches and community events."
                />
                <meta property="og:title" content="Events — CJC Mission Church" />
                <meta
                    property="og:description"
                    content="Mark your calendar — we'd love to see you."
                />
            </Head>

            <div className="min-h-screen bg-[#f7f7fb]">
                <Header />

                <main>
                    {/* HERO SECTION SIMILAR TO HOME */}
                    <section className="relative isolate min-h-[calc(70vh-4rem)] overflow-hidden text-white">
                        <img
                            src={heroImg}
                            alt="Church worship and community gathering"
                            className="absolute inset-0 h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-[#12097f]/60" />

                        <div className="relative z-10 mx-auto flex min-h-[calc(70vh-4rem)] w-full max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
                            <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#ff1111]">
                                Events
                            </span>

                            <h1 className="mt-6 max-w-5xl font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
                                Gather, celebrate, and grow together.
                            </h1>

                            <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
                                From Sunday services to outreaches and retreats,
                                here&apos;s what&apos;s happening at CJC.
                            </p>
                        </div>
                    </section>

                    {/* UPCOMING EVENTS */}
                    <section className="mx-auto mt-20 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                            <div>
                                <span className={sectionLabelClass}>Upcoming</span>

                                <h2 className="mt-4 font-serif text-3xl font-semibold text-zinc-950 sm:text-4xl md:text-5xl">
                                    Upcoming Events
                                </h2>

                                <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
                                    Join our upcoming church gatherings, worship
                                    services, outreach programs, and community
                                    activities.
                                </p>
                            </div>

                            <Link
                                href="/events"
                                className="inline-flex w-fit items-center justify-center rounded-xl bg-[#12097f] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#0d0664]"
                            >
                                View Calendar
                            </Link>
                        </div>

                        <div className="mt-10 grid gap-7 lg:grid-cols-2">
                            {upcoming.map((event) => (
                                <article
                                    key={event.id}
                                    className="group overflow-hidden rounded-[24px] border border-zinc-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
                                >
                                    <div className="relative overflow-hidden bg-[#254ea7] px-7 py-8 text-white">
                                        <div className="relative z-10 flex items-start justify-between gap-4">
                                            <div>
                                                <div className="inline-flex text-xs font-semibold uppercase tracking-widest text-[#eab308]">
                                                    {event.date}
                                                </div>

                                                <h3 className="mt-2 font-serif text-3xl font-semibold leading-tight text-white md:text-3xl">
                                                    {event.title}
                                                </h3>
                                            </div>

                                            <span
                                                className={`shrink-0 rounded-[12px] border px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider ${
                                                    statusStyles[event.status] ||
                                                    statusStyles.upcoming
                                                }`}
                                            >
                                                {event.status}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="p-7">
                                        <p className="leading-7 text-zinc-600">
                                            {event.description}
                                        </p>

                                        <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                                            <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-600">
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="h-5 w-5 text-[#12097f]" />
                                                    <span>{event.date}</span>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    <Clock className="h-5 w-5 text-[#12097f]" />
                                                    <span>{event.time}</span>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    <MapPin className="h-5 w-5 text-[#12097f]" />
                                                    <span>{event.location}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            ))}

                            {upcoming.length === 0 && (
                                <div className="col-span-full rounded-[24px] border border-dashed border-zinc-300 bg-white p-10 text-center">
                                    <p className="font-serif text-xl font-semibold text-zinc-950">
                                        No upcoming events yet.
                                    </p>
                                    <p className="mt-2 text-zinc-600">
                                        Please check again soon for new church
                                        activities.
                                    </p>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* PAST EVENTS */}
                    <section className="mx-auto mt-24 w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
                        <div>
                            <span className={sectionLabelClass}>Archive</span>

                            <h2 className="mt-4 font-serif text-3xl font-semibold text-zinc-950 sm:text-4xl md:text-5xl">
                                Past Events
                            </h2>

                            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
                                A record of previous gatherings, completed
                                activities, and church community moments.
                            </p>
                        </div>

                        <div className="mt-8 overflow-hidden rounded-[24px] border border-zinc-200 bg-white shadow-sm">
                            {past.map((event) => (
                                <div
                                    key={event.id}
                                    className="flex flex-col gap-4 border-b border-zinc-100 p-6 transition hover:bg-zinc-50 sm:flex-row sm:items-center sm:justify-between last:border-b-0"
                                >
                                    <div>
                                        <h3 className="font-serif text-xl font-semibold text-zinc-950">
                                            {event.title}
                                        </h3>

                                        <div className="mt-2 flex flex-wrap gap-4 text-sm text-zinc-500">
                                            <span className="flex items-center gap-1.5">
                                                <Calendar className="h-4 w-4" />
                                                {event.date}
                                            </span>

                                            <span className="flex items-center gap-1.5">
                                                <MapPin className="h-4 w-4" />
                                                {event.location}
                                            </span>
                                        </div>
                                    </div>

                                    <span
                                        className={`w-fit rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                                            statusStyles[event.status] ||
                                            statusStyles.finished
                                        }`}
                                    >
                                        {event.status}
                                    </span>
                                </div>
                            ))}

                            {past.length === 0 && (
                                <div className="p-10 text-center text-zinc-500">
                                    No past events available.
                                </div>
                            )}
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    );
}