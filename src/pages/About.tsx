import { Building2, ShieldCheck, Lock, Globe2, FileText, Users } from 'lucide-react';
import { PageHero, CTASection } from '@/components/sections';
import { ScrollReveal } from '@/components/motion';
import { IMAGES } from '@/data/site';

const PILLARS = [
  {
    icon: Building2,
    title: 'Independent by design',
    body: 'We are paid by our clients — not by manufacturer referral programmes. Advice is driven by your premises, workload and budget, never by a brand relationship. We are not affiliated with, endorsed by, or an authorised service centre for any OEM.',
  },
  {
    icon: Lock,
    title: 'Data minimisation',
    body: 'We collect the least data an engagement requires, access systems only with written authorisation, and return or delete engagement data at project close. Our privacy architecture is published, not hidden behind a form.',
  },
  {
    icon: Globe2,
    title: 'Operational transparency',
    body: 'Delivery model, subprocessors and project pricing are documented before an engagement begins. Remote work is delivered by our India-based team.',
  },
  {
    icon: Users,
    title: 'B2B only, deliberately',
    body: 'We serve businesses only. No consumer tech support, no virus removal, no PC repair — a deliberate scope that keeps our engineering, tooling and compliance posture commercial.',
  },
];

const FACTS = [
  { k: 'Headquarters', v: 'India' },
  { k: 'Markets served', v: 'India & the United States' },
  { k: 'Engagement type', v: 'Business-to-business only' },
  { k: 'India delivery', v: 'On-site work by arrangement and remote/off-site consultancy and configuration' },
  { k: 'United States delivery', v: 'Remote/off-site consultancy and configuration delivered from India; US delivery is remote/off-site only; physical installation is outside our service offering' },
  { k: 'Brand relationships', v: 'None — fully independent, no OEM affiliations' },
];

export default function About() {
  return (
    <>
      <PageHero
        kicker="The Business"
        title="An independent India-based consultancy, built for B2B infrastructure"
        intro="Easy IT Setup plans, architects and configures the workplace infrastructure businesses run on: office networks, print fleets and commercial camera systems — with delivery models stated honestly for each market we serve."
        image={IMAGES.officeGlassClose}
      />

      <ScrollReveal>
        <section className="section-pad py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div data-reveal>
              <p className="mono-label text-cobalt-600 mb-3">Who We Are</p>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                Engineering discipline, compliance discipline
              </h2>
              <div className="mt-5 space-y-4 text-slate-700 leading-relaxed">
                <p>
                  Easy IT Setup was founded on a simple observation: small and mid-sized businesses were buying consumer
                  IT support when what they actually needed was commercial infrastructure engineering — networks designed
                  like networks, print fleets configured like fleets, and camera systems that satisfy insurers and
                  auditors.
                </p>
                <p>
                  We are headquartered in India and serve businesses across India and the United States. Our India
                  engagements combine on-site engineering visits with off-site configuration. Our United States engagements are delivered remotely/off-site by our India-based team. Our United States scope is remote/off-site only. Physical installation, cabling and mounting are outside our US service offering.
                </p>
                <p>
                  Independence is structural, not rhetorical. We hold no OEM partnerships and display no third-party brand logos. Project scope, delivery method and any subprocessors are disclosed in the applicable documentation. Our 15-policy library — privacy,
                  service terms, security practices, disclosures — is published in full on this website.
                </p>
              </div>
            </div>
            <div data-reveal className="space-y-5">
              <img
                src={IMAGES.racksGlow}
                alt="Illuminated server racks in a commercial data environment"
                className="rounded-2xl border border-slate-200 shadow-lg w-full object-cover aspect-[4/3]"
                loading="lazy"
              />
              <dl className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 shadow-sm">
                {FACTS.map((f) => (
                  <div key={f.k} className="px-6 py-4 grid sm:grid-cols-[200px_1fr] gap-1 sm:gap-4">
                    <dt className="mono-label text-slate-500 pt-1">{f.k}</dt>
                    <dd className="text-sm text-slate-800 leading-relaxed">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="section-pad py-16 lg:py-24 bg-slate-900">
          <div className="max-w-3xl" data-reveal>
            <p className="mono-label text-teal2-400 mb-3">Operating Principles</p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">How we run the business</h2>
          </div>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <article key={p.title} data-reveal className="rounded-2xl border border-slate-700 bg-slate-800/60 p-7 lg:p-8 hover:border-slate-500 transition-colors duration-300">
                  <span className="grid place-items-center w-11 h-11 rounded-lg bg-cobalt-600/20 text-cobalt-300 mb-5">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-bold text-white">{p.title}</h3>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">{p.body}</p>
                </article>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="section-pad py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div data-reveal>
              <p className="mono-label text-cobalt-600 mb-3">Delivery Models</p>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Confirm your region's delivery model
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Our delivery approach is stated plainly below; regional scope is confirmed in each written proposal.
              </p>
              <img
                src={IMAGES.engineerDatacenter}
                alt="Engineer reviewing data centre infrastructure"
                className="mt-8 rounded-2xl border border-slate-200 shadow-lg w-full object-cover aspect-[16/10]"
                loading="lazy"
              />
            </div>
            <div data-reveal className="pt-2">
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="mono-label text-slate-500 mb-3">One published delivery model</p>
                <p className="text-sm text-slate-700 leading-relaxed">India-based team. India projects may include on-site work by prior agreement. United States projects are delivered remotely/off-site from India. Easy IT Setup does not supply US-based installation personnel or third-party field services. Any physical work in the United States must be arranged independently by the client.</p>
              </div>
              <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="mono-label text-slate-500 mb-3">Published policies</p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Our complete policy library — privacy, service terms, Off-site access authorisation, disclosures and more
                  — is available without registration. See the Policy Library for all 15 published policies.
                </p>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <CTASection image={IMAGES.rackSecure} />
    </>
  );
}
