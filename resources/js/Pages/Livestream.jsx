import { Head, Link } from "@inertiajs/react";
import {
    Calendar,
    Heart,
    Play,
    Quote,
    Share2,
    Video,
    ArrowRight,
} from "lucide-react";

import { Header } from "@/Layouts/Topbar";
import { Footer } from "@/Layouts/Footer";
import { church } from "@/data/site";
import heroImg from "@/assets/hero-worship.jpg";

const schedules = [
    {
        day: "Sun",
        date: "10",
        title: "Morning Worship",
        time: "9:00 AM",
        location: "Sanctuary & Online",
        active: true,
    },
    {
        day: "Wed",
        date: "13",
        title: "Midweek Bible Study",
        time: "7:00 PM",
        location: "Zoom & Online",
    },
    {
        day: "Fri",
        date: "15",
        title: "Youth Ministry Gathering",
        time: "6:30 PM",
        location: "Fellowship Hall",
    },
];

const recentMessages = [
    {
        id: 1,
        title: "Walking by Faith in Modern Times",
        date: "Oct 3, 2024",
        speaker: "Pastor James Davis",
        duration: "1:15:32",
        category: "Sunday Service",
        image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: 2,
        title: "Night of Worship & Prayer",
        date: "Sep 28, 2024",
        speaker: "CJCM Worship Team",
        duration: "58:20",
        category: "Special Event",
        image: "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: 3,
        title: "The Completeness of Grace",
        date: "Sep 26, 2024",
        speaker: "Pastor James Davis",
        duration: "1:05:14",
        category: "Sunday Service",
        image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=1200&q=80",
    },
];

export default function Livestream() {
    return (
        <>
            <Head title="Livestream — CJC Mission Church">
                <meta
                    name="description"
                    content="Join Complete in Jesus Christ Mission Church online through our livestream worship services and recent messages."
                />
            </Head>

            <div className="min-h-screen bg-[#f7f7fb]">
                <Header />

                <main>
                    {/* HERO */}
                    <section className="relative isolate min-h-[calc(70vh-4rem)] overflow-hidden text-white">
                        <img
                            src={heroImg}
                            alt="Church livestream worship background"
                            className="absolute inset-0 h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-[#12097f]/70" />

                        <div className="relative z-10 mx-auto flex min-h-[calc(70vh-4rem)] w-full max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
                            <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#ff1111]">
                                Livestream
                            </span>

                            <h1 className="mt-6 max-w-5xl font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
                                Worship with us online, wherever you are.
                            </h1>

                            <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
                                Join our live worship service, listen to God’s
                                Word, and stay connected with the church family.
                            </p>
                        </div>
                    </section>

                    {/* LIVE SECTION */}
                    <section className="mx-auto mt-20 grid w-full max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                        {/* MAIN VIDEO */}
                        <div className="lg:col-span-8">
                            <div className="group relative aspect-video overflow-hidden rounded-[28px] bg-zinc-900 shadow-2xl">
                                <img
                                    src={heroImg}
                                    alt="Livestream placeholder"
                                    className="h-full w-full object-cover"
                                />

                                <div className="absolute inset-0 bg-[#12097f]/35" />

                                <div className="absolute inset-0 grid place-items-center opacity-100 transition group-hover:bg-black/10">
                                    <button className="grid h-20 w-20 place-items-center rounded-full bg-white/20 text-white backdrop-blur-md transition hover:scale-105 hover:bg-white/30">
                                        <Play className="ml-1 h-9 w-9 fill-white" />
                                    </button>
                                </div>

                                <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-red-300/40 bg-red-700/90 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-md">
                                    <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                                    Live
                                </div>
                            </div>

                            <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                                <div>
                                    <h2 className="font-serif text-3xl font-semibold text-zinc-950">
                                        Sunday Worship Service
                                    </h2>

                                    <p className="mt-3 max-w-2xl leading-7 text-zinc-600">
                                        Join us for a time of worship, prayer,
                                        and an inspiring message from our church
                                        pastor.
                                    </p>
                                </div>

                                <div className="flex gap-3">
                                    <button className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#12097f] shadow-sm transition hover:bg-zinc-100">
                                        <Share2 className="h-4 w-4" />
                                        Share
                                    </button>

                                    <button className="inline-flex items-center gap-2 rounded-xl bg-[#ff1111] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#d90f14]">
                                        <Heart className="h-4 w-4" />
                                        Pray
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* SIDEBAR */}
                        <aside className="space-y-6 lg:col-span-4">
                            <div className="rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm">
                                <h3 className="flex items-center gap-2 font-serif text-2xl font-semibold text-[#12097f]">
                                    <Calendar className="h-5 w-5" />
                                    Upcoming Schedule
                                </h3>

                                <div className="mt-6 space-y-5">
                                    {schedules.map((item) => (
                                        <div
                                            key={`${item.day}-${item.title}`}
                                            className="flex items-start gap-4"
                                        >
                                            <div
                                                className={`flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl ${
                                                    item.active
                                                        ? "bg-[#12097f] text-white"
                                                        : "bg-zinc-100 text-zinc-600"
                                                }`}
                                            >
                                                <span className="text-[10px] font-bold uppercase">
                                                    {item.day}
                                                </span>
                                                <span className="text-lg font-bold leading-none">
                                                    {item.date}
                                                </span>
                                            </div>

                                            <div>
                                                <h4 className="font-semibold text-zinc-950">
                                                    {item.title}
                                                </h4>
                                                <p className="mt-1 text-sm text-zinc-500">
                                                    {item.time} •{" "}
                                                    {item.location}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="relative min-h-[240px] overflow-hidden rounded-[28px] shadow-xl">
                                <img
                                    src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
                                    alt="Spiritual quote background"
                                    className="absolute inset-0 h-full w-full object-cover"
                                />

                                <div className="absolute inset-0 bg-[#12097f]/80" />

                                <div className="relative z-10 flex min-h-[240px] flex-col items-center justify-center p-7 text-center text-white">
                                    <Quote className="mb-4 h-10 w-10 text-white/50" />

                                    <p className="font-serif text-xl italic leading-8">
                                        “And ye are complete in him, which is
                                        the head of all principality and power.”
                                    </p>

                                    <span className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-white/70">
                                        Colossians 2:10
                                    </span>
                                </div>
                            </div>
                        </aside>
                    </section>

                    {/* RECENT MESSAGES */}
                    <section className="mx-auto mt-24 w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
                        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#d90f14]">
                                    Archives
                                </span>

                                <h2 className="mt-4 font-serif text-3xl font-semibold text-zinc-950 sm:text-4xl md:text-5xl">
                                    Recent Messages
                                </h2>

                                <p className="mt-4 max-w-2xl leading-7 text-zinc-600">
                                    Catch up on previous sermons, worship
                                    services, and special church gatherings.
                                </p>
                            </div>

                            <Link
                                href="/sermons"
                                className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#12097f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0d0664]"
                            >
                                View All Archives
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>

                        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {recentMessages.map((message) => (
                                <article
                                    key={message.id}
                                    className="group overflow-hidden rounded-[24px] border border-zinc-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <div className="relative aspect-video overflow-hidden bg-zinc-100">
                                        <img
                                            src={message.image}
                                            alt={message.title}
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />

                                        <div className="absolute inset-0 bg-[#12097f]/0 transition group-hover:bg-[#12097f]/35" />

                                        <div className="absolute bottom-3 right-3 rounded-md bg-black/70 px-2 py-1 text-xs text-white">
                                            {message.duration}
                                        </div>

                                        <div className="absolute inset-0 grid place-items-center opacity-0 transition group-hover:opacity-100">
                                            <div className="grid h-14 w-14 place-items-center rounded-full bg-white/20 text-white backdrop-blur-md">
                                                <Video className="h-6 w-6" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <span className="inline-flex rounded-full bg-[#12097f]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#12097f]">
                                            {message.category}
                                        </span>

                                        <h3 className="mt-4 font-serif text-xl font-semibold leading-tight text-zinc-950 transition group-hover:text-[#12097f]">
                                            {message.title}
                                        </h3>

                                        <p className="mt-3 text-sm text-zinc-500">
                                            {message.date} • {message.speaker}
                                        </p>
                                    </div>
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