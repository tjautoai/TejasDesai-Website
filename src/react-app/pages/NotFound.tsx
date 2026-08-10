import { Link } from 'react-router';
import { Helmet } from 'react-helmet-async';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Tejas Desai Pittsburgh REALTOR®</title>
        <meta name="description" content="The page you are looking for does not exist. Browse Pittsburgh real estate listings, neighborhood guides, or contact Tejas Desai for help." />
        <link rel="canonical" href="https://www.tejasdesai.realtor/404" />
        <meta property="og:url" content="https://www.tejasdesai.realtor/404" />
        <meta property="og:title" content="Page Not Found | Tejas Desai Pittsburgh REALTOR®" />
        <meta property="og:description" content="The page you are looking for does not exist." />
        <meta property="og:image" content="https://www.tejasdesai.realtor/tejas-headshot.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <Header />
      <main className="pt-32 pb-24">
        <div className="container-narrow text-center">
          <h1 className="text-display text-6xl md:text-8xl mb-4">404</h1>
          <p className="text-xl text-muted-foreground mb-8">Page not found</p>
          <p className="text-muted-foreground mb-12 max-w-md mx-auto">
            The page you are looking for might have been moved or does not exist yet.
            Let me help you find what you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="btn-primary">Return Home</Link>
            <Link to="/contact" className="btn-outline">Contact Tejas</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}