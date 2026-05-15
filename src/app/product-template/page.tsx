"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { Zap, ShieldCheck, Truck, Star } from "lucide-react";

export default function ProductTemplatePage() {
  return (
    <ThemeProvider 
      defaultButtonVariant="text-stagger" 
      defaultTextAnimation="entrance-slide" 
      borderRadius="rounded" 
      contentWidth="medium" 
      sizing="medium" 
      background="circleGradient" 
      cardStyle="glass-elevated" 
      primaryButtonStyle="gradient" 
      secondaryButtonStyle="glass" 
      headingFontWeight="normal"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleApple
            navItems={[{ name: "Home", id: "/" }, { name: "Products", id: "/#products" }]} 
            brandName="NUVIXO"
          />
        </div>
        <main className="pt-32 pb-16 px-6 max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="aspect-square bg-slate-100 rounded-2xl overflow-hidden">
               <img src="http://img.b2bpic.net/free-photo/modern-silver-smartphone-levitating-with-blank-screen-isolated-white-background_187299-46255.jpg" alt="Product" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-bold mb-2">Premium Smart Gadget X</h1>
                <div className="flex items-center gap-2 text-amber-500">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <span className="text-slate-500 text-sm font-medium">(128 reviews)</span>
                </div>
              </div>
              <p className="text-xl font-semibold">AED 1,899</p>
              <p className="text-slate-600">High-performance tech designed for your daily needs. Experience seamless connectivity and durable build quality.</p>
              <button className="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors">Purchase Now</button>
            </div>
          </div>

          <div className="mt-24 space-y-12">
            <h2 className="text-3xl font-semibold">Features</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[ { icon: Zap, title: "Fast Performance" }, { icon: ShieldCheck, title: "Certified Quality" }, { icon: Truck, title: "Free UAE Delivery" } ].map((feat, i) => (
                <div key={i} className="p-6 border rounded-2xl">
                    <feat.icon className="w-8 h-8 mb-4" />
                    <h3 className="font-semibold">{feat.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </main>
        <div id="footer" data-section="footer">
          <FooterLogoReveal
            logoText="NUVIXO"
            leftLink={{ text: "Terms", href: "#" }}
            rightLink={{ text: "Privacy", href: "#" }}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}