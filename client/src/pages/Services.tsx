import { motion } from "framer-motion";
import { Check, ShieldCheck, Sparkles, Stethoscope, HeartPulse, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const services = [
  {
    icon: Stethoscope,
    title: "Routine Checkups",
    description: "Regular examinations to maintain optimal oral health and catch issues early.",
    features: ["Digital X-rays", "Oral Cancer Screening", "Gum Health Assessment"]
  },
  {
    icon: Sparkles,
    title: "Teeth Whitening",
    description: "Professional whitening treatments to brighten your smile safely and effectively.",
    features: ["In-Office Treatment", "Take-Home Kits", "Stain Removal"]
  },
  {
    icon: ShieldCheck,
    title: "Root Canal Therapy",
    description: "Advanced endodontic treatment to save infected teeth and relieve pain.",
    features: ["Pain Management", "Microscopic Precision", "Tooth Preservation"]
  },
  {
    icon: Smile,
    title: "Orthodontics",
    description: "Straighten your teeth with modern solutions including clear aligners.",
    features: ["Invisalign", "Traditional Braces", "Retainers"]
  },
  {
    icon: HeartPulse,
    title: "Emergency Care",
    description: "Immediate attention for dental emergencies when you need it most.",
    features: ["Same-Day Appointments", "Toothache Relief", "Broken Tooth Repair"]
  }
];

export default function Services() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-border/40">
        <div className="container mx-auto px-4 py-16 md:py-24 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            Our Services
          </motion.h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive dental care tailored to your unique needs.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-border/50 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="bg-primary/5 p-4 rounded-2xl group-hover:bg-primary/10 transition-colors">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                    {service.description}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm font-medium text-slate-700">
                        <Check className="h-4 w-4 text-primary mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="w-full md:w-auto mt-4 md:mt-0">
                  <Link href="/book">
                    <Button variant="outline" className="w-full md:w-auto rounded-full">
                      Book Now
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
