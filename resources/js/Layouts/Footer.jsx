import ApplicationLogo from "@/Components/ApplicationLogo";
import { FaFacebookF, FaYoutube, FaInstagram } from "react-icons/fa";
import { Link } from "@inertiajs/react";
import { church } from "@/data/site";

const exploreLinks = [
    { href: "/about", label: "About Us" },
    { href: "/sermons", label: "Sermons" },
    { href: "/events", label: "Events" },
    { href: "/ministries", label: "Ministries" },
    { href: "/livestream", label: "Livestream" },
];

const socialLinks = [
    { href: church.facebook, label: "Facebook", shortLabel: "Fb" },
    { href: church.youtube, label: "YouTube", shortLabel: "Yt" },
    { href: church.instagram, label: "Instagram", shortLabel: "Ig" },
].filter((item) => item.href);

const visitItems = [church.address, church.email, church.phone].filter(Boolean);

export function Footer() {
    return (
        <footer className="mt-16 border-t border-zinc-200 bg-white/90 backdrop-blur">
            <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
                <div className="md:col-span-2">
                    <div className="flex items-center gap-3.5">
                        <ApplicationLogo className="h-12 w-12 shrink-0 rounded-full object-contain" />
                        <span className="text-base font-semibold text-zinc-950 sm:text-lg">
                            {church.name}
                        </span>
                    </div>

                    <p className="mt-4 max-w-md text-sm leading-7 text-zinc-600">
                        {church.tagline}
                    </p>

                    {socialLinks.length > 0 && (
                        <div className="mt-5 flex gap-3">
                            {church.facebook && (
                                <a
                                    href={church.facebook}
                                    aria-label="Facebook"
                                    className="grid h-9 w-9 place-items-center rounded-full border border-border transition-colors hover:bg-primary hover:text-primary-foreground"
                                >
                                    <FaFacebookF className="h-4 w-4" />
                                </a>
                            )}

                            {church.youtube && (
                                <a
                                    href={church.youtube}
                                    aria-label="YouTube"
                                    className="grid h-9 w-9 place-items-center rounded-full border border-border transition-colors hover:bg-primary hover:text-primary-foreground"
                                >
                                    <FaYoutube className="h-4 w-4" />
                                </a>
                            )}

                            {church.instagram && (
                                <a
                                    href={church.instagram}
                                    aria-label="Instagram"
                                    className="grid h-9 w-9 place-items-center rounded-full border border-border transition-colors hover:bg-primary hover:text-primary-foreground"
                                >
                                    <FaInstagram className="h-4 w-4" />
                                </a>
                            )}
                        </div>
                    )}
                </div>

                <div>
                    <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-950">
                        Explore
                    </h4>
                    <ul className="mt-4 space-y-3 text-sm text-zinc-600">
                        {exploreLinks.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className="transition hover:text-[#12097f]"
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-950">
                        Visit Us
                    </h4>
                    <ul className="mt-4 space-y-3 text-sm leading-7 text-zinc-600">
                        {visitItems.length > 0 ? (
                            visitItems.map((item) => <li key={item}>{item}</li>)
                        ) : (
                            <li>
                                Add your address, email, and phone in
                                `resources/js/data/site.js`.
                            </li>
                        )}
                    </ul>
                </div>
            </div>

            <div className="border-t border-zinc-200">
                <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
                    <span>
                        &copy; {new Date().getFullYear()} {church.name}. All
                        rights reserved.
                    </span>
                    <span>Built with grace &middot; To the glory of God</span>
                </div>
            </div>
        </footer>
    );
}
