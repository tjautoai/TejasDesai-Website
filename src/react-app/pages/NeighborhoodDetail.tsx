import { useParams, Link } from 'react-router';
import { Helmet } from 'react-helmet-async';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import { neighborhoods } from '@/react-app/data/neighborhoods';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, GraduationCap, Home, MapPin } from 'lucide-react';

export default function NeighborhoodDetailPage() {
  const { id } = useParams<{ id: string }>();
  const neighborhood = neighborhoods.find((item) => item.id === id);

  if (!neighborhood) {
    return (
      <>
        <Header />
        <main className="pt-32 pb-24 text-center">
          <div className="container-narrow">
            <h1 className="text-display text-4xl mb-4">Neighborhood Not Found</h1>
            <p className="text-muted-foreground mb-8">The area you&apos;re looking for doesn&apos;t exist.</p>
            <Link to="/neighborhoods" className="btn-primary inline-flex items-center gap-2">
              <ArrowLeft size={18} /> Back to Neighborhoods
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const canonical = `https://www.tejasdesai.realtor/neighborhoods/${neighborhood.id}`;
  const title = `${neighborhood.name} Real Estate Guide | Tejas Desai REALTOR®`;
  const faqSchema = neighborhood.faqs.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: neighborhood.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      }
    : null;

  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description: neighborhood.metaDescription,
    url: canonical,
    about: {
      '@type': neighborhood.placeType,
      name: neighborhood.name,
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: neighborhood.county,
      },
    },
    isPartOf: {
      '@type': 'WebSite',
      name: 'Tejas Desai | Pittsburgh REALTOR®',
      url: 'https://www.tejasdesai.realtor/',
    },
  };

  const localPlaceSchema = {
    '@context': 'https://schema.org',
    '@type': neighborhood.placeType,
    name: neighborhood.name,
    description: neighborhood.metaDescription,
    containedInPlace: {
      '@type': 'AdministrativeArea',
      name: neighborhood.county,
    },
    subjectOf: canonical,
  };

  const relatedNeighborhoods = neighborhood.relatedAreas
    .map((slug) => neighborhoods.find((item) => item.id === slug))
    .filter(Boolean);

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={neighborhood.metaDescription} />
        <link rel="canonical" href={canonical} />
        <meta property="og:url" content={canonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={neighborhood.metaDescription} />
        <meta property="og:image" content={neighborhood.image.startsWith('http') ? neighborhood.image : `https://www.tejasdesai.realtor${neighborhood.image}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={neighborhood.metaDescription} />
        <script type="application/ld+json">{JSON.stringify(pageSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(localPlaceSchema)}</script>
        <script
          type="application/ld+json"
        >{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tejasdesai.realtor/' },
            { '@type': 'ListItem', position: 2, name: 'Neighborhoods', item: 'https://www.tejasdesai.realtor/neighborhoods' },
            { '@type': 'ListItem', position: 3, name: neighborhood.name, item: canonical },
          ],
        })}</script>
        {faqSchema ? <script type="application/ld+json">{JSON.stringify(faqSchema)}</script> : null}
      </Helmet>
      <Header />
      <main>
        <section className="relative h-[60vh] min-h-[420px] flex items-center">
          <div className="absolute inset-0 z-0">
            <img src={neighborhood.image} alt={neighborhood.imageAlt} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/55" />
          </div>
          <div className="container-narrow relative z-10 text-white">
            <Link to="/neighborhoods" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-white/70 hover:text-white mb-8">
              <ArrowLeft size={14} /> Back to Neighborhoods
            </Link>
            <p className="text-sm uppercase tracking-widest text-champagne mb-4">{neighborhood.tagline}</p>
            <h1 className="text-display text-5xl md:text-6xl lg:text-7xl mb-6">{neighborhood.name}</h1>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl whitespace-pre-line leading-relaxed">{neighborhood.description}</p>
          </div>
        </section>

        <section className="py-20">
          <div className="container-narrow">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] gap-16">
              <div className="space-y-16">
                <ContentSection title="Community overview" items={neighborhood.overview} />
                <ContentSection title="Housing character" items={neighborhood.housingCharacter} />
                <ContentSection title="School context" items={neighborhood.schoolContext} />
                <ContentSection title="Commute and location context" items={neighborhood.commuteContext} />
                <ContentSection title="Lifestyle considerations" items={neighborhood.lifestyleConsiderations} />
                <ContentSection title="Buyer considerations" items={neighborhood.buyerConsiderations} />
                <ContentSection title="Seller considerations" items={neighborhood.sellerConsiderations} />
                <ContentSection title="Relocation considerations" items={neighborhood.relocationConsiderations} />
                <AmenitySection amenities={neighborhood.amenities} highlights={neighborhood.highlights} />
                <FaqSection faqs={neighborhood.faqs} />
                <RelatedAreasSection relatedNeighborhoods={relatedNeighborhoods} />
              </div>

              <aside className="space-y-6 lg:sticky lg:top-28 self-start">
                <div className="bg-secondary border border-black/5 p-8">
                  <h2 className="text-display text-2xl mb-6">Quick local view</h2>
                  <SidebarStat icon={Home} label="Housing snapshot" value={neighborhood.housingSnapshot} />
                  <SidebarStat icon={GraduationCap} label="School context" value={neighborhood.schools} />
                  <SidebarStat icon={Clock} label="Typical commute" value={neighborhood.commuteToDowntown} />
                  <SidebarStat icon={MapPin} label="County" value={neighborhood.county} />
                </div>

                <div className="bg-black text-white p-8">
                  <p className="text-sm uppercase tracking-widest text-white/60 mb-3">Next steps</p>
                  <h2 className="text-display text-3xl mb-4">Want help narrowing the map?</h2>
                  <p className="text-white/70 mb-6">
                    I&apos;ll help you compare this area with the nearby alternatives that match your priorities.
                  </p>
                  <div className="flex flex-col gap-3">
                    <Link to="/buy" className="inline-flex items-center justify-center gap-2 bg-white text-black px-6 py-3 text-sm uppercase tracking-widest hover:bg-champagne transition-colors">
                      Start the buying process <ArrowRight size={16} />
                    </Link>
                    <Link to="/relocation" className="inline-flex items-center justify-center gap-2 border border-white text-white px-6 py-3 text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
                      Relocation guide
                    </Link>
                    <Link to="/listings" className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-6 py-3 text-sm uppercase tracking-widest hover:border-white transition-colors">
                      Browse listings
                    </Link>
                    <Link to="/home-valuation" className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-6 py-3 text-sm uppercase tracking-widest hover:border-white transition-colors">
                      Home valuation / seller path
                    </Link>
                    <Link to="/contact" className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-6 py-3 text-sm uppercase tracking-widest hover:border-white transition-colors">
                      Schedule a consultation
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function ContentSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="text-display text-3xl md:text-4xl mb-6">{title}</h2>
      <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
        {items.map((item) => (
          <div key={item} className="flex items-start gap-4">
            <CheckCircle2 size={20} className="text-champagne flex-shrink-0 mt-1" />
            <p>{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AmenitySection({ amenities, highlights }: { amenities: string[]; highlights: string[] }) {
  return (
    <section>
      <h2 className="text-display text-3xl md:text-4xl mb-6">Nearby amenities and local highlights</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {highlights.map((item) => (
          <div key={item} className="border border-black/10 p-5 bg-secondary text-sm uppercase tracking-widest">
            {item}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        {amenities.map((item) => (
          <span key={item} className="px-4 py-2 bg-black text-white text-xs uppercase tracking-widest">
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

function FaqSection({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <section>
      <h2 className="text-display text-3xl md:text-4xl mb-6">Direct answers buyers actually ask</h2>
      <div className="space-y-4">
        {faqs.map((faq) => (
          <details key={faq.question} className="group border border-black/10 bg-secondary px-6 py-5">
            <summary className="cursor-pointer list-none pr-8 text-lg font-medium">{faq.question}</summary>
            <p className="mt-4 text-muted-foreground leading-relaxed">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function RelatedAreasSection({ relatedNeighborhoods }: { relatedNeighborhoods: Array<any> }) {
  if (!relatedNeighborhoods.length) {
    return null;
  }

  return (
    <section>
      <h2 className="text-display text-3xl md:text-4xl mb-6">Compare nearby areas</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {relatedNeighborhoods.map((area) => (
          <Link key={area.id} to={`/neighborhoods/${area.id}`} className="group border border-black/10 p-6 hover:border-black transition-colors">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-2">Related guide</p>
            <h3 className="text-2xl font-medium mb-3 group-hover:text-champagne transition-colors">{area.name}</h3>
            <p className="text-muted-foreground leading-relaxed">{area.metaDescription}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function SidebarStat({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4 py-4 border-b border-black/10 last:border-b-0">
      <div className="w-10 h-10 border border-black/10 flex items-center justify-center shrink-0">
        <Icon size={18} className="text-champagne" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">{label}</p>
        <p className="text-sm leading-relaxed">{value}</p>
      </div>
    </div>
  );
}
