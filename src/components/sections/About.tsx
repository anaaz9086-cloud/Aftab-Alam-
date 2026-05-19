import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const highlights = [
    "Founded by Er. Ratnesh Kumar on 21st Aug 2020",
    "Over 8 years of teaching experience",
    "Personalized attention to every student",
    "Specialized curriculum for BSEB Class 12",
    "Commitment to quality education in Ekma",
    "More than 1000 successful students"
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2 mb-12 lg:mb-0"
          >
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Ratnesh Sir Teaching" 
                className="rounded-3xl shadow-xl w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-brand-primary text-white p-8 rounded-2xl shadow-xl hidden sm:block">
                <p className="text-4xl font-display font-bold">8+</p>
                <p className="text-sm uppercase tracking-widest font-semibold opacity-80">Years Teaching</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-brand-primary mb-6">
              Our Story & Mission
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Karna Coaching Center was founded with a single vision: to provide world-class education right here in Ekma. 
              Er. Ratnesh Kumar started this journey in 2020, and since then, we have shaped the careers of over a thousand students through dedicated mentorship and innovative teaching methods.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-secondary shrink-0" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-brand-primary/5 rounded-2xl border border-brand-primary/10 italic text-gray-700">
              "Karna Coaching center is founded by Er.Ratnesh kumar. Ratnesh sir has a teaching experience of more than 8 years. He teaches all the subjects including Class 12th (BSEB)."
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
