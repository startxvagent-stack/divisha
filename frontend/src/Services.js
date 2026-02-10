import { useState } from "react";
import "@/Services.css";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check, Building2, Code2, Palette, TrendingUp, Cloud, BarChart3, Headphones, CheckCircle2, Zap, Shield, Users, Target, Menu, X, Linkedin, Twitter, Facebook, Instagram } from "lucide-react";

function Services() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToContact = () => {
    navigate('/#contact');
  };

  const services = [
    {
      id: "erp",
      icon: <Building2 className="w-12 h-12" />,
      title: "ERP Implementation & Business Automation",
      intro: "We design and implement ERP systems that bring structure, visibility, and control to complex business operations. Our ERP solutions are customized to your workflows — not forced templates.",
      description: "From procurement and inventory to finance, HR, and reporting, we help organizations centralize data and eliminate operational silos.",
      deliverables: [
        "ERP system selection, customization, and deployment",
        "Data migration and system integration",
        "Workflow automation and reporting dashboards",
        "User training, documentation, and support",
        "Ongoing optimization and maintenance"
      ],
      bestFor: "Manufacturing, retail, logistics, enterprises, multi-branch operations, and fast-growing organizations."
    },
    {
      id: "software",
      icon: <Code2 className="w-12 h-12" />,
      title: "Software & Product Development",
      intro: "We build secure, scalable, and high-performance software products — from early-stage MVPs to enterprise-grade platforms.",
      description: "Our development process is focused on clean architecture, scalability, and real user needs, ensuring long-term reliability and ease of expansion.",
      deliverables: [
        "Web & mobile application development",
        "SaaS platforms and enterprise systems",
        "API development and third-party integrations",
        "Product architecture and scalability planning",
        "Quality assurance, testing, and deployment"
      ],
      technologies: "React, Node.js, Python, Java, Flutter, .NET, SQL, Cloud-native stacks."
    },
    {
      id: "design",
      icon: <Palette className="w-12 h-12" />,
      title: "Website Development & UI/UX Design",
      intro: "Your website is often the first impression of your brand. We design and develop digital experiences that are visually compelling, easy to navigate, and built to convert.",
      description: "Every interface is crafted with user behavior, performance, and business objectives in mind.",
      deliverables: [
        "Corporate and product websites",
        "eCommerce platforms",
        "UI/UX research and wireframing",
        "Conversion-focused design",
        "Responsive and performance-optimized builds"
      ],
      focusAreas: "Clarity, usability, speed, accessibility, and brand alignment."
    },
    {
      id: "marketing",
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Digital Marketing & Performance Growth",
      intro: "We deliver data-driven digital marketing strategies that generate visibility, leads, and revenue. Our focus is not vanity metrics — it's measurable business growth.",
      description: "From brand building to performance campaigns, we manage the entire digital funnel.",
      deliverables: [
        "Search Engine Optimization (SEO)",
        "Performance Marketing (Google Ads, Social Ads)",
        "Social Media Marketing & Content Strategy",
        "Email Marketing & Marketing Automation",
        "Analytics, tracking, and conversion optimization"
      ],
      approach: "Research-led → Data-backed → Continuously optimized."
    },
    {
      id: "cloud",
      icon: <Cloud className="w-12 h-12" />,
      title: "Cloud & IT Infrastructure",
      intro: "We help businesses modernize their technology backbone with secure, scalable cloud and infrastructure solutions.",
      description: "Whether you're migrating legacy systems or optimizing existing architecture, we ensure performance, reliability, and cost efficiency.",
      deliverables: [
        "Cloud migration (AWS, Azure, Google Cloud)",
        "Infrastructure design and optimization",
        "Security best practices and compliance support",
        "Backup, disaster recovery, and monitoring",
        "DevOps and CI/CD pipelines"
      ]
    },
    {
      id: "analytics",
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Data Analytics & Business Intelligence",
      intro: "Data is only valuable when it drives action. We help organizations turn raw data into insights that inform decisions and improve performance.",
      description: "Our analytics solutions provide clarity across marketing, operations, and leadership teams.",
      deliverables: [
        "Analytics setup and tracking frameworks",
        "Custom dashboards and reporting",
        "User behavior and funnel analysis",
        "Campaign and ROI measurement",
        "Decision-ready insights for leadership"
      ]
    },
    {
      id: "support",
      icon: <Headphones className="w-12 h-12" />,
      title: "Managed IT & Technology Support",
      intro: "Technology doesn't end at deployment. We provide ongoing support and managed services to ensure stability, security, and continuous improvement.",
      description: "Our support models are flexible, transparent, and SLA-driven.",
      deliverables: [
        "Dedicated support teams",
        "Bug fixes and system maintenance",
        "Performance monitoring",
        "Feature enhancements",
        "Long-term technology partnerships"
      ]
    }
  ];

  const industries = [
    "B2B SaaS & Technology",
    "Retail & eCommerce",
    "FinTech & EdTech",
    "Construction & Infrastructure",
    "Hospitality & Consumer Brands",
    "Government & Public Sector"
  ];

  const engagementModels = [
    { title: "Fixed-scope projects", icon: <Target className="w-6 h-6" /> },
    { title: "Dedicated development teams", icon: <Users className="w-6 h-6" /> },
    { title: "Monthly retainers", icon: <Zap className="w-6 h-6" /> },
    { title: "Long-term technology partnerships", icon: <Shield className="w-6 h-6" /> }
  ];

  return (
    <div className="services-page" data-testid="services-page">
      {/* Header */}
      <header className="site-header" data-testid="site-header">
        <div className="header-container">
          <div className="logo" data-testid="site-logo" onClick={() => navigate('/')}>
            <img src="/divisha-logo.png" alt="Divisha Group" className="logo-image" />
            <span className="logo-text">DIVISHA GROUP</span>
          </div>
          
          <nav className={`main-nav ${mobileMenuOpen ? 'mobile-open' : ''}`} data-testid="main-navigation">
            <a onClick={() => navigate('/')} data-testid="nav-home">Home</a>
            <a onClick={() => navigate('/services')} className="active" data-testid="nav-services">Services</a>
            <a onClick={() => navigate('/#products')} data-testid="nav-products">Products</a>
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
      <section className="services-hero" data-testid="services-hero">
        <div className="services-hero-content">
          <h1 className="services-hero-title" data-testid="services-hero-title">
            Technology & Growth Services<br />Built for Scale
          </h1>
          <p className="services-hero-subtitle" data-testid="services-hero-subtitle">
            From enterprise systems to digital growth, Divisha Group delivers end-to-end technology and marketing services designed to solve real business problems and drive measurable outcomes.
          </p>
          <div className="services-hero-ctas">
            <Button onClick={scrollToContact} size="lg" className="cta-primary" data-testid="services-hero-cta-project">
              Start a Project <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button onClick={scrollToContact} size="lg" variant="outline" className="cta-secondary" data-testid="services-hero-cta-expert">
              Talk to an Expert
            </Button>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="services-overview" data-testid="services-overview">
        <div className="section-container">
          <h2 className="section-title" data-testid="services-overview-title">What We Do</h2>
          <div className="overview-content">
            <p className="overview-text">
              At Divisha Group, we don't offer disconnected services. We build <strong>integrated solutions</strong> that combine technology, automation, and growth strategy — helping organizations operate efficiently and scale confidently.
            </p>
            <p className="overview-text">
              Our services are designed for <strong>startups, enterprises, and institutions</strong> looking for reliable execution, long-term support, and tangible business impact.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="services-detailed" data-testid="services-detailed">
        <div className="section-container">
          {services.map((service, index) => (
            <div key={service.id} className={`service-detail ${index % 2 === 0 ? 'even' : 'odd'}`} data-testid={`service-detail-${service.id}`}>
              <div className="service-detail-icon">{service.icon}</div>
              <div className="service-detail-content">
                <h3 className="service-detail-title">{service.title}</h3>
                <p className="service-detail-intro">{service.intro}</p>
                <p className="service-detail-description">{service.description}</p>
                
                <div className="service-detail-deliverables">
                  <h4>What We Deliver</h4>
                  <ul>
                    {service.deliverables.map((item, i) => (
                      <li key={i}>
                        <CheckCircle2 className="w-5 h-5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {service.bestFor && (
                  <div className="service-detail-meta">
                    <strong>Best For:</strong> {service.bestFor}
                  </div>
                )}
                
                {service.technologies && (
                  <div className="service-detail-meta">
                    <strong>Technologies:</strong> {service.technologies}
                  </div>
                )}
                
                {service.focusAreas && (
                  <div className="service-detail-meta">
                    <strong>Focus Areas:</strong> {service.focusAreas}
                  </div>
                )}
                
                {service.approach && (
                  <div className="service-detail-meta">
                    <strong>Approach:</strong> {service.approach}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Industries Section */}
      <section className="services-industries" data-testid="services-industries">
        <div className="section-container">
          <h2 className="section-title" data-testid="industries-title">Industries We Work With</h2>
          <div className="industries-grid">
            {industries.map((industry, index) => (
              <div key={index} className="industry-card" data-testid={`industry-card-${index}`}>
                <Check className="industry-icon" />
                <span>{industry}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="services-engagement" data-testid="services-engagement">
        <div className="section-container">
          <h2 className="section-title" data-testid="engagement-title">How We Work With You</h2>
          <div className="engagement-grid">
            {engagementModels.map((model, index) => (
              <div key={index} className="engagement-card" data-testid={`engagement-card-${index}`}>
                <div className="engagement-icon">{model.icon}</div>
                <h3>{model.title}</h3>
              </div>
            ))}
          </div>
          <p className="engagement-note">We adapt our engagement to match your business stage and goals.</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta" data-testid="services-cta">
        <div className="section-container">
          <h2 className="services-cta-title" data-testid="services-cta-title">Ready to Build or Scale?</h2>
          <p className="services-cta-subtitle" data-testid="services-cta-subtitle">
            Whether you need an ERP system, a new product, or measurable digital growth — Divisha Group is ready to deliver.
          </p>
          <div className="services-cta-buttons">
            <Button onClick={scrollToContact} size="lg" className="cta-primary" data-testid="services-cta-project">
              Start a Project <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button onClick={scrollToContact} size="lg" variant="outline" className="cta-secondary" data-testid="services-cta-consult">
              Request a Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer" data-testid="site-footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-col">
              <div className="footer-logo">
                <img src="/divisha-logo.png" alt="Divisha Group" className="footer-logo-image" />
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

export default Services;
