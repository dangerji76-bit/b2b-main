import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IMAGES } from '@/data/site';
import { ScrollReveal } from '@/components/motion';

export function PageHero({
  kicker,
  title,
  intro,
  image,
}: {
  kicker: string;
  title: string;
  intro: string;
  image: string;
}) {
  return (
    <section className="relative bg-slate-900 overflow-hidden">
      <img
        src={image}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-25"
        loading="eager"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/85 to-slate-900/40" aria-hidden="true" />
      <div className="section-pad relative py-16 lg:py-24 max-w-3xl">
        <p className="mono-label text-teal2-400 mb-4">{kicker}</p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">{title}</h1>
        <p className="mt-5 text-base lg:text-lg text-slate-300 leading-relaxed">{intro}</p>
      </div>
    </section>
  );
}

export function CTASection({ image = IMAGES.engineerLaptop }: { image?: string }) {
  return (
    <ScrollReveal>
      <section className="relative bg-slate-900 overflow-hidden" data-reveal>
        <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" aria-hidden="true" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/60" aria-hidden="true" />
        <div className="section-pad relative py-16 lg:py-20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="mono-label text-teal2-400 mb-3">Business Enquiry</p>
            <h2 className="text-2xl lg:text-3xl font-bold text-white tracking-tight leading-snug">
              Tell us what your workplace infrastructure needs to do
            </h2>
            <p className="mt-3 text-slate-300 leading-relaxed">
              Submit a structured B2B enquiry and our engineering team responds with a scoping conversation — not a sales
              script.
            </p>
          </div>
          <Link
            to="/enquiry"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-cobalt-600 px-7 py-3.5 text-sm font-semibold text-white hover:bg-cobalt-500 transition-colors shadow-lg shadow-cobalt-900/40 shrink-0"
          >
            Submit a Business Enquiry
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </ScrollReveal>
  );
}

