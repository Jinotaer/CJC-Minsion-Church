import { Head } from "@inertiajs/react";
import { useState } from "react";
import { HandHeart, CheckCircle2 } from "lucide-react";

import { Header } from "@/Layouts/Topbar";
import { Footer } from "@/Layouts/Footer";
import { Input } from "@/Components/input";
import { Textarea } from "@/Components/textarea";
import { Button } from "@/Components/button";
import { Checkbox } from "@/Components/checkbox.tsx";
import { Label } from "@/Components/label";
import heroImg from "@/assets/hero-worship.jpg";

const sectionLabelClass =
    "text-xs font-bold uppercase tracking-[0.24em] text-[#d90f14]";

export default function PrayerPage() {
    const [submitted, setSubmitted] = useState(false);
    const [anonymous, setAnonymous] = useState(false);

    return (
        <>
            <Head title="Prayer Request — CJC Mission Church">
                <meta
                    name="description"
                    content="Send us a prayer request. Our team will lift you up this week — anonymously if you'd like."
                />
                <meta
                    property="og:title"
                    content="Prayer Request — CJC Mission Church"
                />
                <meta
                    property="og:description"
                    content="We'd be honored to pray with you."
                />
            </Head>

            <div className="min-h-screen bg-[#f7f7fb]">
                <Header />

                <main>
                    {/* HERO SECTION SIMILAR TO HOME */}
                    <section className="relative isolate min-h-[calc(70vh-4rem)] overflow-hidden text-white">
                        <img
                            src={heroImg}
                            alt="Church prayer and worship background"
                            className="absolute inset-0 h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-[#12097f]/70" />

                        <div className="relative z-10 mx-auto flex min-h-[calc(70vh-4rem)] w-full max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
                            <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#ff1111]">
                                Prayer Request
                            </span>

                            <h1 className="mt-6 max-w-5xl font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
                                Whatever you&apos;re carrying, you don&apos;t
                                have to carry it alone.
                            </h1>

                            <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
                                Share your request below. We treat every
                                submission with care, prayer, and
                                confidentiality.
                            </p>
                        </div>
                    </section>

                    {/* PRAYER FORM SECTION */}
                    <section className="mx-auto mt-20 grid w-full max-w-7xl gap-10 px-4 pb-24 sm:px-6 lg:grid-cols-5 lg:px-8">
                        <div className="lg:col-span-2">
                            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#12097f] text-white shadow-lg">
                                <HandHeart className="h-6 w-6" />
                            </span>

                            <span className={`${sectionLabelClass} mt-8 block`}>
                                We Care
                            </span>

                            <h2 className="mt-4 font-serif text-3xl font-semibold text-zinc-950 sm:text-4xl">
                                We&apos;re praying for you.
                            </h2>

                            <p className="mt-5 text-lg leading-8 text-zinc-600">
                                “Cast all your anxiety on Him because He cares
                                for you.”
                                <span className="font-semibold text-[#12097f]">
                                    {" "}
                                    — 1 Peter 5:7
                                </span>
                            </p>

                            <p className="mt-5 leading-7 text-zinc-600">
                                Our prayer team reviews every request in
                                confidence. You may submit your request with
                                your name or anonymously. Either way, we will
                                pray with care and compassion.
                            </p>

                            <div className="mt-8 rounded-[24px] border border-zinc-200 bg-white p-6 shadow-sm">
                                <h3 className="font-serif text-xl font-semibold text-zinc-950">
                                    Prayer Request Guidelines
                                </h3>

                                <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-600">
                                    <li>• You may submit without logging in.</li>
                                    <li>• Your name and email are optional.</li>
                                    <li>• Anonymous requests are accepted.</li>
                                    <li>
                                        • All submissions are handled with care.
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="lg:col-span-3">
                            {submitted ? (
                                <div className="rounded-[32px] border border-zinc-200 bg-white p-10 text-center shadow-xl">
                                    <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#12097f]/10 text-[#12097f]">
                                        <CheckCircle2 className="h-8 w-8" />
                                    </span>

                                    <h3 className="mt-6 font-serif text-3xl font-semibold text-zinc-950">
                                        Thank you — we received your request.
                                    </h3>

                                    <p className="mx-auto mt-4 max-w-xl leading-7 text-zinc-600">
                                        Your request is in good hands. Our prayer
                                        team will pray for you this week.
                                    </p>

                                    <Button
                                        className="mt-7 rounded-xl bg-[#12097f] px-6 py-3 text-white hover:bg-[#0d0664]"
                                        onClick={() => setSubmitted(false)}
                                    >
                                        Submit another request
                                    </Button>
                                </div>
                            ) : (
                                <form
                                    onSubmit={(event) => {
                                        event.preventDefault();
                                        setSubmitted(true);
                                    }}
                                    className="space-y-5 rounded-[32px] border border-zinc-200 bg-white p-8 shadow-xl"
                                >
                                    <div>
                                        <Label htmlFor="name">
                                            Your name optional
                                        </Label>
                                        <Input
                                            id="name"
                                            placeholder="Jane Doe"
                                            disabled={anonymous}
                                            className="mt-2 h-11 rounded-xl border-zinc-200 bg-white"
                                        />
                                    </div>

                                    <div>
                                        <Label htmlFor="email">
                                            Email optional
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="you@example.com"
                                            disabled={anonymous}
                                            className="mt-2 h-11 rounded-xl border-zinc-200 bg-white"
                                        />
                                    </div>

                                    <div>
                                        <Label htmlFor="request">
                                            Your prayer request
                                        </Label>
                                        <Textarea
                                            id="request"
                                            rows={7}
                                            required
                                            placeholder="Share whatever is on your heart..."
                                            className="mt-2 rounded-xl border-zinc-200 bg-white"
                                        />
                                    </div>

                                    {/* <div className="flex items-center gap-3 rounded-2xl bg-zinc-50 p-4">
                                        <Checkbox
                                            id="anonymous"
                                            checked={anonymous}
                                            onCheckedChange={(value) =>
                                                setAnonymous(!!value)
                                            }
                                        />

                                        <Label
                                            htmlFor="anonymous"
                                            className="text-sm font-normal leading-6 text-zinc-600"
                                        >
                                            Submit anonymously
                                        </Label>
                                    </div> */}

                                    <Button
                                        type="submit"
                                        size="lg"
                                        className="w-full rounded-xl bg-[#12097f] py-4 text-white shadow-md hover:bg-[#120977]"
                                    >
                                        Send Prayer Request
                                    </Button>
                                </form>
                            )}
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    );
}