import { useState, useEffect, useRef } from "react";
import "@/App.css";
import axios from "axios";
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { toast, Toaster } from "sonner";
import { Menu, X, ChevronRight, Play, ArrowRight, ExternalLink, Linkedin, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, CheckCircle2, Star, Award, Users, TrendingUp, Shield, Zap, Code, Cloud, Palette, BarChart, Headphones, Briefcase, GraduationCap, Heart, Coffee } from "lucide-react";
import Services from "@/Services";
import Products from "@/Products";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function HomePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [contactForm, setContactForm] = useState({ name: "", company: "", email: "", phone: "", project_type: "", budget_range: "", message: "" });
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [careerForm, setCareerForm] = useState({ full_name: "", email: "", phone: "", position: "", experience_years: "", linkedin_url: "", portfolio_url: "", cover_letter: "" });
  const [jobOpenings, setJobOpenings] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [isCareerModalOpen, setIsCareerModalOpen] = useState(false);

  // Scroll tracking for active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'products', 'why-us', 'case-studies', 'team', 'testimonials', 'careers', 'blog', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle navigation with hash support
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  // Fetch job openings
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await axios.get(`${API}/careers/openings`);
        setJobOpenings(response.data);
      } catch (error) {
        console.error('Error fetching job openings:', error);
      }
    };
    fetchJobs();
  }, []);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/contact`, contactForm);
      toast.success("Thank you! We'll get back to you soon.");
      setContactForm({ name: "", company: "", email: "", phone: "", project_type: "", budget_range: "", message: "" });
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/newsletter`, { email: newsletterEmail });
      toast.success("Successfully subscribed to newsletter!");
      setNewsletterEmail("");
    } catch (error) {
      if (error.response?.status === 400) {
        toast.error("Email already subscribed.");
      } else {
        toast.error("Failed to subscribe. Please try again.");
      }
    }
  };

  const handleCareerSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/careers/apply`, {
        ...careerForm,
        experience_years: careerForm.experience_years ? parseInt(careerForm.experience_years) : null
      });
      toast.success("Application submitted successfully!");
      setCareerForm({ full_name: "", email: "", phone: "", position: "", experience_years: "", linkedin_url: "", portfolio_url: "", cover_letter: "" });
      setIsCareerModalOpen(false);
    } catch (error) {
      toast.error("Failed to submit application. Please try again.");
    }
  };

  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "ERP Implementation & Integration",
      description: "Transform your business operations with enterprise-grade ERP solutions.",
      benefits: ["Odoo/Oracle/Custom ERP expertise", "Seamless data migration", "Comprehensive training & support"]
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Software & Product Development",
      description: "End-to-end development from MVP to scale-ready applications.",
      benefits: ["Microservices architecture", "SaaS & mobile apps", "CI/CD & quality assurance"]
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Website & UI/UX Design",
      description: "Create stunning, accessible digital experiences that convert.",
      benefits: ["Brand sites & eCommerce", "Progressive web apps", "Accessibility-first design"]
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "Cloud & Infrastructure",
      description: "Scalable, secure cloud solutions optimized for performance.",
      benefits: ["AWS/Azure/GCP migration", "Cost optimization", "Security & compliance"]
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Digital Marketing & Growth",
      description: "Data-driven marketing strategies that scale revenue.",
      benefits: ["SEO & PPC campaigns", "Social media advertising", "Conversion rate optimization"]
    },
    {
      icon: <BarChart className="w-8 h-8" />,
      title: "Data Analytics & BI",
      description: "Transform data into actionable insights with custom dashboards.",
      benefits: ["Real-time dashboards", "Data pipeline engineering", "Growth analytics"]
    }
  ];

  const products = [
    { 
      name: "GROCUP", 
      tagline: "Quick-commerce grocery marketplace", 
      description: "Enables supermarkets to sell online efficiently while managing inventory, pricing, and last-mile delivery.",
      category: "Quick Commerce · Grocery · Retail Tech",
      logo: "/grocup-logo.png"
    },
    { 
      name: "START XV", 
      tagline: "Startup ecosystem & community platform", 
      description: "Supports founders through structured knowledge, ecosystem insights, and community access.",
      category: "Startup Ecosystem · Community",
      image: "https://images.unsplash.com/photo-1668649175276-fa4f96beb185?w=400" 
    },
    { 
      name: "LLM SETU", 
      tagline: "AI-first business discovery platform", 
      description: "Helps businesses become discoverable within Large Language Models like ChatGPT and Gemini.",
      category: "AI Infrastructure · LLM Optimization",
      image: "https://images.unsplash.com/photo-1639641680436-feaa41ba06fc?w=400" 
    },
    { 
      name: "PAAS KI DUKAAN", 
      tagline: "Hyperlocal retail enablement platform", 
      description: "Helps small neighborhood stores digitize operations and reach nearby customers online.",
      category: "Hyperlocal Commerce · Retail",
      image: "https://images.unsplash.com/photo-1705526828940-3e5e7f113e2c?w=400" 
    }
  ];

  const caseStudies = [
    {
      title: "Urban Monitoring System",
      client: "Planning & Development Authority",
      industry: "Government",
      problem: "Needed a comprehensive urban planning and monitoring solution.",
      solution: "Built a scalable real-time monitoring system with analytics dashboard.",
      impact: "100K+ citizens benefited, 40% improvement in planning efficiency"
    },
    {
      title: "Jewelry Palace Digital Transformation",
      client: "Jewelry Palace",
      industry: "Retail",
      problem: "Low online visibility and minimal digital presence.",
      solution: "Implemented SEO strategy, PPC campaigns, and conversion optimization.",
      impact: "300% increase in organic traffic, 5x ROI on ad spend"
    },
    {
      title: "SaaS Platform Scaling",
      client: "Multiple Startups",
      industry: "Technology",
      problem: "Needed to scale infrastructure and improve performance.",
      solution: "Migrated to cloud, implemented microservices, automated deployments.",
      impact: "100+ brand launches, 99.9% uptime, 60% cost reduction"
    }
  ];

  const team = [
    { name: "Rajesh Kumar", role: "CEO & Founder", image: "https://images.unsplash.com/photo-1758691736975-9f7f643d178e?w=300", bio: "15+ years in enterprise technology" },
    { name: "Priya Sharma", role: "CTO", image: "https://images.unsplash.com/photo-1758518731722-320023fb8e66?w=300", bio: "Ex-Google, Cloud architecture expert" },
    { name: "Ankit Verma", role: "Head of Product", image: "https://images.unsplash.com/photo-1758518731467-c2c48f5dc5ac?w=300", bio: "B2B SaaS product specialist" },
    { name: "Sneha Reddy", role: "Head of Growth", image: "https://images.pexels.com/photos/7792803/pexels-photo-7792803.jpeg?w=300", bio: "Performance marketing leader" }
  ];

  const testimonials = [
    { name: "Amit Patel", role: "CTO", company: "TechCorp India", quote: "Divisha transformed our legacy systems into a modern, scalable platform. Outstanding work!", rating: 5 },
    { name: "Sarah Johnson", role: "Marketing Director", company: "Global Retail Co", quote: "Their digital marketing strategies delivered 5x ROI. Highly recommended!", rating: 5 },
    { name: "Dr. Vikram Singh", role: "Director", company: "Government Authority", quote: "Professional, reliable, and delivered a complex project on time and within budget.", rating: 5 }
  ];

  const faqs = [
    { question: "What is your typical project timeline?", answer: "Project timelines vary based on complexity. A typical web application takes 8-12 weeks from kickoff to launch, while ERP implementations can range from 3-6 months depending on customization needs." },
    { question: "Do you offer post-launch support?", answer: "Yes, we provide comprehensive post-launch support with SLA-driven maintenance packages. This includes bug fixes, security updates, performance monitoring, and feature enhancements." },
    { question: "What industries do you specialize in?", answer: "We work across multiple industries including B2B SaaS, EdTech, FinTech, Government, Retail, and Hospitality. Our diverse experience allows us to bring best practices from different sectors." },
    { question: "How do you ensure data security?", answer: "We follow enterprise security standards including encryption, secure coding practices, regular security audits, and compliance with ISO standards. All client data is handled with strict confidentiality under NDA." },
    { question: "What are your pricing models?", answer: "We offer flexible engagement models: fixed-price projects, time & materials, and dedicated team models. Pricing depends on project scope, technology stack, and timeline. Contact us for a custom quote." }
  ];

  return (
    <div className="app-container" data-testid="app-container">
      <Toaster position="top-right" richColors />
      
      {/* Header */}
      <header className="site-header" data-testid="site-header">
        <div className="header-container">
          <div className="logo" data-testid="site-logo" onClick={() => navigate('/')}>
            <div className="logo-icon">D</div>
            <span className="logo-text">DIVISHA GROUP</span>
          </div>
          
          <nav className={`main-nav ${mobileMenuOpen ? 'mobile-open' : ''}`} data-testid="main-navigation">
            <a onClick={() => { navigate('/'); scrollToSection('home'); }} className={activeSection === 'home' && location.pathname === '/' ? 'active' : ''} data-testid="nav-home">Home</a>
            <a onClick={() => navigate('/services')} className={location.pathname === '/services' ? 'active' : ''} data-testid="nav-services">Services</a>
            <a onClick={() => { navigate('/'); scrollToSection('products'); }} className={activeSection === 'products' && location.pathname === '/' ? 'active' : ''} data-testid="nav-products">Products</a>
            <a onClick={() => { navigate('/'); scrollToSection('case-studies'); }} className={activeSection === 'case-studies' && location.pathname === '/' ? 'active' : ''} data-testid="nav-case-studies">Case Studies</a>
            <a onClick={() => { navigate('/'); scrollToSection('team'); }} className={activeSection === 'team' && location.pathname === '/' ? 'active' : ''} data-testid="nav-team">Team</a>
            <a onClick={() => { navigate('/'); scrollToSection('careers'); }} className={activeSection === 'careers' && location.pathname === '/' ? 'active' : ''} data-testid="nav-careers">Careers</a>
            <a onClick={() => { navigate('/'); scrollToSection('blog'); }} className={activeSection === 'blog' && location.pathname === '/' ? 'active' : ''} data-testid="nav-blog">Blog</a>
            <a onClick={() => { navigate('/'); scrollToSection('contact'); }} className={activeSection === 'contact' && location.pathname === '/' ? 'active' : ''} data-testid="nav-contact">Contact</a>
          </nav>
          
          <div className="header-actions">
            <Button onClick={() => { navigate('/'); setTimeout(() => scrollToSection('contact'), 100); }} className="cta-primary" data-testid="header-cta-project">Start a Project</Button>
            <Button onClick={() => { navigate('/'); setTimeout(() => scrollToSection('contact'), 100); }} variant="outline" className="cta-secondary" data-testid="header-cta-demo">Request Demo</Button>
          </div>
          
          <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} data-testid="mobile-menu-toggle">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero-section" data-testid="hero-section">
        <div className="hero-background"></div>
        <div className="hero-content">
          <div className="trust-strip" data-testid="trust-strip">
            <span>100+ brand engagements</span>
            <span className="separator">•</span>
            <span>30+ product launches</span>
            <span className="separator">•</span>
            <span>99.9% uptime SLA</span>
          </div>
          <h1 className="hero-title" data-testid="hero-title">Building Technology<br />That Builds Businesses</h1>
          <p className="hero-subtitle" data-testid="hero-subtitle">
            ERP, Cloud & Product Engineering — plus high-performance digital marketing to scale revenue
          </p>
          <div className="hero-ctas">
            <Button onClick={() => scrollToSection('services')} size="lg" className="cta-primary" data-testid="hero-cta-explore">
              Explore Services <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
            <Button onClick={() => scrollToSection('contact')} size="lg" variant="outline" className="cta-secondary" data-testid="hero-cta-demo">
              Request a Demo <Play className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section" data-testid="services-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title" data-testid="services-title">Our Services</h2>
            <p className="section-subtitle">Comprehensive technology solutions to accelerate your digital transformation</p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card" data-testid={`service-card-${index}`}>
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-benefits">
                  {service.benefits.map((benefit, i) => (
                    <li key={i}><CheckCircle2 className="w-4 h-4" />{benefit}</li>
                  ))}
                </ul>
                <Button variant="ghost" className="service-cta" data-testid={`service-cta-${index}`}>
                  Learn More <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products-section" data-testid="products-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title" data-testid="products-title">Our Products</h2>
            <p className="section-subtitle">Innovative solutions powering businesses across industries</p>
          </div>
          <div className="products-grid">
            {products.map((product, index) => (
              <div key={index} className="product-card" data-testid={`product-card-${index}`}>
                {product.logo ? (
                  <div className="product-logo-container">
                    <img src={product.logo} alt={`${product.name} logo`} className="product-logo" />
                  </div>
                ) : (
                  <div className="product-image" style={{ backgroundImage: `url(${product.image})` }}></div>
                )}
                <div className="product-content">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-tagline">{product.tagline}</p>
                  <p className="product-description">{product.description}</p>
                  <Button onClick={() => navigate('/products')} variant="outline" className="product-cta" data-testid={`product-cta-${index}`}>
                    Know More <ExternalLink className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="products-view-all">
            <Button onClick={() => navigate('/products')} size="lg" className="cta-primary" data-testid="products-view-all">
              Explore All Products <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="why-us-section" data-testid="why-us-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title" data-testid="why-us-title">Why Choose Divisha</h2>
            <p className="section-subtitle">Delivering measurable results through proven expertise</p>
          </div>
          <div className="value-props-grid">
            <div className="value-prop" data-testid="value-prop-0">
              <Zap className="value-icon" />
              <h3>End-to-End Capabilities</h3>
              <p>From strategy to execution — design, engineering, and marketing under one roof</p>
            </div>
            <div className="value-prop" data-testid="value-prop-1">
              <Award className="value-icon" />
              <h3>Industry Experience</h3>
              <p>Proven track record across B2B SaaS, EdTech, FinTech, Government, and Retail</p>
            </div>
            <div className="value-prop" data-testid="value-prop-2">
              <TrendingUp className="value-icon" />
              <h3>Measurable ROI</h3>
              <p>Data-driven execution with SLO-based SLAs and transparent reporting</p>
            </div>
            <div className="value-prop" data-testid="value-prop-3">
              <Shield className="value-icon" />
              <h3>Enterprise Security</h3>
              <p>ISO standards, secure coding practices, and strict confidentiality</p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="case-studies" className="case-studies-section" data-testid="case-studies-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title" data-testid="case-studies-title">Success Stories</h2>
            <p className="section-subtitle">Real results for real businesses</p>
          </div>
          <div className="case-studies-grid">
            {caseStudies.map((study, index) => (
              <div key={index} className="case-study-card" data-testid={`case-study-card-${index}`}>
                <span className="case-industry">{study.industry}</span>
                <h3 className="case-title">{study.title}</h3>
                <p className="case-client">{study.client}</p>
                <div className="case-section">
                  <h4>Challenge</h4>
                  <p>{study.problem}</p>
                </div>
                <div className="case-section">
                  <h4>Solution</h4>
                  <p>{study.solution}</p>
                </div>
                <div className="case-impact">
                  <TrendingUp className="w-5 h-5" />
                  <strong>{study.impact}</strong>
                </div>
                <Button variant="ghost" className="case-cta" data-testid={`case-cta-${index}`}>
                  Read Full Story <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="team-section" data-testid="team-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title" data-testid="team-title">Our Leadership</h2>
            <p className="section-subtitle">Experienced professionals driving innovation</p>
          </div>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card" data-testid={`team-card-${index}`}>
                <div className="team-image" style={{ backgroundImage: `url(${member.image})` }}></div>
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-bio">{member.bio}</p>
                <Button variant="ghost" size="sm" className="team-linkedin" data-testid={`team-linkedin-${index}`}>
                  <Linkedin className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="testimonials-section" data-testid="testimonials-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title" data-testid="testimonials-title">Client Testimonials</h2>
            <p className="section-subtitle">Trusted by leading organizations</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card" data-testid={`testimonial-card-${index}`}>
                <div className="testimonial-stars">
                  {[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="star-icon" fill="currentColor" />)}
                </div>
                <p className="testimonial-quote">"{testimonial.quote}"</p>
                <div className="testimonial-author">
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}, {testimonial.company}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="client-logos">
            <p className="logos-title">Trusted by</p>
            <div className="logos-grid">
              <div className="client-logo">TechCorp</div>
              <div className="client-logo">RetailCo</div>
              <div className="client-logo">GovAuth</div>
              <div className="client-logo">FinServe</div>
              <div className="client-logo">EduTech</div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="partners-section" data-testid="partners-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title" data-testid="partners-title">Partners & Certifications</h2>
          </div>
          <div className="partners-grid">
            <div className="partner-badge">AWS Partner</div>
            <div className="partner-badge">Google Cloud</div>
            <div className="partner-badge">Microsoft Azure</div>
            <div className="partner-badge">Odoo Official</div>
            <div className="partner-badge">HubSpot Agency</div>
            <div className="partner-badge">ISO Certified</div>
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section id="careers" className="careers-section" data-testid="careers-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title" data-testid="careers-title">Join Our Team</h2>
            <p className="section-subtitle">Build the future with us — remote-friendly, growth-focused culture</p>
          </div>
          <div className="careers-perks">
            <div className="perk-item"><Briefcase className="w-6 h-6" /><span>Remote/Hybrid Options</span></div>
            <div className="perk-item"><GraduationCap className="w-6 h-6" /><span>Learning Budget</span></div>
            <div className="perk-item"><Heart className="w-6 h-6" /><span>Health Benefits</span></div>
            <div className="perk-item"><Coffee className="w-6 h-6" /><span>Flexible Hours</span></div>
          </div>
          <div className="job-openings">
            {jobOpenings.map((job) => (
              <div key={job.id} className="job-card" data-testid={`job-card-${job.id}`}>
                <div className="job-header">
                  <div>
                    <h3 className="job-title">{job.title}</h3>
                    <p className="job-meta">{job.location} • {job.type} • {job.department}</p>
                  </div>
                  <Dialog open={isCareerModalOpen && selectedJob?.id === job.id} onOpenChange={(open) => { setIsCareerModalOpen(open); if (open) setSelectedJob(job); }}>
                    <DialogTrigger asChild>
                      <Button className="job-apply-btn" data-testid={`job-apply-${job.id}`}>Apply Now</Button>
                    </DialogTrigger>
                    <DialogContent className="career-modal" data-testid="career-modal">
                      <DialogHeader>
                        <DialogTitle>Apply for {job.title}</DialogTitle>
                        <DialogDescription>{job.location} • {job.type}</DialogDescription>
                      </DialogHeader>
                      <form onSubmit={handleCareerSubmit} className="career-form">
                        <Input placeholder="Full Name" value={careerForm.full_name} onChange={(e) => setCareerForm({...careerForm, full_name: e.target.value})} required data-testid="career-input-name" />
                        <Input type="email" placeholder="Email" value={careerForm.email} onChange={(e) => setCareerForm({...careerForm, email: e.target.value})} required data-testid="career-input-email" />
                        <Input placeholder="Phone" value={careerForm.phone} onChange={(e) => setCareerForm({...careerForm, phone: e.target.value})} required data-testid="career-input-phone" />
                        <Input placeholder="Years of Experience" type="number" value={careerForm.experience_years} onChange={(e) => setCareerForm({...careerForm, experience_years: e.target.value, position: job.title})} data-testid="career-input-experience" />
                        <Input placeholder="LinkedIn URL (optional)" value={careerForm.linkedin_url} onChange={(e) => setCareerForm({...careerForm, linkedin_url: e.target.value})} data-testid="career-input-linkedin" />
                        <Input placeholder="Portfolio URL (optional)" value={careerForm.portfolio_url} onChange={(e) => setCareerForm({...careerForm, portfolio_url: e.target.value})} data-testid="career-input-portfolio" />
                        <Textarea placeholder="Cover Letter" value={careerForm.cover_letter} onChange={(e) => setCareerForm({...careerForm, cover_letter: e.target.value})} rows={4} data-testid="career-input-cover" />
                        <Button type="submit" className="w-full" data-testid="career-submit-btn">Submit Application</Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
                <p className="job-description">{job.description}</p>
                <ul className="job-requirements">
                  {job.requirements.map((req, i) => <li key={i}><CheckCircle2 className="w-4 h-4" />{req}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="blog-section" data-testid="blog-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title" data-testid="blog-title">Insights & Resources</h2>
            <p className="section-subtitle">Latest trends, guides, and case studies</p>
          </div>
          <div className="blog-grid">
            <div className="blog-card" data-testid="blog-card-0">
              <div className="blog-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1629058546230-b82b8ebc2fc5?w=400)' }}></div>
              <div className="blog-content">
                <span className="blog-category">Engineering</span>
                <h3 className="blog-title">Building Scalable Microservices</h3>
                <p className="blog-excerpt">Best practices for designing and deploying microservices architecture...</p>
                <Button variant="ghost" className="blog-cta" data-testid="blog-cta-0">Read More <ArrowRight className="ml-2 w-4 h-4" /></Button>
              </div>
            </div>
            <div className="blog-card" data-testid="blog-card-1">
              <div className="blog-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1629058546243-4269cf2a29cd?w=400)' }}></div>
              <div className="blog-content">
                <span className="blog-category">Marketing</span>
                <h3 className="blog-title">ROI-Driven Digital Marketing</h3>
                <p className="blog-excerpt">How to measure and optimize your digital marketing campaigns...</p>
                <Button variant="ghost" className="blog-cta" data-testid="blog-cta-1">Read More <ArrowRight className="ml-2 w-4 h-4" /></Button>
              </div>
            </div>
            <div className="blog-card" data-testid="blog-card-2">
              <div className="blog-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1683669446069-ab17a5453296?w=400)' }}></div>
              <div className="blog-content">
                <span className="blog-category">Product</span>
                <h3 className="blog-title">From MVP to Product-Market Fit</h3>
                <p className="blog-excerpt">A step-by-step guide to launching and scaling your SaaS product...</p>
                <Button variant="ghost" className="blog-cta" data-testid="blog-cta-2">Read More <ArrowRight className="ml-2 w-4 h-4" /></Button>
              </div>
            </div>
          </div>
          <div className="newsletter-box" data-testid="newsletter-box">
            <h3>Subscribe to Our Newsletter</h3>
            <p>Get the latest insights, guides, and updates delivered to your inbox</p>
            <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
              <Input type="email" placeholder="Enter your email" value={newsletterEmail} onChange={(e) => setNewsletterEmail(e.target.value)} required data-testid="newsletter-input" />
              <Button type="submit" data-testid="newsletter-submit">Subscribe</Button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="faq-section" data-testid="faq-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title" data-testid="faq-title">Frequently Asked Questions</h2>
          </div>
          <Accordion type="single" collapsible className="faq-accordion" data-testid="faq-accordion">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} data-testid={`faq-item-${index}`}>
                <AccordionTrigger data-testid={`faq-trigger-${index}`}>{faq.question}</AccordionTrigger>
                <AccordionContent data-testid={`faq-content-${index}`}>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section" data-testid="contact-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title" data-testid="contact-title">Let's Build Something Great</h2>
            <p className="section-subtitle">Get in touch to discuss your project</p>
          </div>
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-item" data-testid="contact-email">
                <Mail className="w-6 h-6" />
                <div>
                  <strong>Email</strong>
                  <p>hello@divishatech.com</p>
                </div>
              </div>
              <div className="contact-item" data-testid="contact-phone">
                <Phone className="w-6 h-6" />
                <div>
                  <strong>Phone</strong>
                  <p>+91 92271 02133</p>
                </div>
              </div>
              <div className="contact-item" data-testid="contact-locations">
                <MapPin className="w-6 h-6" />
                <div>
                  <strong>Offices</strong>
                  <p>Kochi • Mumbai • Bengaluru</p>
                </div>
              </div>
            </div>
            <form onSubmit={handleContactSubmit} className="contact-form" data-testid="contact-form">
              <Input placeholder="Your Name" value={contactForm.name} onChange={(e) => setContactForm({...contactForm, name: e.target.value})} required data-testid="contact-input-name" />
              <Input placeholder="Company (Optional)" value={contactForm.company} onChange={(e) => setContactForm({...contactForm, company: e.target.value})} data-testid="contact-input-company" />
              <Input type="email" placeholder="Email" value={contactForm.email} onChange={(e) => setContactForm({...contactForm, email: e.target.value})} required data-testid="contact-input-email" />
              <Input placeholder="Phone (Optional)" value={contactForm.phone} onChange={(e) => setContactForm({...contactForm, phone: e.target.value})} data-testid="contact-input-phone" />
              <Input placeholder="Project Type" value={contactForm.project_type} onChange={(e) => setContactForm({...contactForm, project_type: e.target.value})} data-testid="contact-input-project" />
              <Input placeholder="Budget Range (Optional)" value={contactForm.budget_range} onChange={(e) => setContactForm({...contactForm, budget_range: e.target.value})} data-testid="contact-input-budget" />
              <Textarea placeholder="Tell us about your project" value={contactForm.message} onChange={(e) => setContactForm({...contactForm, message: e.target.value})} rows={4} required data-testid="contact-input-message" />
              <Button type="submit" className="w-full" size="lg" data-testid="contact-submit-btn">Send Message</Button>
            </form>
          </div>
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
              <a href="#">ERP Implementation</a>
              <a href="#">Software Development</a>
              <a href="#">UI/UX Design</a>
              <a href="#">Cloud & Infrastructure</a>
              <a href="#">Digital Marketing</a>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <a href="#">About Us</a>
              <a href="#">Case Studies</a>
              <a href="#">Team</a>
              <a href="#">Careers</a>
              <a href="#">Blog</a>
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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;