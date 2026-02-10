import { useState } from "react";
import "@/Team.css";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Menu, X, Linkedin, Twitter, Facebook, Instagram, Quote, Users, Target, TrendingUp, Award, CheckCircle2 } from "lucide-react";

function Team() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToContact = () => {
    navigate('/#contact');
  };

  const culturePoints = [
    "Ownership over excuses",
    "Clarity over chaos",
    "Quality over shortcuts",
    "Learning as a constant, not an option"
  ];

  const achievements = [
    "Delivered 100+ successful client engagements",
    "Launched and scaled multiple in-house technology products",
    "Executed projects across SaaS, retail, construction, startups, and government sectors",
    "Built AI-first platforms like LLM SETU, aligned with the future of discovery and search"
  ];

  return (
    <div className="team-page" data-testid="team-page">
      {/* Header */}
      <header className="site-header" data-testid="site-header">
        <div className="header-container">
          <div className="logo" data-testid="site-logo" onClick={() => navigate('/')}>
            <img src="/divisha-logo.png" alt="Divisha Group" className="logo-image" />
            <span className="logo-text">DIVISHA GROUP</span>
          </div>
          
          <nav className={`main-nav ${mobileMenuOpen ? 'mobile-open' : ''}`} data-testid="main-navigation">
            <a onClick={() => navigate('/')} data-testid="nav-home">Home</a>
            <a onClick={() => navigate('/services')} data-testid="nav-services">Services</a>
            <a onClick={() => navigate('/products')} data-testid="nav-products">Products</a>
            <a onClick={() => navigate('/#case-studies')} data-testid="nav-case-studies">Case Studies</a>
            <a onClick={() => navigate('/team')} className="active" data-testid="nav-team">Team</a>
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
      <section className="team-hero" data-testid="team-hero">
        <div className="team-hero-content">
          <h1 className="team-hero-title" data-testid="team-hero-title">
            Leadership That Builds,<br />Leads, and Delivers
          </h1>
          <p className="team-hero-subtitle" data-testid="team-hero-subtitle">
            This is not a symbolic leadership page. Divisha Group is driven by hands-on leadership rooted in technology, execution, and long-term thinking.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section className="founder-section" data-testid="founder-section">
        <div className="section-container">
          <div className="founder-profile">
            <div className="founder-image-container">
              <div className="founder-image-photo">
                <img src="/founder-photo.jpg" alt="Himanshu Jain - Founder & CEO" />
              </div>
              <div className="founder-social">
                <a href="https://www.linkedin.com/in/himanshujain2907" target="_blank" rel="noopener noreferrer" className="linkedin-link" data-testid="founder-linkedin">
                  <Linkedin className="w-6 h-6" />
                  <span>Connect on LinkedIn</span>
                </a>
              </div>
            </div>
            
            <div className="founder-details">
              <h2 className="founder-name" data-testid="founder-name">Himanshu Jain</h2>
              <p className="founder-title" data-testid="founder-title">Founder & CEO — Divisha Group</p>
              
              <div className="founder-bio">
                <p>
                  Himanshu Jain is the Founder and CEO of Divisha Group, with <strong>over 15 years of experience</strong> in the technology and digital solutions industry.
                </p>
                <p className="belief-statement">
                  His career has been built around one defining belief:<br />
                  <strong>technology must solve real business problems — not just exist as an output.</strong>
                </p>
                <p>
                  Over the last decade and a half, Himanshu has led projects spanning <strong>enterprise software development, ERP implementation, digital platforms, cloud systems, and performance-driven digital marketing</strong>. His work cuts across startups, growing enterprises, and government organizations — often in environments where clarity, accountability, and execution matter most.
                </p>
                <p>
                  Rather than creating a company that merely delivers services, he built <strong>Divisha Group as an execution-first organization</strong> - one that takes ownership from problem definition to deployment and long-term optimization.
                </p>
              </div>

              <div className="founder-achievements">
                <h3>Under his leadership, Divisha Group has:</h3>
                <ul>
                  {achievements.map((achievement, index) => (
                    <li key={index} data-testid={`achievement-${index}`}>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="founder-current">
                Today, Himanshu continues to personally guide architecture decisions, strategic direction, and delivery standards across the group — ensuring that quality and accountability remain non-negotiable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Philosophy */}
      <section className="philosophy-section" data-testid="philosophy-section">
        <div className="section-container">
          <h2 className="section-title" data-testid="philosophy-title">Leadership Built on Ownership</h2>
          <div className="philosophy-content">
            <p className="philosophy-intro">At Divisha Group, leadership is not limited to vision decks or review meetings.</p>
            <div className="philosophy-grid">
              <div className="philosophy-card">
                <Target className="philosophy-icon" />
                <h3>Personally engaging in problem-solving</h3>
              </div>
              <div className="philosophy-card">
                <TrendingUp className="philosophy-icon" />
                <h3>Making informed technical and strategic decisions</h3>
              </div>
              <div className="philosophy-card">
                <Award className="philosophy-icon" />
                <h3>Standing accountable for outcomes, timelines, and quality</h3>
              </div>
              <div className="philosophy-card">
                <Users className="philosophy-icon" />
                <h3>Building teams that think independently and execute responsibly</h3>
              </div>
            </div>
            <p className="philosophy-closing">
              This philosophy has shaped Divisha Group into a company where clients trust delivery, teams value clarity, and products are built with long-term intent.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Quote */}
      <section className="quote-section" data-testid="quote-section">
        <div className="section-container">
          <div className="quote-container">
            <Quote className="quote-icon" />
            <blockquote className="founder-quote">
              "Technology should not impress people. It should empower businesses to operate better, grow faster, and stay relevant."
            </blockquote>
            <p className="quote-attribution">— Himanshu Jain, Founder & CEO</p>
          </div>
        </div>
      </section>

      {/* Team Behind Vision */}
      <section className="team-teaser-section" data-testid="team-teaser-section">
        <div className="section-container">
          <h2 className="section-title" data-testid="team-teaser-title">More Than One Mind Behind the Machine</h2>
          <div className="team-teaser-content">
            <p>
              While Divisha Group is guided by strong leadership, it is powered by a growing team of engineers, designers, marketers, product thinkers, and problem-solvers.
            </p>
            <p>
              Each vertical within the company operates with <strong>clear ownership and deep specialization</strong> — ensuring that every project benefits from focused expertise rather than generic execution.
            </p>
            <p className="teaser-note">
              This page introduces the leadership.<br />
              The team carries the execution forward.
            </p>
            <Button onClick={() => navigate('/#team')} size="lg" variant="outline" className="cta-secondary" data-testid="team-teaser-cta">
              Meet the Rest of the Team <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Culture Snapshot */}
      <section className="culture-section" data-testid="culture-section">
        <div className="section-container">
          <h2 className="section-title" data-testid="culture-title">A Culture of Responsibility and Craftsmanship</h2>
          <div className="culture-grid">
            {culturePoints.map((point, index) => (
              <div key={index} className="culture-card" data-testid={`culture-point-${index}`}>
                <CheckCircle2 className="culture-icon" />
                <p>{point}</p>
              </div>
            ))}
          </div>
          <p className="culture-statement">
            Divisha Group is built for people who care deeply about <strong>what they build and how they build it</strong>.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="team-cta" data-testid="team-cta">
        <div className="section-container">
          <h2 className="team-cta-title" data-testid="team-cta-title">Want to Work With or Be Part of This Team?</h2>
          <p className="team-cta-subtitle" data-testid="team-cta-subtitle">
            Whether you're a client, collaborator, or future team member — Divisha Group welcomes people who value responsibility, execution, and meaningful work.
          </p>
          <div className="team-cta-buttons">
            <Button onClick={() => navigate('/#careers')} size="lg" className="cta-primary" data-testid="team-cta-careers">
              Explore Careers <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button onClick={scrollToContact} size="lg" variant="outline" className="cta-secondary" data-testid="team-cta-contact">
              Start a Conversation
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
              <p className="footer-tagline">Led with intent.<br />Built with accountability.</p>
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
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/team'); }}>Team</a>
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

export default Team;
