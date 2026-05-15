"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Award, CreditCard, Headphones, Lock, MapPin, ShieldCheck, Truck, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeLargeTitles"
        background="circleGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "Support",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="NUVIXO"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "gradient-bars",
      }}
      title="Smart Gadgets. Everyday Essentials."
      description="Premium tech built for your lifestyle in the UAE. Reliable, fast, and licensed."
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/office-desktop-with-laptop_23-2148179101.jpg?_wi=1"
      imageAlt="minimalist desk setup"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-smiling-waitress_107420-12307.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/middle-aged-hispanic-business-person_23-2151098592.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-female-dentist-dentistry-concept-dental-treatment_169016-67131.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-positive-businesswoman_1098-3531.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-young-professional-businesswoman-looking-upper-left-corner-with-hopeful-face-expression-standing-white_176420-41313.jpg",
          alt: "Customer 5",
        },
      ]}
      avatarText="Trusted by 10,000+ happy customers"
      marqueeItems={[
        {
          type: "text-icon",
          text: "24h Express Delivery",
          icon: Truck,
        },
        {
          type: "text-icon",
          text: "100% Authentic Products",
          icon: ShieldCheck,
        },
        {
          type: "text-icon",
          text: "Secure Checkout",
          icon: Lock,
        },
        {
          type: "text-icon",
          text: "Customer Support",
          icon: Headphones,
        },
        {
          type: "text-icon",
          text: "UAE Wide Coverage",
          icon: MapPin,
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="split-description"
      useInvertedBackground={false}
      features={[
        {
          title: "Fast UAE Delivery",
          description: "Get your gadgets delivered across all Emirates in record time.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-vector/elementos-del-comercio-electronico_1085-849.jpg",
          },
          items: [
            {
              icon: Zap,
              text: "Next day dispatch",
            },
            {
              icon: Truck,
              text: "Reliable courier",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/office-desktop-with-laptop_23-2148179101.jpg?_wi=2",
          imageAlt: "delivery van icon",
        },
        {
          title: "UAE Licensed Business",
          description: "Shop with complete confidence knowing we operate legally within the UAE.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-vector/shields-stars-set-line-flat-style_78370-10772.jpg",
          },
          items: [
            {
              icon: ShieldCheck,
              text: "Verified seller",
            },
            {
              icon: Award,
              text: "Quality assured",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/cybersecurity-lock-with-digital-particles_23-2152004084.jpg",
          imageAlt: "delivery van icon",
        },
        {
          title: "Secure Payments",
          description: "Safe, encrypted checkouts with support for all local payment methods.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/still-life-robotic-vacuum_23-2151108309.jpg?_wi=1",
          },
          items: [
            {
              icon: CreditCard,
              text: "Apple Pay/Card",
            },
            {
              icon: Lock,
              text: "SSL Encrypted",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/modern-silver-smartphone-levitating-with-blank-screen-isolated-white-background_187299-46255.jpg?_wi=1",
          imageAlt: "delivery van icon",
        },
      ]}
      title="Why Choose NUVIXO?"
      description="We are your trusted, locally licensed partner for all things tech in the UAE."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Noise Cancelling Headphones",
          price: "AED 299",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-robotic-vacuum_23-2151108309.jpg?_wi=2",
        },
        {
          id: "p2",
          name: "Sleek Smartphone X",
          price: "AED 1,899",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-silver-smartphone-levitating-with-blank-screen-isolated-white-background_187299-46255.jpg?_wi=2",
        },
        {
          id: "p3",
          name: "Ultra Smartwatch",
          price: "AED 499",
          imageSrc: "http://img.b2bpic.net/free-photo/sporty-woman-with-smartwatch-beach_23-2147803055.jpg",
        },
        {
          id: "p4",
          name: "Portable Power Bank",
          price: "AED 129",
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-office-with-virtual-reality-headset_23-2148764165.jpg",
        },
        {
          id: "p5",
          name: "Wireless Ergonomic Mouse",
          price: "AED 89",
          imageSrc: "http://img.b2bpic.net/free-photo/desk-gadgets_181624-23300.jpg",
        },
        {
          id: "p6",
          name: "Fast Charger Adapter",
          price: "AED 59",
          imageSrc: "http://img.b2bpic.net/free-photo/wireless-headphones_93675-128034.jpg",
        },
      ]}
      title="Trending Now"
      description="Discover our most popular gadgets of the month."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Dubai Mall Tech",
        "Abu Dhabi Gadgets",
        "Sharjah Electronics",
        "Tech Hub UAE",
        "Smart Shopper",
        "Quick Deliveries",
        "Quality Techs",
      ]}
      title="Trusted by UAE Shoppers"
      description="Join thousands of satisfied customers across Dubai, Abu Dhabi, and beyond."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="Our Impact"
      tag="Milestones"
      metrics={[
        {
          id: "m1",
          value: "10,000+",
          description: "Happy UAE Customers",
        },
        {
          id: "m2",
          value: "24h",
          description: "Average Dispatch Time",
        },
        {
          id: "m3",
          value: "100%",
          description: "Verified Products",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "Amazing Service",
          quote: "Received my order in Dubai in just one day. Extremely happy with the quality!",
          name: "Ahmed R.",
          role: "Dubai",
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-glasses-portrait_1262-1461.jpg",
        },
        {
          id: "2",
          title: "Highly Recommend",
          quote: "Authentic products and great prices. Will definitely order again.",
          name: "Sara K.",
          role: "Abu Dhabi",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-woman-standing-with-coffee-busy-street-smiling-camera_1258-123421.jpg",
        },
        {
          id: "3",
          title: "Trustworthy Seller",
          quote: "It is hard to find reliable tech sellers in the UAE. Nuvixo is definitely one of them.",
          name: "Khalid M.",
          role: "Sharjah",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-girl-takes-selfie-with-her-phone-emotions-concept_169016-64227.jpg",
        },
        {
          id: "4",
          title: "Top Notch Quality",
          quote: "Gadgets are exactly as described on the website. Fast delivery as promised.",
          name: "Layla H.",
          role: "Dubai",
          imageSrc: "http://img.b2bpic.net/free-photo/positive-young-man-holding-tablet-computer_1262-18586.jpg",
        },
        {
          id: "5",
          title: "Great Experience",
          quote: "The team was very responsive when I had a question about shipping.",
          name: "Omar F.",
          role: "Ajman",
          imageSrc: "http://img.b2bpic.net/free-photo/successful-young-man-stylish-hat-relaxing-alone-cozy-cafeteria-lunch-break-looking-with-happy-expression_273609-1935.jpg",
        },
      ]}
      title="Customer Stories"
      description="Hear what our UAE customers have to say about NUVIXO."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "Where do you ship?",
          content: "We ship to all seven Emirates in the UAE.",
        },
        {
          id: "f2",
          title: "How long does delivery take?",
          content: "Orders are typically dispatched within 24 hours.",
        },
        {
          id: "f3",
          title: "Is NUVIXO licensed?",
          content: "Yes, NUVIXO is a fully licensed UAE business.",
        },
        {
          id: "f4",
          title: "Can I return items?",
          content: "We have a hassle-free return policy within 14 days.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Answers to commonly asked questions about our UAE operations."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Newsletter"
      title="Stay Connected"
      description="Sign up for exclusive UAE tech offers and updates."
      buttonText="Subscribe"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="NUVIXO"
      leftLink={{
        text: "Terms of Service",
        href: "#",
      }}
      rightLink={{
        text: "Privacy Policy",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
