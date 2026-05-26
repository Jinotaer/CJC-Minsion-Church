import { Head, Link } from "@inertiajs/react";
import { useState } from "react";
import { ArrowRight, ChevronDown, Sparkles, Maximize2 } from "lucide-react";

import { Header } from "@/Layouts/Topbar";
import { Footer } from "@/Layouts/Footer";
import heroImg from "@/assets/hero-worship.jpg";

const filters = [
    "All Photos",
    "Worship Services",
    "Community Events",
    "Youth Ministry",
    "Global Missions",
];

const galleryItems = [
    {
        id: 1,
        title: "Youth Outreach 2023",
        category: "Youth Ministry",
        image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: 2,
        title: "Wednesday Prayer Circles",
        category: "Worship Services",
        image: "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: 3,
        title: "Missions in Southeast Asia",
        category: "Global Missions",
        image: "https://images.unsplash.com/photo-1469571486292-b53601012a0e?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: 4,
        title: "Sunday Celebration Choir",
        category: "Worship Services",
        image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: 5,
        title: "Kid's Kingdom Choir",
        category: "Community Events",
        image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: 6,
        title: "Ministry Resource Center",
        category: "Community Events",
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    },
];

export default function Gallery() {
    const [activeFilter, setActiveFilter] = useState("All Photos");

    const filteredItems =
        activeFilter === "All Photos"
            ? galleryItems
            : galleryItems.filter((item) => item.category === activeFilter);

    return (
        <>
            <Head title="Gallery — CJC Mission Church">
                <meta
                    name="description"
                    content="Explore church photos, worship services, ministries, missions, and community moments."
                />
            </Head>

            <div className="min-h-screen bg-[#f7f7fb]">
                <Header />

                <main>
                    {/* HERO SECTION SIMILAR TO HOME */}
                    <section className="relative isolate min-h-[calc(70vh-4rem)] overflow-hidden text-white">
                        <img
                            src={heroImg}
                            alt="Church gallery background"
                            className="absolute inset-0 h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-[#12097f]/65" />

                        <div className="relative z-10 mx-auto flex min-h-[calc(70vh-4rem)] w-full max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
                            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold uppercase tracking-[0.2em] text-[#ff1111] backdrop-blur">
                                <Sparkles className="h-4 w-4" />
                                Gallery of Faith
                            </span>

                            <h1 className="mt-6 max-w-5xl font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
                                Our Journey in Faith
                            </h1>

                            <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
                                Capturing moments of God&apos;s grace, spiritual
                                transformation, and the vibrant life of our
                                community as we walk together in Christ.
                            </p>
                        </div>
                    </section>

                    {/* FILTER BAR */}
                    <section className="sticky top-20 z-30 mx-auto -mt-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="overflow-x-auto rounded-[24px] border border-white/60 bg-white/80 p-2 shadow-xl backdrop-blur">
                            <div className="flex min-w-max items-center justify-center gap-2">
                                {filters.map((filter) => (
                                    <button
                                        key={filter}
                                        onClick={() => setActiveFilter(filter)}
                                        className={`rounded-2xl px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] transition ${
                                            activeFilter === filter
                                                ? "bg-[#12097f] text-white shadow-md"
                                                : "text-zinc-600 hover:bg-zinc-100 hover:text-[#12097f]"
                                        }`}
                                    >
                                        {filter}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* GALLERY CONTENT */}
                    <section className="mx-auto mt-20 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                        {/* FEATURED */}
                        <div className="group relative mb-16 cursor-pointer overflow-hidden rounded-[32px] shadow-2xl">
                            <div className="aspect-[21/9] w-full overflow-hidden bg-zinc-200">
                                <img
                                    src="https://images.unsplash.com/photo-1496307653780-42ee777d4833?auto=format&fit=crop&w=1600&q=80"
                                    alt="Annual Spiritual Awakening Night"
                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                />
                            </div>

                            <div className="absolute inset-0 bg-gradient-to-t from-[#12097f]/90 via-[#12097f]/20 to-transparent" />

                            <div className="absolute inset-0 flex flex-col justify-end p-8 opacity-100 md:p-10">
                                <span className="mb-3 inline-flex w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur">
                                    Featured Highlight
                                </span>

                                <h2 className="max-w-3xl font-serif text-3xl font-semibold text-white md:text-5xl">
                                    Annual Spiritual Awakening Night
                                </h2>

                                <p className="mt-3 max-w-xl leading-7 text-white/85">
                                    A night of profound worship and communal
                                    prayer that marked the beginning of our
                                    missions journey.
                                </p>
                            </div>

                            <button className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full border border-white/30 bg-white/20 text-white backdrop-blur transition hover:bg-white/30">
                                <Maximize2 className="h-5 w-5" />
                            </button>
                        </div>

                        {/* MASONRY GRID */}
                        <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
                            {filteredItems.map((item) => (
                                <article
                                    key={item.id}
                                    className="group mb-6 break-inside-avoid overflow-hidden rounded-[24px] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <div className="relative overflow-hidden">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            loading="lazy"
                                            className="w-full object-cover transition duration-500 group-hover:scale-110"
                                        />

                                        <div className="absolute inset-0 flex items-end bg-black/0 p-6 opacity-0 transition duration-300 group-hover:bg-black/45 group-hover:opacity-100">
                                            <div>
                                                <span className="inline-flex rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
                                                    {item.category}
                                                </span>

                                                <p className="mt-3 font-serif text-xl font-semibold text-white">
                                                    {item.title}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>

                        {filteredItems.length === 0 && (
                            <div className="rounded-[24px] border border-dashed border-zinc-300 bg-white p-10 text-center text-zinc-500">
                                No photos found for this category.
                            </div>
                        )}

                        <div className="mt-14 flex justify-center">
                            <button className="inline-flex items-center gap-2 rounded-full border-2 border-[#12097f] px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#12097f] transition hover:bg-[#12097f] hover:text-white">
                                Discover More Memories
                                <ChevronDown className="h-4 w-4" />
                            </button>
                        </div>
                    </section>

                    {/* CTA */}
                    <section className="relative mt-24 overflow-hidden bg-[#12097f] px-4 py-20 text-white sm:px-6 lg:px-8">
                        <div className="absolute right-0 top-0 h-96 w-96 translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-[80px]" />
                        <div className="absolute bottom-0 left-0 h-64 w-64 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#ff1111]/10 blur-[60px]" />

                        <div className="relative z-10 mx-auto max-w-7xl text-center">
                            <h2 className="mx-auto max-w-4xl font-serif text-4xl font-semibold leading-tight text-white md:text-5xl">
                                Experience the Grace in Person
                            </h2>

                            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/80">
                                Our doors are always open for those seeking
                                truth, community, and the transformative power
                                of Jesus Christ. Join us this Sunday and find
                                your place in our family.
                            </p>

                            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                                <Link
                                    href="/contact"
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#12097f] shadow-xl transition hover:bg-zinc-100 sm:w-auto"
                                >
                                    Visit Us This Sunday
                                    <ArrowRight className="h-4 w-4" />
                                </Link>

                                <Link
                                    href="/contact"
                                    className="inline-flex w-full items-center justify-center rounded-full border border-white/30 px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white/10 sm:w-auto"
                                >
                                    Contact Our Office
                                </Link>
                            </div>
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    );
}