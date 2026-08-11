import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import { ArrowRight, Clock, GraduationCap, Home } from 'lucide-react';
import { neighborhoods } from '@/react-app/data/neighborhoods';

const priorityNeighborhoods = neighborhoods.filter((item) => item.priority);
const legacyNeighborhoods = neighborhoods.filter((item) => !item.priority);

export default function NeighborhoodsPage() {
  return (
    <>
      <Helmet>
        <title>Pittsburgh Northern Suburbs Neighborhood Guides | Tejas Desai REALTOR®</title>
        <meta name="description" content="Explore neighborhood guides for Wexford, Cranberry Township, Warrendale, Gibsonia, Marshall Township, North Hills, and other north-of-Pittsburgh communities with Tejas Desai." />
        <link rel="canonical" href="https://www.tejasdesai.realtor/neighborhoods" />
        <meta property="og:url" content="https://www.tejasdesai.realtor/neighborhoods" />
        <meta property="og:title" content="Pittsburgh Northern Suburbs Neighborhood Guides | Tejas Desai REALTOR®" />
        <meta property="og:description" content="Explore neighborhood guides for Wexford, Cranberry Township, Warrendale, Gibsonia, Marshall Township, North Hills, and other north-of-Pittsburgh communities with Tejas Desai." />
        <meta property="og:image" content="https://www.tejasdesai.realtor/tejas-headshot.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Pittsburgh Northern Suburbs Neighborhood Guides | Tejas Desai REALTOR®" />
        <meta name="twitter:description" content="Explore neighborhood guides for Wexford, Cranberry Township, Warrendale, Gibsonia, Marshall Township, North Hills, and other north-of-Pittsburgh communities with Tejas Desai." />
      </Helmet>
      <Header />
      <main>
        <HeroSection />
        <NeighborhoodGrid
          title="Priority suburb guides"
          copy="These are the six local authority pages most aligned with current north suburban search demand and relocation decisions."
          items={priorityNeighborhoods}
        />
        <NeighborhoodGrid
          title="Additional area guides"
          copy="These existing guides remain available as supporting comparison pages inside the broader north-of-Pittsburgh search system."
          items={legacyNeighborhoods}
        />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

function HeroSection() {
  return (
    <section className="pt-32 pb-16 bg-secondary">
      <div className="container-narrow">
        <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Neighborhoods</p>
        <h1 className="text-display text-5xl md:text-6xl mb-6">
          Pittsburgh Northern Suburbs,
          <br />
          Mapped for Real Buyers
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl whitespace-pre-line">
          Use these guides to compare housing style, commute patterns, school-search context, lifestyle fit, and relocation tradeoffs across the north suburban Pittsburgh market.
        </p>
      </div>
    </section>
  );
}

function NeighborhoodGrid({ title, copy, items }: { title: string; copy: string; items: typeof neighborhoods }) {
  if (!items.length) {
    return null;
  }

  return (
    <section className="py-24">
      <div className="container-narrow">
        <div className="max-w-3xl mb-12">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">Neighborhood guide collection</p>
          <h2 className="text-display text-4xl md:text-5xl mb-4">{title}</h2>
          <p className="text-lg text-muted-foreground">{copy}</p>
        </div>
        <div className="space-y-16">
          {items.map((neighborhood, index) => (
            <NeighborhoodCard key={neighborhood.id} neighborhood={neighborhood} reverse={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function NeighborhoodCard({ neighborhood, reverse }: { neighborhood: typeof neighborhoods[number]; reverse: boolean }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div className={reverse ? 'lg:order-2' : ''}>
        <div className="aspect-[4/3] overflow-hidden">
          <img src={neighborhood.image} alt={neighborhood.imageAlt} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
        </div>
      </div>

      <div className={reverse ? 'lg:order-1' : ''}>
        <p className="text-sm uppercase tracking-widest text-champagne mb-2">{neighborhood.tagline}</p>
        <h3 className="text-display text-4xl mb-4">{neighborhood.name}</h3>
        <p className="text-muted-foreground mb-6 leading-relaxed whitespace-pre-line">{neighborhood.description}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <InfoItem icon={Home} label="Housing snapshot" value={neighborhood.housingSnapshot} />
          <InfoItem icon={GraduationCap} label="School context" value={neighborhood.schools} />
          <InfoItem icon={Clock} label="Typical commute" value={neighborhood.commuteToDowntown} />
          <InfoItem icon={Home} label="Highlights" value={neighborhood.highlights.join(' / ')} />
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {neighborhood.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 bg-secondary text-[11px] uppercase tracking-wider font-medium">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-4">
          <Link to={`/neighborhoods/${neighborhood.id}`} className="btn-primary inline-flex items-center gap-2">
            Read full guide <ArrowRight size={18} />
          </Link>
          <Link to="/contact" className="btn-outline inline-flex items-center gap-2">
            Ask about this area
          </Link>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <Icon size={18} className="text-champagne flex-shrink-0 mt-1" />
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
        <p className="font-medium text-sm leading-relaxed">{value}</p>
      </div>
    </div>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-black text-white">
      <div className="container-narrow text-center">
        <h2 className="text-display text-4xl md:text-5xl mb-6">
          Want Help Comparing Wexford, Cranberry,
          <br />
          Gibsonia, Marshall, or the North Hills?
        </h2>
        <p className="text-lg text-white/70 max-w-3xl mx-auto mb-10 whitespace-pre-line">
          I&apos;ll help you compare the actual tradeoffs, not just the headlines. School-search context, commute rhythm, housing style, and what tends to fit your priorities all matter.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/buy" className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-4 text-sm uppercase tracking-widest hover:bg-champagne transition-colors">
            Start your home search
          </Link>
          <Link to="/relocation" className="inline-flex items-center justify-center gap-2 border border-white text-white px-8 py-4 text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
            Relocation guide
          </Link>
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-8 py-4 text-sm uppercase tracking-widest hover:border-white transition-colors">
            Schedule a consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
