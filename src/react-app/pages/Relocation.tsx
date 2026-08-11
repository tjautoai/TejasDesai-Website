import { Link } from 'react-router';
import { Helmet } from 'react-helmet-async';
import { MapPin, GraduationCap, Clock, Home, ArrowRight, CheckCircle2 } from 'lucide-react';
import Layout from '@/react-app/components/Layout';
import { neighborhoods } from '@/react-app/data/neighborhoods';

/* ------------------------------------------------------------------ */
/*  Data                                                              */
/* ------------------------------------------------------------------ */

const relocationNeighborhoods = ['wexford', 'cranberry-township', 'sewickley']
  .map((id) => neighborhoods.find((n) => n.id === id))
  .filter(Boolean) as typeof neighborhoods;

const reasons = [
  {
    icon: GraduationCap,
    title: 'Top-Ranked Schools',
    description:
      'Many north suburban buyers compare districts such as North Allegheny, Pine-Richland, Seneca Valley, and Quaker Valley while narrowing the map. Exact school assignment should always be confirmed by address.',
  },
  {
    icon: Clock,
    title: 'Shorter Commutes',
    description:
      'Most northern suburbs offer 20–35 minute commutes to downtown Pittsburgh via I-79, I-279, and Route 65.',
  },
  {
    icon: Home,
    title: 'Family-Friendly Communities',
    description:
      'Safe neighborhoods with award-winning parks, miles of trails, and family-oriented events year-round.',
  },
  {
    icon: MapPin,
    title: 'Small-Town Feel, Big-City Access',
    description:
      'Walkable villages, independent shops, and farmers markets — all within 20 minutes of Pittsburgh\'s cultural district.',
  },
];

const steps = [
  {
    step: '01',
    title: 'Get to Know You',
    description:
      'We start with a no-pressure conversation about your lifestyle, priorities, budget, and timeline. Every family is different — your relocation plan should be too.',
  },
  {
    step: '02',
    title: 'Neighborhood Match',
    description:
      'Using your criteria, I curate a shortlist of communities that fit. School ratings, commute times, walkability, and home values — all factored in before you visit.',
  },
  {
    step: '03',
    title: 'Virtual & Hybrid Tours',
    description:
      'Not local yet? No problem. I offer live video walkthroughs, detailed neighborhood tours, and hybrid showing options so you can explore from anywhere.',
  },
  {
    step: '04',
    title: 'Smooth Move-In',
    description:
      'From offer to closing, I advocate for you every step of the way. I also connect you with trusted movers, inspectors, and local services so your transition is seamless.',
  },
];

/* ------------------------------------------------------------------ */
/*  Sections                                                          */
/* ------------------------------------------------------------------ */

function HeroSection() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://019d8ad9-e6ae-7459-8e0a-ce92ce434810.mochausercontent.com/pittsburgh-skyline.png')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 container-narrow w-full">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-widest text-champagne mb-4 animate-fade-in">
            Relocating to Pittsburgh
          </p>
          <h1 className="text-display text-5xl md:text-6xl lg:text-7xl text-white mb-6 animate-fade-in">
            Moving to Pittsburgh?{' '}
            <span className="text-champagne">Let's Find Your Perfect Neighborhood</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-10 font-light animate-fade-in max-w-2xl leading-relaxed">
            Relocating to a new city is one of life's biggest decisions.
            I'll help you navigate Pittsburgh's northern suburbs — from Wexford
            and Cranberry Township to North Hills and Gibsonia — so you find the right home
            in the right community, without the stress.
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 animate-fade-in"
            style={{ animationDelay: '0.4s' }}
          >
            <Link to="/contact" className="btn-primary text-center" id="relocation-cta" data-analytics-event="realtor_relocation_cta">
              Start Your Relocation
            </Link>
            <Link
              to="/neighborhoods"
              className="btn-outline text-center border-white text-white hover:bg-white hover:text-black"
            >
              Explore Neighborhoods
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}

function WhyPittsburghSection() {
  return (
    <section className="py-24 bg-secondary">
      <div className="container-narrow">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-2">
            Why Pittsburgh's Northern Suburbs
          </p>
          <h2 className="text-display text-4xl md:text-5xl">
            More Than a Move — It's a Lifestyle Upgrade
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {reasons.map((reason, index) => (
            <div key={index} className="flex gap-5">
              <div className="flex-shrink-0 w-12 h-12 border border-black/20 flex items-center justify-center">
                <reason.icon size={22} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-lg font-medium mb-2">{reason.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NeighborhoodPreviewsSection() {
  return (
    <section className="py-24">
      <div className="container-narrow">
        <div className="flex justify-between items-end mb-12">
          <div>
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-2">
              Top Relocation Destinations
            </p>
            <h2 className="text-display text-4xl md:text-5xl">
              Find Your Community
            </h2>
          </div>
          <Link
            to="/neighborhoods"
            className="hidden md:flex items-center gap-2 text-sm font-medium hover:gap-4 transition-all"
          >
            View All Areas <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relocationNeighborhoods.map((neighborhood) => (
            <Link
              key={neighborhood.id}
              to={`/neighborhoods/${neighborhood.id}`}
              className="group block"
            >
              <div className="aspect-[4/3] overflow-hidden mb-5">
                <img
                  src={neighborhood.image}
                  alt={neighborhood.name}
                  className="w-full h-full object-cover img-editorial group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-2xl font-medium mb-4">{neighborhood.name}</h3>

              <div className="space-y-3 mb-5">
                <div className="flex items-center gap-3">
                  <Home size={16} className="text-champagne flex-shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">
                      Housing Snapshot
                    </p>
                    <p className="font-medium text-sm">{neighborhood.housingSnapshot}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <GraduationCap size={16} className="text-champagne flex-shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">
                      School District
                    </p>
                    <p className="font-medium text-sm">{neighborhood.schools}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-champagne flex-shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">
                      Commute
                    </p>
                    <p className="font-medium">{neighborhood.commuteToDowntown}</p>
                  </div>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:gap-4 transition-all">
                Explore {neighborhood.name} <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-12 md:hidden">
          <Link
            to="/neighborhoods"
            className="flex items-center justify-center gap-2 btn-outline w-full"
          >
            View All Areas <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function RelocationStepsSection() {
  return (
    <section className="py-24 bg-secondary">
      <div className="container-narrow">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-2">
            How It Works
          </p>
          <h2 className="text-display text-4xl md:text-5xl">
            Your Relocation Roadmap
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-4">
            A proven 4-step process designed to make your move to Pittsburgh
            feel guided, not overwhelming.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Step number */}
              <div className="text-5xl font-light text-champagne/30 mb-4">
                {step.step}
              </div>
              <h3 className="text-xl font-medium mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustSection() {
  return (
    <section className="py-24">
      <div className="container-narrow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="aspect-[4/5] overflow-hidden">
            <img
              src="/tejas-headshot.jpg"
              alt="Tejas Desai — Pittsburgh REALTOR®"
              className="w-full h-full object-cover img-editorial"
            />
          </div>
          <div>
            <p className="text-sm uppercase tracking-widest text-champagne mb-4">
              I've Been Where You Are
            </p>
            <h2 className="text-display text-4xl md:text-5xl mb-6">
              A Relocation Story You Can Trust
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I moved my own family to Pittsburgh in 2022. We didn't know a soul
              in the city. We had to figure out school districts, commute times,
              and which neighborhoods fit our lifestyle — all while navigating a
              competitive market in a city we barely knew.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              That experience changed everything about how I practice real estate.
              I don't just sell homes — I help relocating households compare neighborhoods with confidence.
              I know what it feels like to be overwhelmed by choices, and I know
              what it takes to find the right fit. Every relocation client gets
              the same care, patience, and market knowledge I wish I'd had when
              we made our move.
            </p>
            <div className="flex items-center gap-3 mb-8">
              <CheckCircle2 size={20} className="text-champagne" />
              <span className="font-medium">Relocated my own family to Pittsburgh — I get it</span>
            </div>
            <Link to="/about" className="btn-primary inline-block">
              Meet Tejas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-black text-white">
      <div className="container-narrow text-center">
        <h2 className="text-display text-4xl md:text-5xl mb-6">
          Ready to Start Your<br />Pittsburgh Relocation?
        </h2>
        <p className="text-lg text-white/70 max-w-2xl mx-auto mb-10">
          Whether you're moving next month or next year, the best time to start
          exploring is today. Let's talk about what you're looking for — no
          pressure, no obligation.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-4 text-sm uppercase tracking-widest hover:bg-champagne transition-colors"
          >
            Get Your Relocation Guide
          </Link>
          <Link
            to="/neighborhoods"
            className="inline-flex items-center justify-center gap-2 border border-white text-white px-8 py-4 text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
          >
            Explore Neighborhoods <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */

export default function RelocationPage() {
  return (
    <Layout>
      <Helmet>
        <title>Relocating to Pittsburgh Northern Suburbs | Tejas Desai REALTOR</title>
        <meta
          name="description"
          content="Planning a move to Pittsburgh's northern suburbs? Tejas Desai helps relocating buyers compare Wexford, Cranberry Township, North Hills, and nearby communities with a practical relocation guide."
        />
        <link rel="canonical" href="https://www.tejasdesai.realtor/relocation" />
        <meta property="og:url" content="https://www.tejasdesai.realtor/relocation" />
        <meta
          property="og:title"
          content="Relocating to Pittsburgh Northern Suburbs | Tejas Desai REALTOR"
        />
        <meta
          property="og:description"
          content="Planning a move to Pittsburgh's northern suburbs? Tejas Desai helps relocating buyers compare Wexford, Cranberry Township, North Hills, and nearby communities with a practical relocation guide."
        />
        <meta
          property="og:image"
          content="https://www.tejasdesai.realtor/tejas-headshot.jpg"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Relocating to Pittsburgh Northern Suburbs | Tejas Desai REALTOR"
        />
        <meta
          name="twitter:description"
          content="Planning a move to Pittsburgh's northern suburbs? Tejas Desai helps relocating buyers compare Wexford, Cranberry Township, North Hills, and nearby communities with a practical relocation guide."
        />
      </Helmet>

      <HeroSection />
      <WhyPittsburghSection />
      <NeighborhoodPreviewsSection />
      <RelocationStepsSection />
      <TrustSection />
      <CTASection />
    </Layout>
  );
}