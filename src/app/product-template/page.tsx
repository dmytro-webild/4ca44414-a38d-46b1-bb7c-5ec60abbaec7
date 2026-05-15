"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { Zap, ShieldCheck, Truck, Star, CheckCircle, Package, Lock } from "lucide-react";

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
            <div className="aspect-square-aspect bg-slate-100 rounded-2xl overflow-hidden">
               <img src="http://img.b2bpic.net/free-photo/modern-silver-smartphone-levitating-with-blank-screen-isolated-white-background_187299-46255.jpg" alt="Product" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-bold mb-2">Premium Smart Gadget X</h1>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 py-4">
                    <div className="flex items-center text-amber-500">
                        <Star className="w-5 h-5 fill-current" />
                        <Star className="w-5 h-5 fill-current" />
                        <Star className="w-5 h-5 fill-current" />
                        <Star className="w-5 h-5 fill-current" />
                        <Star className="w-5 h-5 fill-current" />
                    </div>
                    <span className="text-slate-600 font-medium text-sm sm:text-base">4.9/5 rating • 128 verified reviews</span>
                </div>
              </div>
              <p className="text-3xl font-bold">AED 1,899</p>
              <div className="space-y-4 text-slate-700 bg-slate-50 p-6 rounded-xl">
                <div className="flex items-center gap-3">
                    <ShieldCheck className="text-blue-600" /> 
                    <span><strong>UAE Licensed Seller</strong> - 100% genuine products guaranteed.</span>
                </div>
                <div className="flex items-center gap-3">
                    <Truck className="text-blue-600" /> 
                    <span><strong>Fast Local Delivery</strong> - Free shipping across all Emirates.</span>
                </div>
                <div className="flex items-center gap-3">
                    <Lock className="text-blue-600" /> 
                    <span><strong>Secure Payment</strong> - Encrypted checkout with local payment options.</span>
                </div>
              </div>
              <button className="w-full md:w-auto px-10 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition-all">Add to Cart</button>
            </div>
          </div>

          <div className="mt-24 space-y-12">
            <h2 className="text-3xl font-semibold text-center">Why Trust Our Gear?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[ { icon: Zap, title: "Top Tier Specs" }, { icon: Package, title: "Ready to Ship" }, { icon: CheckCircle, title: "Quality Assured" } ].map((feat, i) => (
                <div key={i} className="p-8 border rounded-3xl flex flex-col items-center text-center hover:shadow-lg transition-shadow">
                    <feat.icon className="w-12 h-12 mb-6 text-blue-600" />
                    <h3 className="font-bold text-lg">{feat.title}</h3>
                    <p className="text-slate-500 mt-2">Engineered for longevity and peak daily performance in the UAE climate.</p>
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