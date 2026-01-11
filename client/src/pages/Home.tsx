import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Shield, Star, Smile } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-50 pt-16 pb-32 md:pt-32 md:pb-48">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30"></div>
        
        <div className="container relative mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto space-y-8"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm tracking-wide">
              Welcome to Modern Dentistry
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-foreground text-balance">
              Your Smile is Our <br/><span className="text-primary relative inline-block">
                Masterpiece
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Experience gentle, personalized care in a state-of-the-art facility. 
              Mr & Mrs Dentist combine expertise with compassion for your best smile.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/book">
                <Button size="lg" className="rounded-full px-8 h-12 text-base shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 transition-all hover:-translate-y-1">
                  Book Appointment <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" size="lg" className="rounded-full px-8 h-12 text-base hover:bg-slate-100">
                  View Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 -mt-32 relative z-10">
            {[
              { 
                icon: Shield, 
                title: "Advanced Technology", 
                desc: "State-of-the-art equipment for precise diagnostics and painless treatments." 
              },
              { 
                icon: Star, 
                title: "Expert Care", 
                desc: "Highly qualified professionals dedicated to your oral health journey." 
              },
              { 
                icon: Smile, 
                title: "Comfort First", 
                desc: "A relaxing atmosphere designed to put you at ease from the moment you walk in." 
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-primary/20 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-12 w-12 bg-primary/5 rounded-xl flex items-center justify-center mb-6 text-primary">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services Teaser */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Dental Services</h2>
              <p className="text-muted-foreground text-lg">We offer a full range of treatments to keep your smile healthy and beautiful.</p>
            </div>
            <Link href="/services">
              <Button variant="ghost" className="text-primary hover:text-primary/80 group">
                See all services <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {['General Checkups', 'Cosmetic Whitening', 'Orthodontics', 'Dental Implants'].map((service, i) => (
              <div key={i} className="group bg-white p-6 rounded-xl border border-border/50 hover:border-primary transition-colors cursor-default">
                <div className="flex items-center justify-between mb-4">
                  <CheckCircle2 className="h-8 w-8 text-primary/20 group-hover:text-primary transition-colors" />
                </div>
                <h3 className="font-bold text-lg mb-2">{service}</h3>
                <p className="text-sm text-muted-foreground">Expert care delivered with precision and comfort in mind.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="aspect-[4/3] bg-slate-100 rounded-3xl overflow-hidden relative">
                {/* dental clinic interior modern bright clean */}
                <img 
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200" 
                  alt="Modern Dental Clinic Interior" 
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary rounded-2xl p-6 text-white shadow-xl hidden md:flex flex-col justify-center">
                <span className="text-4xl font-display font-bold mb-1">15+</span>
                <span className="text-sm opacity-90">Years of Combined Experience</span>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Meet Mr & Mrs Dentist</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Founded by Dr. John and Dr. Jane Smith, our practice is built on the philosophy that dental care should be personal, comfortable, and comprehensive.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                As a husband and wife team, we treat every patient like family. We take the time to listen to your concerns and customize treatments that fit your lifestyle.
              </p>
              <div className="pt-4">
                <Link href="/about">
                  <Button size="lg" className="rounded-full">Read Our Story</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Smile?</h2>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-10">
            Book your appointment today and take the first step towards optimal oral health.
          </p>
          <Link href="/book">
            <Button size="lg" variant="secondary" className="rounded-full px-8 h-12 text-primary font-bold shadow-lg">
              Book Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
