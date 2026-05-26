import { Head } from "@inertiajs/react";

import { Header } from "@/Layouts/Topbar";
import { Footer } from "@/Layouts/Footer";
import { devotionals, verseOfTheDay as fallbackVerseOfTheDay } from "@/data/site";
import heroImg from "@/assets/hero-worship.jpg";
import devoImg from "@/assets/devotional.jpg";

const sectionLabelClass =
    "text-xs font-bold uppercase tracking-[0.24em] text-[#d90f14]";

export default function DevotionalPage({
    verseOfTheDay = fallbackVerseOfTheDay,
}) {
    const currentVerseOfTheDay = verseOfTheDay ?? fallbackVerseOfTheDay;

    return (
        <>
            <Head title="Devotional - CJC Mission Church">
                <meta
                    name="description"
                    content="Daily verses, scripture highlights and devotional reflections to feed your spirit."
                />
                <meta
                    property="og:title"
                    content="Devotional - CJC Mission Church"
                />
                <meta
                    property="og:description"
                    content="Quiet moments in the Word."
                />
            </Head>

            <div className="min-h-screen bg-[#f7f7fb]">
                <Header />

                <main>
                    <section className="relative isolate min-h-[calc(70vh-4rem)] overflow-hidden text-white">
                        <img
                            src={heroImg}
                            alt="Church worship background"
                            className="absolute inset-0 h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-[#12097f]/65" />

                        <div className="relative z-10 mx-auto flex min-h-[calc(70vh-4rem)] w-full max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
                            <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#ff1111]">
                                Bible & Devotional
                            </span>

                            <h1 className="mt-6 max-w-5xl font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
                                Quiet moments, anchored in the Word.
                            </h1>

                            <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
                                Read, reflect, pray - let scripture set the
                                rhythm of your day.
                            </p>
                        </div>
                    </section>

                    <section className="mx-auto mt-20 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="relative overflow-hidden rounded-[32px] shadow-2xl">
                            <img
                                src={devoImg}
                                alt="Open Bible"
                                loading="lazy"
                                className="h-[420px] w-full object-cover"
                            />

                            <div className="absolute inset-0 bg-[#12097f]/60" />

                            <div className="absolute inset-0 flex items-center">
                                <div className="px-8 text-white sm:px-12 lg:px-16">
                                    <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#ff1111]">
                                        Verse of the Day
                                    </span>

                                    <blockquote className="mt-5 max-w-3xl font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
                                        "{currentVerseOfTheDay.text}"
                                    </blockquote>

                                    <cite className="mt-6 block text-sm not-italic tracking-[0.08em] text-white/80">
                                        - {currentVerseOfTheDay.reference}
                                    </cite>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="mx-auto mt-24 w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
                        <div>
                            <span className={sectionLabelClass}>
                                Weekly Reflections
                            </span>

                            <h2 className="mt-4 font-serif text-3xl font-semibold text-zinc-950 sm:text-4xl md:text-5xl">
                                This Week&apos;s Devotionals
                            </h2>

                            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
                                Short reflections to help you meditate on
                                scripture, strengthen your faith, and walk with
                                Christ each day.
                            </p>
                        </div>

                        <div className="mt-10 grid gap-6 md:grid-cols-3">
                            {devotionals.map((devotional) => (
                                <article
                                    key={devotional.id}
                                    className="rounded-[24px] border border-zinc-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div className="text-xs font-bold uppercase tracking-[0.05em] text-[#12097f]">
                                        {devotional.verse}
                                    </div>

                                    <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight text-zinc-950">
                                        {devotional.title}
                                    </h3>

                                    <p className="mt-4 leading-relaxed text-zinc-500">
                                        {devotional.excerpt}
                                    </p>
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
