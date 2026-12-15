import { Link } from 'react-router-dom';
import { CheckCircle2, FileText, Scale, ArrowRight } from 'lucide-react';
import { PageHero, CTASection } from '@/components/sections';
import { IMAGES } from '@/data/site';

const factors = [
  'Number of sites, users, network segments and devices in scope',
  'Current documentation quality and discovery required',
  'Architecture, configuration, review and handover deliverables',
  'Whether an India on-site visit is requested and agreed',
  'Scheduling, change windows and project dependencies'
];

export default function Pricing() {
  return <>
    <PageHero kicker="Pricing & Commercials" title="Project pricing, scoped before work begins" intro="We do not publish a one-size-fits-all rate because commercial infrastructure projects vary by site, device count, complexity and deliverables. Every engagement is discussed and quoted in writing before work starts." image={IMAGES.officeGlass}/>
    <section className="section-pad py-14 lg:py-20">
      <div className="grid lg:grid-cols-2 gap-8">
        <article className="rounded-2xl border border-slate-200 bg-white p-7 lg:p-9 shadow-sm">
          <p className="mono-label text-cobalt-600">How quotes are prepared</p>
          <h2 className="mt-3 text-2xl font-bold text-slate-900">A written scope, then a written price</h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">After reviewing your business requirements, we outline the work, assumptions, exclusions, deliverables and proposed commercial terms. No work begins until the scope and price are accepted in writing.</p>
          <ul className="mt-6 space-y-3">{factors.map((f)=><li key={f} className="flex gap-2.5 text-sm text-slate-700"><CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5"/>{f}</li>)}</ul>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-slate-900 p-7 lg:p-9 text-white">
          <p className="mono-label text-teal-300">Delivery disclosure</p>
          <h2 className="mt-3 text-2xl font-bold">Remote delivery from India</h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">United States engagements are delivered remotely/off-site by our team based in India. We do not supply US on-site installation services. Clients arrange any required physical installation independently.</p>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">India engagements may include on-site work by prior agreement, as well as remote architecture and configuration.</p>
          <Link to="/enquiry" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-900">Request a project quote <ArrowRight className="w-4 h-4"/></Link>
        </article>
      </div>
      <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">
        <div className="flex gap-3"><Scale className="w-5 h-5 text-cobalt-700 shrink-0"/><div><h2 className="font-bold text-slate-900">Commercial clarity</h2><p className="mt-2 text-sm text-slate-600 leading-relaxed">Taxes, payment milestones, third-party costs (if any), cancellation terms and assumptions are specified in the accepted quotation or statement of work. Website content is informational and does not constitute a binding quotation.</p></div></div>
      </div>
    </section>
    <CTASection/>
  </>;
}
