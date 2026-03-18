import {
  Building2,
  ChevronRight,
  House,
  Landmark,
  Mail,
  MapPin,
  Phone,
  RefreshCcw,
  Star,
} from "lucide-react";

const TEAM = [
  {
    key: "dean",
    name: "Dean Brideau",
    role: "Courtier hypothécaire / Associé",
    phone: "(506) 863-4441",
    email: "dean.brideau@metrofinance.ca",
    image: "/mnt/data/dean.png",
  },
  {
    key: "julie",
    name: "Julie Doucet",
    role: "Courtière hypothécaire / Associée",
    phone: "(506) 962-1445",
    email: "julie.doucet@metrofinance.ca",
    image: "/mnt/data/julie.png",
  },
  {
    key: "sylvie",
    name: "Sylvie Theriault",
    role: "Courtière hypothécaire / Associée",
    phone: "(506) 875-8937",
    email: "sylvie@metrofinance.ca",
    image: "/mnt/data/sylvie.png",
  },
  {
    key: "lisa",
    name: "Lisa Godin",
    role: "Courtière hypothécaire / Associée",
    phone: "(506) 866-5472",
    email: "lisa.godin@metrofinance.ca",
    image: "/mnt/data/lisa.png",
  },
  {
    key: "mathew",
    name: "Mathew Vienneau",
    role: "Courtier hypothécaire / Associé",
    phone: "(506) 863-9885",
    email: "mathew.vienneau@metrofinance.ca",
    image: "/mnt/data/mathew.png",
  },
  {
    key: "keith",
    name: "Keith Page",
    role: "Courtier hypothécaire / Associé",
    phone: "(506) 874-6824",
    email: "keith.page@metrofinance.ca",
    image: "/mnt/data/keith.png",
  },
];

const SERVICES = [
  {
    key: "residentiel",
    icon: House,
    title: "Hypothèque résidentielle",
    desc: "Achat, refinancement et renouvellement pour votre propriété.",
    details:
      "Nous vous aidons à comparer les options disponibles afin de trouver une solution adaptée à votre situation et à vos objectifs financiers.",
  },
  {
    key: "commercial",
    icon: Building2,
    title: "Prêts commerciaux",
    desc: "Solutions de financement structurées pour immeubles commerciaux et besoins d’affaires.",
    details:
      "Une présentation plus professionnelle de vos besoins de financement avec un accompagnement personnalisé pour vos projets commerciaux.",
  },
  {
    key: "renouvellement",
    icon: RefreshCcw,
    title: "Renouvellement hypothécaire",
    desc: "Comparez vos options avant de signer afin d’obtenir de meilleures conditions.",
    details:
      "Nous analysons les conditions de renouvellement pour vous aider à prendre une décision éclairée plutôt que simplement reconduire le prêt existant.",
  },
  {
    key: "refinancement",
    icon: Landmark,
    title: "Refinancement",
    desc: "Réduisez certains paiements et profitez d’une plus grande flexibilité.",
    details:
      "Le refinancement peut aider à restructurer vos paiements, consolider certaines dettes ou financer de nouveaux projets.",
  },
];

const PARTNERS = ["Scotiabank", "TD", "MCAP", "First National"];

function Logo() {
  return (
    <a href="#accueil" className="flex items-center gap-3 text-left">
      <div className="relative h-12 w-12 overflow-hidden rounded-2xl bg-slate-950 shadow-[0_16px_40px_rgba(15,23,42,0.22)] ring-1 ring-white/10">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#0f172a_0%,#1e3a5f_55%,#64748b_100%)]" />
        <div className="absolute inset-0 flex items-center justify-center text-white">
          <svg viewBox="0 0 64 64" className="h-8 w-8">
            <path d="M32 12 14 27v3h4v18h10V35h8v13h10V30h4v-3L32 12Z" fill="currentColor" opacity="0.15" />
            <path d="M18 45V30l14-11 14 11v15" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M27 45V33h10v12" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-slate-400">Hypothèque</p>
        <h1 className="text-lg font-semibold tracking-[0.08em] text-white">METRO Mortgage</h1>
      </div>
    </a>
  );
}

function MenuLink({ href, label }) {
  return (
    <a href={href} className="text-sm font-medium text-white/85 transition hover:text-white">
      {label}
    </a>
  );
}

function SectionTitle({ title }) {
  return (
    <div className="mb-8 flex items-center justify-center gap-6">
      <div className="h-px flex-1 bg-slate-200" />
      <h3 className="text-3xl font-semibold text-slate-950">{title}</h3>
      <div className="h-px flex-1 bg-slate-200" />
    </div>
  );
}

function ServiceCard({ icon: Icon, title, desc, href }) {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_16px_45px_rgba(15,23,42,0.08)]">
      <div className="bg-[linear-gradient(135deg,#0f172a_0%,#1e3a5f_55%,#334155_100%)] px-6 py-7 text-white">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="mt-5 text-xl font-semibold">{title}</h3>
      </div>
      <div className="px-6 py-6">
        <p className="text-sm leading-7 text-slate-600">{desc}</p>
        <a
          href={href}
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
        >
          En savoir plus
          <ChevronRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

function BrokerCard({ member }) {
  return (
    <div className="overflow-hidden rounded-[1.4rem] border border-slate-200 bg-white shadow-[0_14px_35px_rgba(15,23,42,0.08)]">
      <div className="aspect-[4/3] overflow-hidden bg-slate-100">
        <img src={member.image} alt={member.name} className="h-full w-full object-cover object-center" />
      </div>
      <div className="bg-[linear-gradient(135deg,#0f172a_0%,#173457_55%,#334155_100%)] px-5 py-5 text-white">
        <h4 className="text-lg font-semibold">{member.name}</h4>
        <p className="mt-1 text-sm text-white/75">{member.role}</p>
        <div className="mt-4 space-y-1 text-sm text-white/85">
          <p>{member.phone}</p>
          <p className="break-all">{member.email}</p>
        </div>
        <a
          href="#contact"
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-white/15"
        >
          Contacter
        </a>
      </div>
    </div>
  );
}

function ServiceDetail({ service }) {
  const Icon = service.icon;

  return (
    <section id={service.key} className="scroll-mt-28 mx-auto max-w-7xl px-6 py-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white px-6 py-10 shadow-[0_22px_60px_rgba(15,23,42,0.10)] md:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0f172a_0%,#1e3a5f_55%,#334155_100%)] text-white shadow-lg">
              <Icon className="h-7 w-7" />
            </div>
            <h2 className="mt-6 text-4xl font-semibold text-slate-950">{service.title}</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">{service.details}</p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#1e3a5f_0%,#0f172a_100%)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(15,23,42,0.18)] transition hover:-translate-y-0.5"
            >
              Parler à un courtier
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>

          <div className="rounded-[1.8rem] bg-slate-50 p-8 ring-1 ring-slate-200">
            <h3 className="text-2xl font-semibold text-slate-950">Ce que nous faisons</h3>
            <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
              <li>Analyse personnalisée de votre situation</li>
              <li>Comparaison des options disponibles</li>
              <li>Accompagnement structuré du début à la fin</li>
              <li>Présentation claire des conditions possibles</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ quote, author, image }) {
  return (
    <div className="grid overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_14px_35px_rgba(15,23,42,0.08)] md:grid-cols-[160px_1fr]">
      <div className="h-full min-h-[180px] overflow-hidden bg-slate-100">
        <img src={image} alt={author} className="h-full w-full object-cover" />
      </div>
      <div className="bg-[linear-gradient(135deg,#0f172a_0%,#173457_55%,#334155_100%)] px-6 py-6 text-white">
        <div className="flex gap-1 text-white">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} className="h-4 w-4 fill-current" />
          ))}
        </div>
        <p className="mt-4 text-base leading-7 text-white/90">“{quote}”</p>
        <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-white/70">{author}</p>
      </div>
    </div>
  );
}

function PartnerLogo({ name }) {
  return (
    <div className="flex h-20 items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 text-center text-sm font-semibold text-slate-700 shadow-sm">
      {name}
    </div>
  );
}

export default function MetroMortgageWebsiteImageStyle() {
  const testimonials = [
    {
      quote: "Une équipe professionnelle, à l’écoute et capable de présenter des options claires avec beaucoup de rigueur.",
      author: "Client résidentiel",
      image: "/mnt/data/dean.png",
    },
    {
      quote: "Nous avons apprécié la disponibilité de l’équipe et la qualité de l’accompagnement offert à chaque étape du processus.",
      author: "Client refinancement",
      image: "/mnt/data/julie.png",
    },
  ];

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#eef2f7_0%,#f8fafc_100%)] text-slate-800 scroll-smooth">
      <section id="accueil" className="relative overflow-hidden bg-slate-950 scroll-mt-28">
        <img
          src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=80"
          alt="Maison haut de gamme"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,23,42,0.88)_0%,rgba(15,23,42,0.68)_40%,rgba(15,23,42,0.30)_100%)]" />

        <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
            <Logo />
            <nav className="hidden items-center gap-8 md:flex">
              <MenuLink href="#accueil" label="Accueil" />
              <MenuLink href="#services" label="Services" />
              <MenuLink href="#residentiel" label="Résidentiel" />
              <MenuLink href="#commercial" label="Commercial" />
              <MenuLink href="#renouvellement" label="Renouvellement" />
              <MenuLink href="#refinancement" label="Refinancement" />
              <MenuLink href="#equipe" label="Équipe" />
              <MenuLink href="#contact" label="Contact" />
            </nav>
          </div>
        </header>

        <div className="relative z-10 mx-auto max-w-7xl px-6 pb-28 pt-10 md:pb-36 md:pt-14">
          <div className="max-w-2xl">
            <p className="inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white/80 backdrop-blur">
              Solutions hypothécaires professionnelles
            </p>
            <h2 className="mt-6 text-5xl font-semibold leading-[1.04] tracking-tight text-white md:text-7xl">
              Trouvez la solution hypothécaire qui vous convient.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
              Notre équipe vous accompagne pour vos besoins résidentiels et commerciaux avec une approche claire, structurée et haut de gamme.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-[linear-gradient(135deg,#1e3a5f_0%,#0f172a_100%)] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(15,23,42,0.28)] transition hover:-translate-y-0.5"
              >
                Demander une consultation
              </a>
              <a
                href="#services"
                className="rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
              >
                Voir nos services
              </a>
            </div>
          </div>
        </div>
      </section>

      <main className="relative z-20 -mt-16">
        <section id="services" className="scroll-mt-28 mx-auto max-w-7xl px-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white px-6 py-10 shadow-[0_22px_60px_rgba(15,23,42,0.10)] md:px-8">
            <SectionTitle title="Nos services" />
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {SERVICES.map((service) => (
                <ServiceCard
                  key={service.key}
                  icon={service.icon}
                  title={service.title}
                  desc={service.desc}
                  href={`#${service.key}`}
                />
              ))}
            </div>
          </div>
        </section>

        {SERVICES.map((service) => (
          <ServiceDetail key={service.key} service={service} />
        ))}

        <section id="equipe" className="scroll-mt-28 mx-auto max-w-7xl px-6 py-16">
          <SectionTitle title="Rencontrez notre équipe" />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {TEAM.map((member) => (
              <BrokerCard key={member.key} member={member} />
            ))}
          </div>
        </section>

        <section id="temoignages" className="scroll-mt-28 mx-auto max-w-7xl px-6 pb-16">
          <SectionTitle title="Témoignages de nos clients" />
          <div className="grid gap-6 lg:grid-cols-2">
            {testimonials.map((item) => (
              <TestimonialCard key={item.author} quote={item.quote} author={item.author} image={item.image} />
            ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-28 mx-auto max-w-7xl px-6 pb-20">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[1.8rem] bg-[linear-gradient(135deg,#0f172a_0%,#173457_55%,#334155_100%)] p-8 text-white shadow-[0_20px_55px_rgba(15,23,42,0.16)]">
              <h3 className="text-3xl font-semibold">Nos partenaires de prêt</h3>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {PARTNERS.map((partner) => (
                  <PartnerLogo key={partner} name={partner} />
                ))}
              </div>
              <div className="mt-8 space-y-4 text-sm text-white/85">
                <p className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4" /> 324, rue Champlain, Dieppe, NB E1A 1P3</p>
                <p className="flex items-center gap-3"><Phone className="h-4 w-4" /> 506-388-4990</p>
                <p className="flex items-center gap-3"><Phone className="h-4 w-4" /> 1-866-977-4990</p>
                <p className="flex items-center gap-3"><Mail className="h-4 w-4" /> info@metrofinance.ca</p>
              </div>
            </div>

            <div className="rounded-[1.8rem] border border-slate-200 bg-white p-8 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
              <h3 className="text-3xl font-semibold text-slate-950">Contactez-nous</h3>
              <form className="mt-8 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input className="rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-sm outline-none focus:border-slate-500" placeholder="Prénom" />
                  <input className="rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-sm outline-none focus:border-slate-500" placeholder="Nom" />
                </div>
                <input className="rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-sm outline-none focus:border-slate-500" placeholder="Téléphone" />
                <input className="rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-sm outline-none focus:border-slate-500" placeholder="Courriel" />
                <select className="rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-sm outline-none focus:border-slate-500">
                  <option>Type de besoin</option>
                  <option>Hypothèque résidentielle</option>
                  <option>Prêt commercial</option>
                  <option>Renouvellement</option>
                  <option>Refinancement</option>
                </select>
                <textarea className="min-h-[150px] rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-sm outline-none focus:border-slate-500" placeholder="Message" />
                <button
                  type="button"
                  className="mt-2 rounded-full bg-[linear-gradient(135deg,#1e3a5f_0%,#0f172a_100%)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(15,23,42,0.18)] transition hover:-translate-y-0.5"
                >
                  Envoyer
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
Add initial Metro Mortgage website code
