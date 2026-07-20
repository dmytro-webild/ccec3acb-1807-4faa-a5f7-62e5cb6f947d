import AboutTestimonial from '@/components/sections/about/AboutTestimonial';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqTwoColumn from '@/components/sections/faq/FaqTwoColumn';
import FeaturesDetailedCards from '@/components/sections/features/FeaturesDetailedCards';
import HeroTiltedCards from '@/components/sections/hero/HeroTiltedCards';
import MetricsFeatureCards from '@/components/sections/metrics/MetricsFeatureCards';
import TestimonialMarqueeCards from '@/components/sections/testimonial/TestimonialMarqueeCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroTiltedCards
      tag="Advanced OSINT Platform"
      title="Intelligence Beyond the Surface"
      description="Unlock deep-web insights and proprietary threat analysis with TheBlackGoat's advanced search capabilities."
      primaryButton={{
        text: "Start Intelligence",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Platform Demo",
        href: "#about",
      }}
      items={[
        {
          imageSrc: "https://storage.googleapis.com/webild/users/user_3GjA1tlOPF9PRacu24SFkUV5Z0D/uploaded-1784474756947-5kmbk751.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/data-center-software-developer-looks-ai-visualization-dashboard_482257-125112.jpg?_wi=1",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-modern-technology-background-with-digital-particles-design_1048-15444.jpg?_wi=1",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/view-computer-monitor-display_23-2150757399.jpg?_wi=1",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/programming-background-with-person-working-with-codes-computer_23-2150010120.jpg?_wi=1",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutTestimonial
      tag="About Our Mission"
      quote="TheBlackGoat transforms fragmented digital footprints into actionable intelligence. We are dedicated to providing the most precise and comprehensive search tools in the OSINT landscape."
      author="Chief Intelligence Officer"
      role="TheBlackGoat Founder"
      imageSrc="http://img.b2bpic.net/free-photo/data-center-software-developer-looks-ai-visualization-dashboard_482257-125112.jpg?_wi=2"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesDetailedCards
      tag="Core Capabilities"
      title="Comprehensive Data Analysis"
      description="Sophisticated tools designed for intelligence analysts and cybersecurity professionals."
      items={[
        {
          title: "Advanced Digital Mapping",
          description: "Visualize complex data links with our proprietary mapping engine.",
          tags: [
            "OSINT",
            "Visualization",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-modern-technology-background-with-digital-particles-design_1048-15444.jpg?_wi=2",
        },
        {
          title: "Real-time Threat Monitoring",
          description: "Stay ahead with instantaneous alerts from global data sources.",
          tags: [
            "Security",
            "Alerts",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/view-computer-monitor-display_23-2150757399.jpg?_wi=2",
        },
        {
          title: "Deep Web Exploration",
          description: "Search beyond public indexing with custom-built crawling protocols.",
          tags: [
            "DeepWeb",
            "Crawling",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/programming-background-with-person-working-with-codes-computer_23-2150010120.jpg?_wi=2",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsFeatureCards
      tag="Intelligence Metrics"
      title="Unmatched Search Depth"
      description="Quantifiable metrics powering our intelligence engine."
      metrics={[
        {
          value: "10B+",
          title: "Indexed Records",
          features: [
            "Aggregated Data",
            "Real-time updates",
          ],
        },
        {
          value: "99.9%",
          title: "Data Accuracy",
          features: [
            "Verified Sources",
            "Clean metadata",
          ],
        },
        {
          value: "24/7",
          title: "Active Monitoring",
          features: [
            "Automated Scrapers",
            "Immediate reporting",
          ],
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialMarqueeCards
      tag="Trusted by Professionals"
      title="What Analysts Say"
      description="Industry leaders rely on TheBlackGoat for critical OSINT insights."
      testimonials={[
        {
          name: "Marcus V.",
          role: "Head of SecOps",
          quote: "The accuracy of data extracted by TheBlackGoat is unparalleled in the market.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-teammates-working-late_23-2148991315.jpg",
        },
        {
          name: "Elena R.",
          role: "Private Investigator",
          quote: "Essential tool for our forensic investigations. Highly recommend.",
          imageSrc: "http://img.b2bpic.net/free-photo/law-officer-searching-through-case-files_482257-81041.jpg",
        },
        {
          name: "Julian K.",
          role: "Cybersecurity Consultant",
          quote: "Reduces investigation time by half through automated data correlation.",
          imageSrc: "http://img.b2bpic.net/free-photo/software-technician-apartment-office-deeply-immersed-coding-close-up_482257-88613.jpg",
        },
        {
          name: "Sarah L.",
          role: "Data Analyst",
          quote: "The platform interface is intuitive yet covers incredibly deep data metrics.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-holding-tablet_23-2149178457.jpg",
        },
        {
          name: "Derek B.",
          role: "Risk Manager",
          quote: "Provides a significant edge in risk assessment and intelligence gathering.",
          imageSrc: "http://img.b2bpic.net/free-photo/cyber-investigation-specialist-working-governmental-hacking-room_482257-115485.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqTwoColumn
      tag="Common Questions"
      title="Intelligence Insights"
      description="Clear answers regarding platform capabilities and access."
      items={[
        {
          question: "What is the primary scope of the data searched?",
          answer: "The platform accesses a diverse set of open-source and deep-web databases.",
        },
        {
          question: "Is the search activity anonymous?",
          answer: "Yes, we prioritize operator privacy through encrypted routing.",
        },
        {
          question: "Can I integrate the API into my own software?",
          answer: "Full API integration packages are available for enterprise tiers.",
        },
        {
          question: "How often are the databases updated?",
          answer: "Most indexes are refreshed in near-real-time intervals.",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Get Started"
      text="Join the premier OSINT network."
      primaryButton={{
        text: "Contact Support",
        href: "mailto:info@theblackgoat.it",
      }}
      secondaryButton={{
        text: "Request Demo",
        href: "#",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
