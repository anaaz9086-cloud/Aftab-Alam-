import { motion } from "motion/react";
import { Star, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <span className="font-medium text-gray-600">4.9 (76+ Reviews)</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-display font-black text-brand-primary leading-[1.1] mb-6">
              Empowering Minds, <br />
              <span className="text-brand-secondary italic">Building Futures.</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
              Karna Coaching Center brings 8+ years of excellence to Ekma. 
              Led by Er. Ratnesh Kumar, we specialize in BSEB Class 12 and comprehensive subject mastery.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#courses"
                className="inline-flex items-center justify-center px-8 py-4 bg-brand-primary text-white rounded-full font-bold text-lg hover:bg-brand-primary/90 transition-all group"
              >
                Explore Courses
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-brand-primary text-brand-primary rounded-full font-bold text-lg hover:bg-brand-primary/5 transition-all"
              >
                Contact Us
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8 border-t border-gray-200 pt-8">
              <div>
                <p className="text-3xl font-display font-bold text-brand-primary">1000+</p>
                <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Students</p>
              </div>
              <div>
                <p className="text-3xl font-display font-bold text-brand-primary">8+</p>
                <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Years Exp.</p>
              </div>
              <div>
                <p className="text-3xl font-display font-bold text-brand-primary">2020</p>
                <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Founded</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl skew-y-1 bg-white p-2">
              <img 
                src="https://images.unsplash.com/photo-1541339907198-e08759dfc3f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Coaching Center Building" 
                className="w-full h-auto object-cover aspect-[4/3] rounded-xl"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-secondary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-brand-accent/20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
