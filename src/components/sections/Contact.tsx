import { motion } from "motion/react";
import { Phone, MapPin, Clock, MessageSquare, ExternalLink } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-brand-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-display font-bold mb-8">
              Visit Us Today
            </h2>
            <p className="text-lg text-white/80 mb-12 leading-relaxed">
              Have questions about admissions or subjects? Drop by our center or give us a call. We're here to help you achieve your academic goals.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="p-4 bg-white/10 rounded-2xl">
                  <MapPin className="w-6 h-6 text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Our Location</h4>
                  <p className="text-white/70">Near shankar icecream, Hans Raj Pur, Ekma, Bihar 841208</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="p-4 bg-white/10 rounded-2xl">
                  <Phone className="w-6 h-6 text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Call Us</h4>
                  <p className="text-white/70">082403 65746</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="p-4 bg-white/10 rounded-2xl">
                  <Clock className="w-6 h-6 text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Opening Hours</h4>
                  <p className="text-white/70">Open Closes 5 pm (Daily)</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <a 
                href="tel:08240365746"
                className="bg-brand-secondary hover:bg-brand-secondary/90 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <a 
                href="https://wa.me/918240365746"
                target="_blank"
                rel="noreferrer"
                className="bg-[#25D366] hover:bg-[#20ba59] text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all"
              >
                <MessageSquare className="w-5 h-5" />
                WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="h-[450px] rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl relative group"
          >
            {/* Using a static map image or iframe */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3583.567!2d84.6!3d25.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3992e5c83d6a782b%3A0xe5a3c9b6b7a6a7!2sKarna%20Coaching%20Center!5e0!3m2!1sen!2sin!4v1621345678901!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              title="Karna Coaching Center Location"
            ></iframe>
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <a 
                href="https://maps.app.goo.gl/9uKzExn9v123abcd" 
                target="_blank" 
                rel="noreferrer"
                className="bg-white text-brand-primary px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 shadow-lg"
              >
                View on Google Maps
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
