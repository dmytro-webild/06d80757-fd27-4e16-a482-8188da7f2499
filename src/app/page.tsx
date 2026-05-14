"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="largeSmallSizeLargeTitles"
        background="fluid"
        cardStyle="gradient-bordered"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Skids Media"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "gradient-bars",
      }}
      title="Elevating Digital Storytelling"
      description="Skids Media delivers high-end production and strategic media services for brands looking to make an unforgettable impact."
      kpis={[
        {
          value: "150+",
          label: "Projects Completed",
        },
        {
          value: "20+",
          label: "Global Brands",
        },
        {
          value: "98%",
          label: "Retention Rate",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "View Our Work",
          href: "#features",
        },
        {
          text: "Contact Us",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/top-view-photo-camera-indoors-still-life_23-2150630621.jpg"
      imageAlt="Cinematic media production studio"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/camera-lens-binocular-canvas-shoes-sports-bottle-retro-wooden-table_1387-38.jpg",
          alt: "Cinematic media production studio",
        },
        {
          src: "http://img.b2bpic.net/free-photo/camera-lens-binocular-canvas-shoes-sports-bottle-retro-wooden-table_1387-33.jpg",
          alt: "Camera gear",
        },
        {
          src: "http://img.b2bpic.net/free-photo/modern-dslr-camera-memory-cards-camera-lens-extension-rings-memory-card_23-2148038899.jpg",
          alt: "Modern dslr camera",
        },
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-photo-camera-indoors-still-life_23-2150630618.jpg",
          alt: "Professional setup",
        },
        {
          src: "http://img.b2bpic.net/free-photo/documents-paperwork-business-strategy-concept_53876-133728.jpg",
          alt: "Business Strategy Concept",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Professional Storytelling",
        },
        {
          type: "text",
          text: "Strategic Media",
        },
        {
          type: "text",
          text: "Global Reach",
        },
        {
          type: "text",
          text: "Cinematic Quality",
        },
        {
          type: "text",
          text: "Digital Growth",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Crafted for Impact"
      description={[
        "At Skids Media, we bridge the gap between creative vision and measurable strategy. Our team specializes in producing compelling content that resonates.",
        "We believe in the power of visual storytelling to elevate brands, inspire audiences, and drive growth in an increasingly crowded market.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Video Production",
          description: "High-end cinematic video production for brands, events, and commercials.",
          tag: "Expert",
          imageSrc: "http://img.b2bpic.net/free-photo/photovoltaics-factory-worker-using-vr-headset-monitor-system-performance_482257-119700.jpg",
        },
        {
          id: "f2",
          title: "Audio Engineering",
          description: "Precision sound design, podcast editing, and professional audio mastering.",
          tag: "Precision",
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-sound-designer-operates-control-desk-mixer-audio-software_482257-122070.jpg",
        },
        {
          id: "f3",
          title: "Digital Strategy",
          description: "Strategic marketing and content growth plans to maximize your digital footprint.",
          tag: "Strategic",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-cinema-glasses-isolated-white-background_23-2148188109.jpg",
        },
      ]}
      title="Our Specialized Services"
      description="We offer a suite of media solutions tailored to your unique requirements."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "10k+",
          title: "Hours Produced",
          description: "Total content production hours to date.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-woman-blonde-cute-girl-happy-trophy-with-red-lipstick-office-outfit_140725-161336.jpg",
        },
        {
          id: "m2",
          value: "120+",
          title: "Successful Campaigns",
          description: "Launched campaigns that met strategic goals.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-still-life-graphics-composition_23-2148991209.jpg",
        },
        {
          id: "m3",
          value: "50m+",
          title: "Reach Delivered",
          description: "Total audience reached through our campaigns.",
          imageSrc: "http://img.b2bpic.net/free-photo/securing-digital-world-cyberpunk-vision_23-2151997036.jpg",
        },
      ]}
      title="Delivering Results"
      description="Metrics that define our creative success."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Microsoft",
        "Google",
        "Amazon",
        "Netflix",
        "Adobe",
        "Spotify",
        "RedBull",
      ]}
      title="Trusted by Leaders"
      description="Companies that trust Skids Media to elevate their brand storytelling."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={true}
      testimonial="Skids Media transformed our brand identity through their exceptional storytelling skills. A true partner in growth."
      rating={5}
      author="Sarah Johnson, CEO of GlobalCorp"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-woman-working-her-office-businesswoman-sitting-with-her-notebook-writing-making_1258-194709.jpg",
          alt: "Client Profile",
        },
        {
          src: "http://img.b2bpic.net/free-photo/content-senior-businessman-with-arms-crossed_1262-1790.jpg",
          alt: "Client Profile 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-businesswoman-manager-talking-coworker-office-sitting-with-laptop_1258-194648.jpg",
          alt: "Client Profile 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-saleswoman-suit-working-office-sitting-front-laptop-businesswoman-preparing_1258-194631.jpg",
          alt: "Client Profile 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/image-successful-corporate-woman-business-clothes-sitting-office-leather-chair-front_1258-194500.jpg",
          alt: "Client Profile 5",
        },
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="blur-reveal"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "How long does a project take?",
          content: "Project timelines vary based on scope, but we typically aim for a 4-8 week turnaround for major productions.",
        },
        {
          id: "q2",
          title: "Do you work with startups?",
          content: "Absolutely! We love collaborating with forward-thinking startups to help them establish their voice.",
        },
        {
          id: "q3",
          title: "What's the process?",
          content: "Our process starts with discovery, moves through strategy and production, and ends with delivery and support.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/people-working-as-team-company_23-2149136895.jpg"
      title="Frequently Asked"
      description="Answers to common questions about our production process."
      faqsAnimation="blur-reveal"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Get in touch"
      title="Ready to tell your story?"
      description="Contact us today for a consultation and let's bring your creative vision to life."
      buttons={[
        {
          text: "Contact Us",
          href: "mailto:hello@skidsmedia.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Services",
              href: "#features",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "Twitter",
              href: "https://twitter.com",
            },
            {
              label: "Instagram",
              href: "https://instagram.com",
            },
          ],
        },
      ]}
      logoText="Skids Media"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
