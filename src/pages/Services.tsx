import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Network, Printer, Camera, CheckCircle2, ArrowLeft } from 'lucide-react';
import { PageHero, CTASection } from '@/components/sections';
import { SERVICES } from '@/data/services';
import { IMAGES } from '@/data/site';

const icons = [Network, Printer, Camera];

export default function Services() {
  return <>
    <PageHero kicker="Business Services" title="Commercial workplace infrastructure services" intro="Independent B2B planning and configuration for office networks, business print fleets and commercial camera/PoE systems. Scope, delivery location and client responsibilities are agreed in writing before work begins." image={IMAGES.racks} />
    <section className="section-pad py-14 lg:py-20">
      <div className="grid md:grid-cols-3 gap-6">
        {SERVICES.map((service, i) => {
          const Icon = icons[i];
          return <Link key={service.slug} to={`/services/${service.slug}`} className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm hover:shadow-md transition">
            <span className="grid place-items-center w-12 h-12 rounded-xl bg-slate-900 text-white"><Icon className="w-6 h-6"/></span>
            <h2 className="mt-5 text-xl font-bold text-slate-900 group-hover:text-cobalt-700">{service.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.summary}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cobalt-700">View service details <ArrowRight className="w-4 h-4"/></span>
          </Link>;
        })}
      </div>
    </section>
    <CTASection />
  </>;
}

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) return <section className="section-pad py-24"><h1 className="text-3xl font-bold">Service not found</h1><Link className="mt-5 inline-block text-cobalt-700 underline" to="/services">Back to services</Link></section>;
  return <>
    <PageHero kicker="Service Detail" title={service.title} intro={service.summary} image={IMAGES.racksBlue}/>
    <section className="section-pad py-14 lg:py-20">
      <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-cobalt-700"><ArrowLeft className="w-4 h-4"/> All services</Link>
      <div className="mt-8 grid lg:grid-cols-2 gap-8">
        <article className="rounded-2xl border border-slate-200 bg-white p-7">
          <h2 className="text-xl font-bold text-slate-900">Service scope</h2>
          <ul className="mt-5 space-y-3">{service.scope.map((v)=><li key={v} className="flex gap-2 text-sm text-slate-700"><CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5"/>{v}</li>)}</ul>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-7">
          <h2 className="text-xl font-bold text-slate-900">Typical deliverables</h2>
          <ul className="mt-5 space-y-3">{service.deliverables.map((v)=><li key={v} className="flex gap-2 text-sm text-slate-700"><CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5"/>{v}</li>)}</ul>
        </article>
      </div>
      <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-7">
        <h2 className="font-bold text-slate-900">Delivery and scope notes</h2>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700">{service.considerations.map((v)=><li key={v}>• {v}</li>)}</ul>
      </div>
      <Link to="/enquiry" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white">Discuss this service <ArrowRight className="w-4 h-4"/></Link>
    </section>
  </>;
}
