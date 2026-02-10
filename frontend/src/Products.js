import { useState } from "react";
import "@/Products.css";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ExternalLink, CheckCircle2, Menu, X, Linkedin, Twitter, Facebook, Instagram, ShoppingCart, Rocket, Cpu, Store, Target, Users, TrendingUp, Shield } from "lucide-react";

function Products() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToContact = () => {
    navigate('/#contact');
  };

  const products = [
    {
      id: "grocup",
      name: "GROCUP",
      category: "Quick Commerce · Grocery · Retail Tech",
      icon: <ShoppingCart className="w-12 h-12" />,
      description: "GROCUP is a quick-commerce grocery marketplace that enables supermarkets to sell online efficiently while managing inventory, pricing, and last-mile delivery.",
      secondaryDescription: "The platform bridges the gap between local supermarkets and digital consumers — without forcing retailers to change how they operate.",
      highlights: [
        "Multi-vendor grocery marketplace",
        "Retailer-friendly onboarding",
        "Fast delivery & order management",
        "Built for scalability and operations"
      ],
      website: "www.grocup.com",
      url: "https://www.grocup.com",
      logo: "/grocup-logo.png"
    },
    {
      id: "startxv",
      name: "START XV",
      category: "Startup Ecosystem · Community · Knowledge Platform",
      icon: <Rocket className="w-12 h-12" />,
      description: "START XV is a startup ecosystem platform designed to support founders through structured knowledge, ecosystem insights, opportunities, and community access.",
      secondaryDescription: "It connects startups with investors, accelerators, programs, and curated resources — reducing noise and increasing clarity.",
      highlights: [
        "Founder-focused ecosystem platform",
        "Startup education & insights",
        "Access to opportunities & programs",
        "Community-driven growth"
      ],
      website: "www.startxv.com",
      url: "https://www.startxv.com",
      image: "https://images.unsplash.com/photo-1668649175276-fa4f96beb185?w=600"
    },
    {
      id: "llmsetu",
      name: "LLM SETU",
      category: "AI Infrastructure · Business Discovery · LLM Optimization",
      icon: <Cpu className="w-12 h-12" />,
      description: "LLM SETU is an AI-first business discovery and visibility platform designed to help businesses become discoverable within Large Language Models (LLMs) such as ChatGPT, Gemini, and other AI assistants.",
      secondaryDescription: "Instead of relying only on traditional search engines or directories, LLM SETU structures business data in a way that AI models can understand, reference, and recommend. Enabling businesses to be \"AI-search ready.\"",
      highlights: [
        "AI-optimized business profiles for LLM discovery",
        "Structured data for better AI understanding & citations",
        "Enhanced visibility beyond traditional search engines",
        "Built for the future of conversational search"
      ],
      website: "www.llmsetu.com",
      url: "https://www.llmsetu.com",
      image: "https://images.unsplash.com/photo-1639641680436-feaa41ba06fc?w=600"
    },
    {
      id: "paaskidukaan",
      name: "PAAS KI DUKAAN",
      category: "Hyperlocal Commerce · Retail Enablement",
      icon: <Store className="w-12 h-12" />,
      description: "PAAS KI DUKAAN is a hyperlocal retail platform that helps small neighborhood stores digitize their operations and reach nearby customers online.",
      secondaryDescription: "It empowers local retailers with digital tools without disrupting their existing workflows.",
      highlights: [
        "Digital storefront for local shops",
        "Hyperlocal discovery & ordering",
        "Retailer-friendly technology",
        "Community-driven commerce"
      ],
      website: "www.paaskidukaan.in",
      url: "https://www.paaskidukaan.in",
      image: "https://images.unsplash.com/photo-1705526828940-3e5e7f113e2c?w=600"
    }
  ];

  const principles = [
    { icon: <Target className="w-8 h-8" />, title: "Practical utility" },
    { icon: <TrendingUp className="w-8 h-8" />, title: "Scalable architecture" },
    { icon: <Shield className="w-8 h-8" />, title: "Long-term business value" }
  ];

  const approach = [
    "Real-world problem identification",
    "Lean MVP development",
    "Continuous iteration using data & feedback",
    "Strong focus on performance and security",
    "Long-term roadmap planning"
  ];

  const audiences = [
    "Retailers & local businesses",
    "Startup founders & ecosystem players",
    "Construction suppliers & contractors",
    "Enterprises exploring digital platforms",
    "Communities transitioning to digital commerce"
  ];

  return (
    <div className="products-page" data-testid="products-page">
      {/* Header */}
      <header className="site-header" data-testid="site-header">
        <div className="header-container">
          <div className="logo" data-testid="site-logo" onClick={() => navigate('/')}>
            <div className="logo-icon">D</div>
            <span className="logo-text">DIVISHA GROUP</span>
          </div>
          
          <nav className={`main-nav ${mobileMenuOpen ? 'mobile-open' : ''}`} data-testid="main-navigation">
            <a onClick={() => navigate('/')} data-testid="nav-home">Home</a>
            <a onClick={() => navigate('/services')} data-testid="nav-services">Services</a>
            <a onClick={() => navigate('/products')} className="active" data-testid="nav-products">Products</a>
            <a onClick={() => navigate('/#case-studies')} data-testid="nav-case-studies">Case Studies</a>
            <a onClick={() => navigate('/#team')} data-testid="nav-team">Team</a>
            <a onClick={() => navigate('/#careers')} data-testid="nav-careers">Careers</a>
            <a onClick={() => navigate('/#blog')} data-testid="nav-blog">Blog</a>
            <a onClick={() => navigate('/#contact')} data-testid="nav-contact">Contact</a>
          </nav>
          
          <div className="header-actions">
            <Button onClick={scrollToContact} className="cta-primary" data-testid="header-cta-project">Start a Project</Button>
            <Button onClick={scrollToContact} variant="outline" className="cta-secondary" data-testid="header-cta-demo">Request Demo</Button>
          </div>
          
          <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} data-testid="mobile-menu-toggle">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="products-hero" data-testid="products-hero">
        <div className="products-hero-content">
          <h1 className="products-hero-title" data-testid="products-hero-title">
            Products Built to<br />Solve Real Problems
          </h1>
          <p className="products-hero-subtitle" data-testid="products-hero-subtitle">
            Divisha Group builds and owns technology products designed to digitize industries, simplify operations, and unlock new growth opportunities.
          </p>
          <p className="products-hero-secondary">
            Each product is developed in-house, backed by strong engineering, real market validation, and continuous evolution.
          </p>
          <Button onClick={() => document.getElementById('product-list').scrollIntoView({ behavior: 'smooth' })} size="lg" className="cta-primary" data-testid="products-hero-cta">
            Explore Our Products <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Product Ecosystem Section */}
      <section className="products-intro" data-testid="products-intro">
        <div className="section-container">
          <h2 className="section-title" data-testid="products-intro-title">Our Product Ecosystem</h2>
          <div className="intro-content">
            <p className="intro-text">
              Beyond client services, Divisha Group actively builds scalable digital products across <strong>commerce, startups, construction, and hyperlocal retail</strong>.
            </p>
            <p className="intro-text">
              These platforms are born from real operational challenges we've observed while working with businesses across India — and are continuously improved through data, feedback, and hands-on execution.
            </p>
            <p className="intro-text-emphasis">Every product is designed with three principles:</p>
            <div className="principles-grid">
              {principles.map((principle, index) => (
                <div key={index} className="principle-card" data-testid={`principle-${index}`}>
                  <div className="principle-icon">{principle.icon}</div>
                  <h3>{principle.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Listing */}
      <section id="product-list" className="products-listing" data-testid="products-listing">
        <div className="section-container">
          {products.map((product, index) => (
            <div key={product.id} className={`product-detail ${index % 2 === 0 ? 'even' : 'odd'}`} data-testid={`product-${product.id}`}>
              <div className="product-visual">
                {product.logo ? (
                  <div className="product-logo-wrapper">
                    <img src={product.logo} alt={`${product.name} logo`} className="product-detail-logo" />
                  </div>
                ) : (
                  <>
                    <div className="product-image" style={{ backgroundImage: `url(${product.image})` }}></div>
                    <div className="product-icon-badge">{product.icon}</div>
                  </>
                )}
              </div>
              <div className="product-content">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <p className="product-secondary">{product.secondaryDescription}</p>
                
                <div className="product-highlights">
                  <h4>Key Highlights</h4>
                  <ul>
                    {product.highlights.map((highlight, i) => (
                      <li key={i}>
                        <CheckCircle2 className="w-5 h-5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="product-footer">
                  <a href={product.url} target="_blank" rel="noopener noreferrer" className="product-website">
                    <ExternalLink className="w-4 h-4" />
                    {product.website}
                  </a>
                  <Button variant="outline" className="product-cta" data-testid={`product-cta-${product.id}`}>
                    Know More <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How Products Are Built */}
      <section className="products-approach" data-testid="products-approach">
        <div className="section-container">
          <h2 className="section-title" data-testid="approach-title">Built with a Product-First Mindset</h2>
          <p className="approach-intro">
            Every Divisha product follows a disciplined product development lifecycle — grounded in user research, technical scalability, and market validation.
          </p>
          <div className="approach-content">
            <h3>Our Approach</h3>
            <ul className="approach-list">
              {approach.map((item, index) => (
                <li key={index} data-testid={`approach-item-${index}`}>
                  <CheckCircle2 className="w-6 h-6" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="approach-statement">
              <p>We don't build products for trends.</p>
              <p><strong>We build products that last.</strong></p>
            </div>
          </div>
        </div>
      </section>

      {/* Who Products Serve */}
      <section className="products-audience" data-testid="products-audience">
        <div className="section-container">
          <h2 className="section-title" data-testid="audience-title">Designed for Builders, Operators, and Scale-Focused Businesses</h2>
          <div className="audience-grid">
            {audiences.map((audience, index) => (
              <div key={index} className="audience-card" data-testid={`audience-${index}`}>
                <Users className="audience-icon" />
                <span>{audience}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="products-cta" data-testid="products-cta">
        <div className="section-container">
          <h2 className="products-cta-title" data-testid="products-cta-title">Looking to Build or Scale a Product?</h2>
          <p className="products-cta-subtitle" data-testid="products-cta-subtitle">
            Whether you want to adopt one of our platforms or build a product of your own — Divisha Group brings proven product thinking and execution.
          </p>
          <div className="products-cta-buttons">
            <Button onClick={() => navigate('/services')} size="lg" className="cta-primary" data-testid="products-cta-services">
              Explore Services <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button onClick={scrollToContact} size="lg" variant="outline" className="cta-secondary" data-testid="products-cta-discuss">
              Start a Product Discussion
            </Button>
          </div>
          <p className="products-footer-text">
            Our products reflect what we believe in — technology that is practical, scalable, and built for real users.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer" data-testid="site-footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-col">
              <div className="footer-logo">
                <div className="logo-icon">D</div>
                <span>DIVISHA GROUP</span>
              </div>
              <p className="footer-tagline">Engineering Innovation.<br />Empowering Growth.</p>
              <div className="footer-social">
                <a href="#" data-testid="social-linkedin"><Linkedin className="w-5 h-5" /></a>
                <a href="#" data-testid="social-twitter"><Twitter className="w-5 h-5" /></a>
                <a href="#" data-testid="social-facebook"><Facebook className="w-5 h-5" /></a>
                <a href="#" data-testid="social-instagram"><Instagram className="w-5 h-5" /></a>
              </div>
            </div>
            <div className="footer-col">
              <h4>Services</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/services'); }}>ERP Implementation</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/services'); }}>Software Development</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/services'); }}>UI/UX Design</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/services'); }}>Cloud & Infrastructure</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/services'); }}>Digital Marketing</a>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/'); }}>About Us</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/#case-studies'); }}>Case Studies</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/#team'); }}>Team</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/#careers'); }}>Careers</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/#blog'); }}>Blog</a>
            </div>
            <div className="footer-col">
              <h4>Legal</h4>
              <a href="#" data-testid="footer-privacy">Privacy Policy</a>
              <a href="#" data-testid="footer-terms">Terms of Service</a>
              <a href="#" data-testid="footer-cookies">Cookie Policy</a>
              <a href="#" data-testid="footer-accessibility">Accessibility</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Divisha Group. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Products;
