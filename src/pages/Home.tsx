import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Network,
  Printer,
  Camera,
  MapPin,
  Building2,
  Check,
  ArrowRight,
  MonitorSmartphone,
  ShieldCheck,
} from 'lucide-react';
import NetworkCanvas from '@/components/NetworkCanvas';
import { HeroEntrance, ScrollReveal } from '@/components/motion';
import { CTASection } from '@/components/sections';
import { FaqAccordion } from '@/components/Faq';
import { IMAGES } from '@/data/site';

const SYSTEMS = [
  {
    icon: Network,
    title: 'Office Networks',
    tagline: 'Architecture, cabling standards & segmentation',
    points: [
      'VLAN design and IP plans for 10–250 seat offices',
      'Structured cabling standards and patching discipline',
      'Managed switching, Wi-Fi architecture and firewall baselines',
      'Comms room and rack standards for commercial premises',
    ],
    image: IMAGES.patchPanel,
    to: '/services/office-network-architecture',
  },
  {
    icon: Printer,
    title: 'Business Printers',
    tagline: 'Fleet planning, secure release & scan workflows',
    points: [
      'Fleet assessment by device class and department volume',
      'Network deployment, queue design and driver standards',
      'Secure pull printing and authenticated scan workflows',
      'Cost allocation and end-of-life data sanitisation',
    ],
    image: IMAGES.printerTouch,
    to: '/services/business-print-fleet',
  },
  {
    icon: Camera,
    title: 'Commercial Cameras',
    tagline: 'PoE deployment, segmentation & retention policy',
    points: [
      'Coverage planning for entrances, perimeters and high-value zones',
      'PoE budgeting, cabling standards and surge protection',
      'Camera VLAN isolation and controlled NVR access paths',
      'Retention policy, export procedures and health checks',
    ],
    image: IMAGES.camerasPole,
    to: '/services/commercial-camera-poe',
  },
];

const DELIVERY = [
  {
    icon: MapPin,
    region: 'India',
    title: 'On-site engineering + Off-site configuration',
    tone: 'teal' as const,
    rows: [
      { k: 'Physical visits', v: 'Yes — engineering teams travel to your premises across business hubs' },
      { k: 'Survey & cabling supervision', v: 'On-site, by our own engineers' },
      { k: 'Configuration & documentation', v: 'off-site, from our India engineering hub' },
      { k: 'Delivery', v: 'On-site work is scoped with our India team; remote configuration is available.' },
    ],
    image: IMAGES.engineerCables,
  },
  {
    icon: Building2,
    region: 'United States',
    title: 'Remote delivery from India',
    tone: 'cobalt' as const,
    rows: [
      { k: 'Physical visits', v: 'No — delivery is off-site by our India engineering team' },
      { k: 'Review, architecture & guided configuration', v: 'off-site, scheduled across US business hours' },
      { k: 'Physical work', v: 'Not provided by Easy IT Setup in the United States; clients arrange local contractors independently.' },
      { k: 'Where our team works', v: 'Our consultancy and configuration team is based in India and works remotely for US clients.' },
    ],
    image: IMAGES.skyscrapers,
  },
];

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  HeroEntrance({ scope: heroRef });

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section ref={heroRef} className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(2,132,199,0.25),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(13,148,136,0.18),transparent_50%)]" aria-hidden="true" />
        <NetworkCanvas className="absolute inset-0 lg:left-[45%]" />
        <div className="section-pad relative py-16 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-xl space-y-7">
            <p data-hero className="mono-label text-teal2-400">
              Independent B2B Consultancy · India & United States
            </p>
            <h1 data-hero className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-white tracking-tight leading-[1.1]">
              Workplace infrastructure, engineered for business
            </h1>
            <p data-hero className="text-lg text-slate-300 leading-relaxed">
              Office network architecture, business print fleet configuration and commercial camera/PoE deployment. On-site
              engineering across India. remote architecture and guided configuration for US businesses, delivered from India.
            </p>
            <div data-hero className="flex flex-wrap gap-3">
              <Link
                to="/enquiry"
                className="inline-flex items-center gap-2 rounded-lg bg-cobalt-600 px-6 py-3 text-sm font-semibold text-white hover:bg-cobalt-500 transition-colors shadow-lg shadow-cobalt-900/40"
              >
                Submit a Business Enquiry
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/process"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-6 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800 hover:border-slate-500 transition-colors"
              >
                How We Work
              </Link>
            </div>
          </div>
          <div data-hero className="hidden lg:block" aria-hidden="true" />
        </div>
        <div className="section-pad relative pb-6" aria-hidden="true" />
      </section>

      {/* ---------- DUAL REGION DELIVERY ---------- */}
      <ScrollReveal>
        <section className="section-pad py-16 lg:py-24 bg-slate-50">
          <div className="max-w-3xl" data-reveal>
            <p className="mono-label text-cobalt-600 mb-3">Dual-Region Delivery</p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              One consultancy, two delivery models, stated plainly
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              We describe our service delivery exactly as it is — because ambiguity about who is on site, and from where,
              is the fastest way to lose a business client's trust.
            </p>
          </div>
          <div className="mt-10 grid lg:grid-cols-2 gap-6" data-reveal>
            {DELIVERY.map((d) => {
              const Icon = d.icon;
              return (
                <article key={d.region} className="group rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={d.image}
                      alt={`${d.region} service delivery`}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-slate-900/10" aria-hidden="true" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center gap-3">
                      <span className={`grid place-items-center w-10 h-10 rounded-lg text-white shrink-0 ${d.tone === 'teal' ? 'bg-teal2-600' : 'bg-cobalt-600'}`}>
                        <Icon className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="mono-label text-teal2-300">{d.region}</p>
                        <p className="font-semibold text-white text-sm">{d.title}</p>
                      </div>
                    </div>
                  </div>
                  <dl className="divide-y divide-slate-100">
                    {d.rows.map((r) => (
                      <div key={r.k} className="px-5 lg:px-6 py-3.5 grid sm:grid-cols-[180px_1fr] gap-1 sm:gap-4">
                        <dt className="text-xs font-semibold text-slate-500 pt-0.5">{r.k}</dt>
                        <dd className="text-sm text-slate-700 leading-relaxed">{r.v}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      {/* ---------- CORE SYSTEMS ---------- */}
      <ScrollReveal>
        <section className="section-pad py-16 lg:py-24 bg-white border-y border-slate-200">
          <div className="max-w-3xl" data-reveal>
            <p className="mono-label text-cobalt-600 mb-3">Core B2B Systems</p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Three systems. Engineered as one workplace.
            </h2>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {SYSTEMS.map((s) => {
              const Icon = s.icon;
              return (
                <article key={s.title} data-reveal className="group flex flex-col rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" aria-hidden="true" />
                    <span className="absolute bottom-4 left-4 grid place-items-center w-10 h-10 rounded-lg bg-white/95 text-cobalt-700 shadow">
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-bold text-slate-900">{s.title}</h3>
                    <p className="mono-label text-slate-500 mt-1.5 mb-4">{s.tagline}</p>
                    <ul className="space-y-2.5 text-sm text-slate-700 flex-1">
                      {s.points.map((p) => (
                        <li key={p} className="flex gap-2.5 leading-relaxed">
                          <Check className="w-4 h-4 text-teal2-600 shrink-0 mt-0.5" aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={s.to}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-700 hover:text-cobalt-600"
                    >
                      Explore guides
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      {/* ---------- PROCESS TEASER ---------- */}
      <ScrollReveal>
        <section className="section-pad py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div data-reveal>
              <p className="mono-label text-cobalt-600 mb-3">Engagement Discipline</p>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                Change-controlled execution, documented handover
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Every engagement follows the same four-phase flow: scope intake, authorised off-site or on-site review,
                change-controlled execution, and handover with documentation your auditors can read.
              </p>
              <div className="mt-6 space-y-3 text-sm text-slate-700">
                <p className="flex gap-2.5">
                  <MonitorSmartphone className="w-4 h-4 text-cobalt-600 shrink-0 mt-0.5" aria-hidden="true" />
                  Clear off-site vs. physical hands-on scope boundaries, written into every statement of work.
                </p>
                <p className="flex gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-cobalt-600 shrink-0 mt-0.5" aria-hidden="true" />
                  Written authorisation is required before any system access.
                </p>
              </div>
              <Link
                to="/process"
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-cobalt-700 transition-colors"
              >
                See the Review Process
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div data-reveal className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
              <img src={IMAGES.engineerServer} alt="Engineer reviewing infrastructure in a server room" className="w-full h-full object-cover aspect-[4/3]" loading="lazy" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/85 to-transparent p-5" aria-hidden="true">
                <p className="text-white text-sm font-medium">Project phases and approved changes are documented.</p>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ---------- CLIENT FEEDBACK ---------- */}
      <ScrollReveal>
        <section className="section-pad py-14 lg:py-20 bg-slate-100 border-y border-slate-200">
          <div className="max-w-3xl" data-reveal>
            <p className="mono-label text-cobalt-600 mb-3">Client Feedback</p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              We publish feedback only with client permission
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              We are not currently publishing named testimonials or customer case studies on this website. We will add verified client feedback only when the client has approved the wording and its publication.
            </p>
            <Link to="/enquiry" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cobalt-700">
              Discuss your project <ArrowRight className="w-4 h-4"/>
            </Link>
          </div>
        </section>
      </ScrollReveal>

      {/* ---------- FAQ ---------- */}
      <FaqAccordion />

      <CTASection image={IMAGES.officeGlass} />
    </>
  );
}
