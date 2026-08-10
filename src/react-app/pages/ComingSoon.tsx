import { Link } from 'react-router';
import { Helmet } from 'react-helmet-async';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import { ArrowLeft } from 'lucide-react';

export default function ComingSoonPage() {
  return (
    <>
      <Helmet>
        <title>Coming Soon | Tejas Desai Pittsburgh REALTOR®</title>
        <meta name="description" content="This page is under construction. Contact Tejas Desai for personalized real estate guidance in Pittsburgh's northern suburbs." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://www.tejasdesai.realtor/coming-soon" />
        <meta property="og:url" content="https://www.tejasdesai.realtor/coming-soon" />
        <meta property="og:title" content="Coming Soon | Tejas Desai Pittsburgh REALTOR®" />
        <meta property="og:description" content="This page is under construction." />
        <meta property="og:image" content="https://www.tejasdesai.realtor/tejas-headshot.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <Header />
      <main className="pt-32 pb-24">
        <div className="container-narrow text-center">
          <h1 className="text-display text-4xl md:text-5xl mb-6">Coming Soon</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-lg mx-auto">
            I'm building this page right now. In the meantime, let's connect directly
            so I can help you with your real estate goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary">Contact Tejas</Link>
            <Link to="/" className="btn-outline inline-flex items-center gap-2">
              <ArrowLeft size={16} /> Return Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}