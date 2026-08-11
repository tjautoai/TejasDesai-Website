import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router';
import { Helmet } from 'react-helmet-async';
import { Calculator, TrendingUp, Home, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import Layout from '@/react-app/components/Layout';

function PageHero() {
  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2832')`,
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 container-narrow w-full">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-widest text-white/70 mb-4">Free Home Valuation</p>
          <h1 className="text-display text-5xl md:text-6xl lg:text-7xl text-white mb-6">
            What's Your Home Worth?
          </h1>
          <p className="text-xl text-white/80 mb-8">
            Discover the true value of your home with a complimentary, no-obligation market analysis. 
            Whether you're in Wexford, Cranberry Township, or the North Hills, I'll give you a clear 
            picture of what your home is worth in today's market.
          </p>
          <a href="#valuation" className="btn-primary inline-block">
            Get Your Free Valuation
          </a>
        </div>
      </div>
    </section>
  );
}

function WhyValueMattersSection() {
  const reasons = [
    {
      icon: Calculator,
      title: 'Accurate Pricing Strategy',
      description: 'Pricing your home correctly from day one attracts serious buyers and maximizes your sale price. My data-driven approach uses recent comparable sales and current market conditions to find the sweet spot.',
    },
    {
      icon: TrendingUp,
      title: 'Understand Market Trends',
      description: 'The Pittsburgh northern suburbs market is dynamic. Whether you\'re in Wexford\'s sought-after school district or Cranberry Township\'s growing community, knowing local trends is essential for smart decisions.',
    },
    {
      icon: Home,
      title: 'Plan Your Next Move',
      description: 'Your home\'s value determines your buying power. A professional valuation helps you understand your equity position and plan your next purchase with confidence.',
    },
    {
      icon: MapPin,
      title: 'Negotiation Leverage',
      description: 'Whether buying or selling, knowing the true market value of a property gives you the upper hand at the negotiation table. Don\'t leave money on the table — come in prepared.',
    },
  ];

  return (
    <section className="py-24 bg-secondary">
      <div className="container-narrow">
        <div className="max-w-2xl mb-16">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Why It Matters</p>
          <h2 className="text-display text-4xl md:text-5xl mb-6">Know Your Home's True Value</h2>
          <p className="text-lg text-muted-foreground">
            Whether you're preparing to sell, considering a refinance, or just curious about 
            your home's current market value, an accurate valuation is the foundation of every 
            smart real estate decision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {reasons.map((reason, index) => (
            <div key={index} className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 border border-black/20 flex items-center justify-center">
                <reason.icon size={24} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-xl font-medium mb-2">{reason.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ValuationFormSection() {
  const [formData, setFormData] = useState({
    address: '',
    city: '',
    bedrooms: '',
    bathrooms: '',
    squareFeet: '',
    condition: '',
    name: '',
    email: '',
    phone: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/mzdyeary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, source: 'Home Valuation Page' }),
      });

      if (response.ok) {
        setSubmitted(true);
      }
    } catch (error) {
      console.error('Valuation submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const successRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (submitted && successRef.current) {
      successRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [submitted]);

  if (submitted) {
    return (
      <section id="valuation" className="py-24 bg-secondary" ref={successRef}>
        <div className="container-narrow">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 border border-champagne flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 size={40} className="text-champagne" />
            </div>
            <h2 className="text-display text-4xl md:text-5xl mb-6">Thank You!</h2>
            <p className="text-lg text-muted-foreground mb-8">
              I've received your home valuation request for your{' '}
              {formData.city ? `${formData.city} ` : ''}
              home and will prepare a comprehensive market analysis. Expect to hear from me 
              within 24 hours with your personalized valuation report.
            </p>
            <Link to="/" className="btn-primary inline-block">
              Return Home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="valuation" className="py-24 bg-secondary">
      <div className="container-narrow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Free Service</p>
            <h2 className="text-display text-4xl md:text-5xl mb-6">Get Your Free Home Valuation</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Fill out the form and I'll prepare a comprehensive market analysis for your home. 
              I'll provide comparable sales, current market trends in your area, and a realistic 
              price range — all with no obligation.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <CheckCircle2 size={20} className="text-champagne flex-shrink-0 mt-1" />
                <div>
                  <p className="font-medium">Comprehensive Market Analysis</p>
                  <p className="text-sm text-muted-foreground">Recent sales, active listings, and market trends in your area</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 size={20} className="text-champagne flex-shrink-0 mt-1" />
                <div>
                  <p className="font-medium">Personalized Pricing Strategy</p>
                  <p className="text-sm text-muted-foreground">Recommendations tailored to your goals and timeline</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 size={20} className="text-champagne flex-shrink-0 mt-1" />
                <div>
                  <p className="font-medium">Local Expertise</p>
                  <p className="text-sm text-muted-foreground">Deep knowledge of Wexford, Cranberry Township, North Hills, and surrounding communities</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 size={20} className="text-champagne flex-shrink-0 mt-1" />
                <div>
                  <p className="font-medium">No Obligation</p>
                  <p className="text-sm text-muted-foreground">Just valuable information to help you make informed decisions about your home</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-black/10 p-8 lg:p-10">
            <form onSubmit={handleSubmit} className="space-y-6" id="home-valuation-form" data-analytics-form="realtor_home_valuation_form" data-analytics-event="realtor_home_valuation_submit">
              <div>
                <label className="block text-sm font-medium mb-2">Property Address *</label>
                <input
                  type="text"
                  name="address"
                  required
                  placeholder="123 Main Street"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-black/20 focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">City *</label>
                <select
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-black/20 focus:outline-none focus:border-black bg-white"
                >
                  <option value="">Select your city</option>
                  <option value="Wexford">Wexford</option>
                  <option value="Cranberry Township">Cranberry Township</option>
                  <option value="Warrendale">Warrendale</option>
                  <option value="Gibsonia">Gibsonia</option>
                  <option value="Marshall Township">Marshall Township</option>
                  <option value="Sewickley">Sewickley</option>
                  <option value="North Hills">North Hills</option>
                  <option value="McCandless">McCandless</option>
                  <option value="Pittsburgh">Pittsburgh</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Beds</label>
                  <select
                    name="bedrooms"
                    value={formData.bedrooms}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-black/20 focus:outline-none focus:border-black bg-white"
                  >
                    <option value="">-</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6+">6+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Baths</label>
                  <select
                    name="bathrooms"
                    value={formData.bathrooms}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-black/20 focus:outline-none focus:border-black bg-white"
                  >
                    <option value="">-</option>
                    <option value="1">1</option>
                    <option value="1.5">1.5</option>
                    <option value="2">2</option>
                    <option value="2.5">2.5</option>
                    <option value="3">3</option>
                    <option value="3.5">3.5</option>
                    <option value="4+">4+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Sq Ft</label>
                  <input
                    type="text"
                    name="squareFeet"
                    placeholder="2,000"
                    value={formData.squareFeet}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-black/20 focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Home Condition</label>
                <select
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-black/20 focus:outline-none focus:border-black bg-white"
                >
                  <option value="">Select condition</option>
                  <option value="Excellent">Excellent — Move-in ready, updated</option>
                  <option value="Good">Good — Well maintained, minor updates needed</option>
                  <option value="Fair">Fair — Needs some work</option>
                  <option value="Needs Work">Needs significant renovation</option>
                </select>
              </div>

              <div className="border-t border-black/10 pt-6">
                <p className="text-sm font-medium mb-4">Your Contact Information</p>
                <div className="space-y-4">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-black/20 focus:outline-none focus:border-black"
                  />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-black/20 focus:outline-none focus:border-black"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-black/20 focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full disabled:opacity-50" data-analytics-event="realtor_home_valuation_submit"
              >
                {isSubmitting ? 'Sending...' : 'Request My Free Valuation'}
              </button>

              <p className="text-xs text-muted-foreground text-center">
                Your information is confidential and will never be shared or sold.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function MarketInsightsSection() {
  const stats = [
    {
      value: '$425K',
      label: 'Median Home Value',
      description: 'Median home value in Pittsburgh northern suburbs (Wexford, Cranberry, North Hills area)',
    },
    {
      value: '7–14',
      label: 'Days on Market',
      description: 'Well-priced homes in our area are selling quickly — often within two weeks',
    },
    {
      value: '97%',
      label: 'List-to-Sale Ratio',
      description: 'Homes priced correctly are selling at or very near asking price in today\'s market',
    },
    {
      value: '12%',
      label: 'Year-over-Year Appreciation',
      description: 'Home values in the northern Pittsburgh suburbs have shown strong growth',
    },
  ];

  return (
    <section className="py-24">
      <div className="container-narrow">
        <div className="max-w-2xl mb-16">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Market Insights</p>
          <h2 className="text-display text-4xl md:text-5xl mb-6">Pittsburgh Northern Suburbs Market</h2>
          <p className="text-lg text-muted-foreground">
            The Pittsburgh northern suburbs continue to be one of the region's most desirable 
            areas for homebuyers. Here's what the current market looks like for homeowners in 
            Wexford, Cranberry Township, North Hills, and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-8 border border-black/10">
              <div className="text-4xl md:text-5xl font-bold text-champagne mb-2">{stat.value}</div>
              <div className="text-sm uppercase tracking-widest text-muted-foreground mb-3">{stat.label}</div>
              <p className="text-sm text-muted-foreground leading-relaxed">{stat.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            *Data reflects approximate market conditions for Pittsburgh's northern suburbs. 
            Your home's value may vary based on condition, location, and recent sales in your specific neighborhood.
          </p>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    {
      question: 'How is my home value determined?',
      answer: 'I perform a Comparative Market Analysis (CMA) by reviewing recent sales of similar homes in your neighborhood, analyzing current active listings, and considering market trends. Key factors include your home\'s location, size, condition, upgrades, and lot features relative to comparable properties that have recently sold.',
    },
    {
      question: 'How long does the valuation process take?',
      answer: 'A preliminary estimate can be provided within 24–48 hours. A full, detailed CMA with comparable sales data and pricing recommendations typically takes 3–5 business days, depending on the complexity of your property and the availability of recent comparable sales in your area.',
    },
    {
      question: 'Is there any cost or obligation?',
      answer: 'No — my home valuation service is completely free and comes with no obligation whatsoever. Whether you\'re planning to sell in the next week or the next year, I\'m happy to provide you with the information you need to make informed decisions about your property.',
    },
    {
      question: 'What areas do you serve?',
      answer: 'I specialize in Pittsburgh\'s northern suburbs including Wexford, Cranberry Township, Sewickley, North Hills, McCandless, and the surrounding communities. With deep local knowledge of these neighborhoods, school districts, and market dynamics, I can provide accurate valuations specific to your area.',
    },
    {
      question: 'How accurate is an online home valuation vs. an in-person CMA?',
      answer: 'Online estimators like Zillow\'s Zestimate can give you a ballpark figure, but they often miss key details about your home\'s condition, upgrades, and unique features. An in-person CMA accounts for these nuances and provides a much more accurate picture of your home\'s true market value.',
    },
  ];

  return (
    <section className="py-24 bg-secondary">
      <div className="container-narrow">
        <div className="max-w-2xl mb-16">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">FAQ</p>
          <h2 className="text-display text-4xl md:text-5xl mb-6">Home Valuation Questions</h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about how I determine your home's value in today's 
            Pittsburgh market.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <details key={index} className="group border border-black/10 bg-white">
              <summary className="flex items-center justify-between px-6 py-5 cursor-pointer list-none">
                <span className="text-lg font-medium pr-4">{faq.question}</span>
                <ArrowRight size={20} className="flex-shrink-0 text-champagne transition-transform group-open:rotate-90" strokeWidth={1.5} />
              </summary>
              <div className="px-6 pb-6">
                <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-black text-white">
      <div className="container-narrow">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-display text-4xl md:text-5xl mb-6">Ready to Discover Your Home's Value?</h2>
          <p className="text-xl text-white/70 mb-10">
            Whether you're planning to sell, refinance, or just want to know 
            "what is my home worth in North Hills?" — I'm here to help. 
            Get your free, no-obligation valuation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#valuation" className="btn-primary">
              Get Your Free Valuation
            </a>
            <Link to="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-black">
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomeValuationPage() {
  return (
    <Layout>
      <Helmet>
        <title>Home Value in Pittsburgh Northern Suburbs | Tejas Desai REALTOR</title>
        <meta name="description" content="Get a free home valuation for your Wexford, Cranberry Township, or North Hills home. Tejas Desai provides a comprehensive market analysis with comparable sales and pricing strategy." />
        <link rel="canonical" href="https://www.tejasdesai.realtor/home-valuation" />
        <meta property="og:url" content="https://www.tejasdesai.realtor/home-valuation" />
        <meta property="og:title" content="Home Value in Pittsburgh Northern Suburbs | Tejas Desai REALTOR" />
        <meta property="og:description" content="Get a free home valuation for your Wexford, Cranberry Township, or North Hills home. Tejas Desai provides a comprehensive market analysis with comparable sales and pricing strategy." />
        <meta property="og:image" content="https://www.tejasdesai.realtor/tejas-headshot.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Home Value in Pittsburgh Northern Suburbs | Tejas Desai REALTOR" />
        <meta name="twitter:description" content="Get a free home valuation for your Wexford, Cranberry Township, or North Hills home. Tejas Desai provides a comprehensive market analysis with comparable sales and pricing strategy." />
      </Helmet>
      <PageHero />
      <WhyValueMattersSection />
      <ValuationFormSection />
      <MarketInsightsSection />
      <FAQSection />
      <CTASection />
    </Layout>
  );
}
