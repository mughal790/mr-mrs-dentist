import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-primary/5 py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold mb-6 text-foreground"
          >
            About Mr & Mrs Dentist
          </motion.h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We are a family-owned practice dedicated to treating our patients like family. 
            Our philosophy is simple: exceptional care, delivered with kindness.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold font-display">Our Philosophy</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2015, Mr & Mrs Dentist was born from a shared vision between Dr. John and Dr. Jane Smith. 
                  They met in dental school and bonded over a desire to change the way people experience dentistry.
                </p>
                <p>
                  We believe that visiting the dentist shouldn't be stressful. From our calming waiting area to 
                  our gentle chairside manner, every detail is designed for your comfort.
                </p>
                <p>
                  We use the latest technology not just for efficiency, but to ensure minimally invasive treatments 
                  and better outcomes for your long-term health.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                {/* friendly dentist team male and female doctors smiling portrait */}
                <img 
                  src="https://pixabay.com/get/gde39dbf14ca6b41d4f1c5338046d3c76eb58660a129fd558732c76588cc7afe747d7acfae87e6cf6ff5c2b4514cb3c5c4dce94e3c0212be5b1a259be26e4440d_1280.jpg" 
                  alt="Dr. John and Dr. Jane Smith" 
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 font-display">Meet The Doctors</h2>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {[
              {
                name: "Dr. John Smith",
                title: "Cosmetic Specialist",
                bio: "Dr. John specializes in cosmetic dentistry and full mouth reconstruction. He loves helping patients rediscover their confidence through their smiles."
              },
              {
                name: "Dr. Jane Smith",
                title: "Orthodontics & Pediatrics",
                bio: "Dr. Jane has a special gift for working with children and anxious patients. Her gentle approach makes even complex procedures feel manageable."
              }
            ].map((doctor, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-border/50 text-center"
              >
                <div className="w-32 h-32 bg-slate-200 rounded-full mx-auto mb-6 overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary text-3xl font-bold">
                    {doctor.name.split(' ')[1][0]}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2">{doctor.name}</h3>
                <p className="text-primary font-medium mb-4">{doctor.title}</p>
                <p className="text-muted-foreground leading-relaxed">{doctor.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
