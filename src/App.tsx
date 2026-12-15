import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import Guides, { GuideDetailPage } from '@/pages/Guides';
import Process from '@/pages/Process';
import About from '@/pages/About';
import Enquiry from '@/pages/Enquiry';
import Contact from '@/pages/Contact';
import Pricing from '@/pages/Pricing';
import Services, { ServiceDetailPage } from '@/pages/Services';
import { PolicyLibraryPage, PolicyDetailPage } from '@/pages/Policies';

function NotFound() {
  return (
    <section className="section-pad py-24 text-center">
      <p className="mono-label text-cobalt-600 mb-3">404</p>
      <h1 className="text-3xl font-extrabold text-slate-900">Page not found</h1>
      <p className="mt-3 text-slate-600">This URL does not match a published page. Use the navigation to continue.</p>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/guides" element={<Guides />} />
          <Route path="/guides/:slug" element={<GuideDetailPage />} />
          <Route path="/process" element={<Process />} />
          <Route path="/about" element={<About />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/enquiry" element={<Enquiry />} />
          <Route path="/policies" element={<PolicyLibraryPage />} />
          <Route path="/policies/:slug" element={<PolicyDetailPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
