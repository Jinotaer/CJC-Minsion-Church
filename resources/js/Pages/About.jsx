import { Head } from "@inertiajs/react";
import { Heart, Compass, BookOpen, Users } from "lucide-react";
import { Header } from "@/Layouts/Topbar";
import { Footer } from "@/Layouts/Footer";
import { leaders, church } from "@/data/site";
import heroImg from "@/assets/hero-worship.jpg";

const beliefs = [
  { icon: BookOpen, title: "The Scriptures", text: "The Bible is the inspired, infallible Word of God — our final authority for faith and life." },
  { icon: Heart, title: "Jesus Christ", text: "Fully God and fully man, crucified, risen, and reigning. Salvation is found in Him alone." },
  { icon: Compass, title: "The Holy Spirit", text: "Indwells every believer, empowering us to live and witness for Christ." },
  { icon: Users, title: "The Church", text: "A family of disciples called to love God, love one another, and reach the world." },
];

const sectionLabelClass = "text-xs font-bold uppercase tracking-[0.24em] text-[#d90f14]";

export default function About() {
  return (
    <>
      <Head title="About Us">
        <meta name="description" content="Our history, mission, beliefs and the leaders who shepherd our church family." />
        <meta property="og:title" content={`About Us - ${church.name}`} />
        <meta property="og:description" content="Who we are and what we believe." />
      </Head>

      <div className="min-h-screen bg-[#f7f7fb]">
        <Header />

        <main>
          <section className="relative isolate min-h-[calc(70vh-4rem)] overflow-hidden text-white">
            <img
              src={heroImg}
              alt="About our church"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#12097f]/60" />
            <div className="relative z-10 mx-auto flex min-h-[calc(70vh-4rem)] w-full max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
              <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#ff1111]">About Our Church</span>
              <h1 className="mt-6 max-w-5xl font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
                A family on mission, anchored in the gospel of Jesus.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
                From humble beginnings to a vibrant family of believers, our story is one of God's faithfulness.
              </p>
            </div>
          </section>

          <section className="mx-auto mt-20 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <span className={sectionLabelClass}>Our History</span>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-zinc-950 md:text-4xl">From a living room to a mission church</h2>
                <p className="mt-5 leading-relaxed text-zinc-600">
                  In 1998, a small group gathered in a borrowed living room to pray and study the Word. Twenty-six years later, that same hunger for Jesus has shaped a thriving congregation that worships, serves, and sends across our city and beyond.
                </p>
                <p className="mt-4 leading-relaxed text-zinc-600">
                  We are ordinary people held together by the extraordinary grace of Christ — and we'd love for you to be part of what God is doing here.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
                  <h3 className="font-serif text-xl font-semibold text-[#12097f]">Our Mission</h3>
                  <p className="mt-2 text-sm text-zinc-600">To make disciples of Jesus Christ who love God deeply, love people genuinely, and live on mission daily.</p>
                </div>
                <div className="rounded-2xl bg-[#12097f] p-6 text-white shadow-sm">
                  <h3 className="font-serif text-xl font-semibold text-[#eab308]">Our Vision</h3>
                  <p className="mt-2 text-sm text-white/85">A church complete in Christ, reaching every neighborhood and nation with the hope of the gospel.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="mx-auto mt-24 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className={sectionLabelClass}>What We Believe</span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-zinc-950 md:text-4xl">Core beliefs that anchor us</h2>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {beliefs.map((b) => (
                <div key={b.title} className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-xl">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#12097f]/10 text-[#12097f]">
                    <b.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-zinc-950">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{b.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto mt-24 w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className={sectionLabelClass}>Leadership</span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-zinc-950 md:text-4xl">Meet our pastors & leaders</h2>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {leaders.map((l) => (
                <div key={l.name} className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-xl">
                  <div className="aspect-square grid place-items-center bg-gradient-to-br from-[#12097f]/15 via-[#12097f]/5 to-[#eab308]/20">
                    <span className="font-serif text-5xl font-semibold text-[#12097f]/40">
                      {l.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="font-serif text-lg font-semibold text-zinc-950">{l.name}</div>
                    <div className="text-xs font-medium uppercase tracking-wider text-[#12097f]">{l.role}</div>
                    <p className="mt-3 text-sm text-zinc-600">{l.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
