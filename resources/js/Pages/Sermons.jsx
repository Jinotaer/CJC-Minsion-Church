import { Head } from "@inertiajs/react";
import { useMemo, useState } from "react";
import { Search, PlayCircle, BookOpen } from "lucide-react";

import { Header } from "@/Layouts/Topbar";
import { Footer } from "@/Layouts/Footer";
import { Input } from "@/components/input";
import { Button } from "@/components/button";
import { sermons } from "@/data/site";
import heroImg from "@/assets/hero-worship.jpg";

export function PageHero({ eyebrow, title, description }) {
    return (
        <section className="relative isolate min-h-[calc(70vh-4rem)] overflow-hidden text-white">
            <img
                src={heroImg}
                alt="Church worship background"
                className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-[#12097f]/60" />

            <div className="relative z-10 mx-auto flex min-h-[calc(70vh-4rem)] w-full max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
                <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#ff1111]">
                    {eyebrow}
                </span>

                <h1 className="mt-6 max-w-5xl font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
                    {title}
                </h1>

                {description && (
                    <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
                        {description}
                    </p>
                )}
            </div>
        </section>
    );
}

export default function SermonsPage() {
    const [q, setQ] = useState("");
    const [cat, setCat] = useState("All");

    const categories = [
        "All",
        ...Array.from(new Set(sermons.map((sermon) => sermon.category))),
    ];

    const filteredSermons = useMemo(() => {
        return sermons.filter((sermon) => {
            const matchesCategory =
                cat === "All" || sermon.category === cat;

            const searchValue = q.toLowerCase();

            const matchesSearch =
                sermon.title.toLowerCase().includes(searchValue) ||
                sermon.speaker.toLowerCase().includes(searchValue);

            return matchesCategory && matchesSearch;
        });
    }, [q, cat]);

    const featured = sermons.find((sermon) => sermon.featured) || sermons[0];

    return (
        <>
            <Head title="Sermons — CJC Mission Church">
                <meta
                    name="description"
                    content="Watch and listen to sermons that teach the Word of God with clarity and grace."
                />
                <meta
                    property="og:title"
                    content="Sermons — CJC Mission Church"
                />
                <meta
                    property="og:description"
                    content="Featured messages, archives, and Bible study materials."
                />
            </Head>

            <div className="min-h-screen bg-[#f7f7fb]">
                <Header />

                <main className="pb-20">
                    <PageHero
                        eyebrow="Sermons"
                        title="Messages to feed your soul."
                        description="Catch up on past services, dive into a teaching series, or share a message with a friend."
                    />

                    <section className="mx-auto mt-20 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="overflow-hidden rounded-[28px] border border-zinc-200 bg-white shadow-xl">
                            <div className="grid lg:grid-cols-5">
                                <div className="aspect-video bg-zinc-100 lg:col-span-3">
                                    <iframe
                                        className="h-full w-full"
                                        src={`https://www.youtube.com/embed/${featured.youtubeId}`}
                                        title={featured.title}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                </div>

                                <div className="flex flex-col justify-center p-8 lg:col-span-2">
                                    <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#d90f14]">
                                        Featured Sermon
                                    </span>

                                    <h2 className="mt-3 font-serif text-3xl font-semibold text-zinc-950">
                                        {featured.title}
                                    </h2>

                                    <p className="mt-2 text-sm tracking-[0.08em] text-zinc-500">
                                        {featured.speaker} &middot;{" "}
                                        {featured.date}
                                    </p>

                                    <p className="mt-4 leading-7 text-zinc-600">
                                        {featured.excerpt}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div className="relative w-full md:max-w-sm">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

                                <Input
                                    className="h-11 rounded-xl border-zinc-200 bg-white pl-10"
                                    placeholder="Search sermons or speakers..."
                                    value={q}
                                    onChange={(e) => setQ(e.target.value)}
                                />
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {categories.map((category) => (
                                    <button
                                        key={category}
                                        onClick={() => setCat(category)}
                                        className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                                            cat === category
                                                ? "border-[#12097f] bg-[#12097f] text-white"
                                                : "border-zinc-200 bg-white text-zinc-600 hover:border-[#12097f] hover:text-[#12097f]"
                                        }`}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {filteredSermons.map((sermon) => (
                                <article
                                    key={sermon.id}
                                    className="overflow-hidden rounded-[24px] border border-zinc-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <div className="relative aspect-video bg-zinc-100">
                                        <img
                                            src={`https://img.youtube.com/vi/${sermon.youtubeId}/hqdefault.jpg`}
                                            alt={sermon.title}
                                            loading="lazy"
                                            className="absolute inset-0 h-full w-full object-cover"
                                        />

                                        <div className="absolute inset-0 grid place-items-center bg-[#12097f]/60 opacity-0 transition hover:opacity-100">
                                            <PlayCircle className="h-14 w-14 text-white" />
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#d90f14]">
                                            {sermon.category}
                                        </span>

                                        <h3 className="mt-2 font-serif text-xl font-semibold text-zinc-950">
                                            {sermon.title}
                                        </h3>

                                        <p className="mt-2 text-xs tracking-[0.08em] text-zinc-500">
                                            {sermon.speaker} &middot;{" "}
                                            {sermon.date}
                                        </p>

                                        <p className="mt-3 line-clamp-2 text-sm leading-7 text-zinc-600">
                                            {sermon.excerpt}
                                        </p>
                                    </div>
                                </article>
                            ))}

                            {filteredSermons.length === 0 && (
                                <p className="col-span-full py-12 text-center text-zinc-500">
                                    No sermons match your search.
                                </p>
                            )}
                        </div>
                    </section>

                    <section className="mx-auto mt-20 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col justify-between gap-6 rounded-[28px] border border-zinc-200 bg-white p-8 shadow-sm md:flex-row md:items-center md:p-12">
                            <div className="flex items-start gap-4">
                                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#12097f] text-white">
                                    <BookOpen className="h-5 w-5" />
                                </span>

                                <div>
                                    <h3 className="font-serif text-2xl font-semibold text-zinc-950">
                                        Bible Study Materials
                                    </h3>

                                    <p className="mt-2 max-w-xl leading-7 text-zinc-600">
                                        Sermon notes, study guides, and weekly
                                        devotionals to help you go deeper
                                        through the week.
                                    </p>
                                </div>
                            </div>

                            <Button className="rounded-xl bg-[#ff1111] px-6 py-3 text-white hover:bg-[#d90f14]">
                                Download Resources
                            </Button>
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    );
}