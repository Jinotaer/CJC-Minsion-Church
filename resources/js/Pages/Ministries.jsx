import { Head, Link } from "@inertiajs/react";
import { Users, Heart, BookOpen, Globe, Music, Baby, ArrowRight } from "lucide-react";

import { Header } from "@/Layouts/Topbar";
import { Footer } from "@/Layouts/Footer";
import { church } from "@/data/site";
import heroImg from "@/assets/hero-worship.jpg";

const ministries = [
  {
    id: 1,
    icon: Music,
    title: "Worship Ministry",
    description: "Leading the congregation in heartfelt worship and praise through music, song, and creative arts.",
    leader: "Sister Maria Lopez",
    schedule: "Sundays 9:00 AM & 11:00 AM",
    color: "from-purple-500/15 to-pink-500/15",
    iconBg: "bg-purple-500",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    icon: Users,
    title: "Youth Ministry",
    description: "Empowering the next generation to know Christ, grow in faith, and impact their world for God's glory.",
    leader: "Minister John Santos",
    schedule: "Fridays 6:30 PM",
    color: "from-blue-500/15 to-cyan-500/15",
    iconBg: "bg-blue-500",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    icon: Baby,
    title: "Children's Ministry",
    description: "Teaching children about Jesus through engaging lessons, activities, and age-appropriate worship.",
    leader: "Teacher Grace Rivera",
    schedule: "Sundays 9:00 AM",
    color: "from-yellow-500/15 to-orange-500/15",
    iconBg: "bg-yellow-500",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    icon: Heart,
    title: "Prayer Ministry",
    description: "Interceding for our church family, community, and world through dedicated prayer and spiritual warfare.",
    leader: "Pastor Elaine Torres",
    schedule: "Wednesdays 7:00 PM",
    color: "from-red-500/15 to-rose-500/15",
    iconBg: "bg-red-500",
    image: "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    icon: BookOpen,
    title: "Bible Study Ministry",
    description: "Diving deep into God's Word through systematic study, discussion, and practical application.",
    leader: "Pastor Daniel Cruz",
    schedule: "Wednesdays 7:00 PM",
    color: "from-green-500/15 to-emerald-500/15",
    iconBg: "bg-green-500",
    image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    icon: Globe,
    title: "Missions & Outreach",
    description: "Reaching our community and the world with the gospel through evangelism, service, and compassion.",
    leader: "Minister David Chen",
    schedule: "Monthly Projects",
    color: "from-indigo-500/15 to-violet-500/15",
    iconBg: "bg-indigo-500",
    image: "https://images.unsplash.com/photo-1469571486292-b53601012a0e?auto=format&fit=crop&w=800&q=80",
  },
];

const sectionLabelClass = "text-xs font-bold uppercase tracking-[0.24em] text-[#d90f14]";

export default function Ministries() {
  return (
    <>
      <Head title="Ministries">
        <meta
          name="description"
          content="Discover the various ministries at our church and find where you can serve and grow in faith."
        />
        <meta property="og:title" content={`Ministries - ${church.name}`} />
        <meta property="og:description" content="Find your place to serve and grow." />
      </Head>

      <div className="min-h-screen bg-[#f7f7fb]">
        <Header />

        <main>
          {/* HERO SECTION */}
          <section className="relative isolate min-h-[calc(70vh-4rem)] overflow-hidden text-white">
            <img
              src={heroImg}
              alt="Church ministries"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#12097f]/60" />
            <div className="relative z-10 mx-auto flex min-h-[calc(70vh-4rem)] w-full max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
              <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#ff1111]">
                Ministries
              </span>
              <h1 className="mt-6 max-w-5xl font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
                Find your place to serve and grow.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
                Every believer has been gifted by God to serve the body of Christ. Discover where you can use your gifts to make an impact.
              </p>
            </div>
          </section>

          {/* INTRO SECTION */}
          <section className="mx-auto mt-20 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className={sectionLabelClass}>Get Involved</span>
              <h2 className="mt-4 font-serif text-3xl font-semibold text-zinc-950 sm:text-4xl md:text-5xl">
                Serving Together in Christ
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
                Our ministries exist to help you grow in your relationship with Jesus, connect with others, and make a difference in the world around you.
              </p>
            </div>
          </section>

          {/* MINISTRIES GRID */}
          <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {ministries.map((ministry) => {
                const Icon = ministry.icon;
                return (
                  <article
                    key={ministry.id}
                    className="group overflow-hidden rounded-[24px] border border-zinc-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={ministry.image}
                        alt={ministry.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className={`absolute bottom-4 left-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${ministry.iconBg} text-white shadow-lg`}>
                        <Icon className="h-7 w-7" />
                      </div>
                    </div>

                    <div className="p-7">
                      <h3 className="font-serif text-2xl font-semibold text-zinc-950">
                        {ministry.title}
                      </h3>
                      <p className="mt-4 leading-7 text-zinc-600">
                        {ministry.description}
                      </p>

                      <div className="mt-6 space-y-2 border-t border-zinc-100 pt-6">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-zinc-500">Leader:</span>
                          <span className="font-semibold text-zinc-950">{ministry.leader}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-zinc-500">Schedule:</span>
                          <span className="font-semibold text-[#12097f]">{ministry.schedule}</span>
                        </div>
                      </div>

                      <button className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-100 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-[#12097f] hover:text-white">
                        Learn More
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* CTA SECTION */}
          <section className="mx-auto mt-24 w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
            <div className="rounded-[32px] bg-[#12097f] px-8 py-16 text-center text-white shadow-2xl md:px-16 md:py-20">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#ff1111]">
                Join Us
              </span>
              <h2 className="mx-auto mt-5 max-w-4xl font-serif text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
                Ready to serve and make a difference?
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
                Whether you're looking to serve, grow, or connect, there's a place for you in our ministries. Contact us to learn more about getting involved.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#12097f] shadow-xl transition hover:bg-zinc-100 sm:w-auto"
                >
                  Get Involved
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/events"
                  className="inline-flex w-full items-center justify-center rounded-full border border-white/30 px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white/10 sm:w-auto"
                >
                  View Events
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
