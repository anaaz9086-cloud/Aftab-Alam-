import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Aliya Naaz",
      review: "Best coaching in our ekma city",
      date: "Today",
      stars: 5,
    },
    {
      name: "Rishu Yadav",
      review: "I feel very good after joining karna coaching centre. sir is helpful and humble.",
      date: "10 months ago",
      stars: 5,
    },
    {
      name: "Priti Gupta",
      review: "I am regular student of karna coaching centre. I study in class 12th( bseb). I am fully satisfied with the teaching and guidence of Ratnesh sir.",
      date: "a year ago",
      stars: 5,
    },
    {
      name: "Student Review",
      review: "I am very happy and satisfied from the way you teach ...thanku sir",
      date: "Recent",
      stars: 5,
    },
    {
      name: "Student Review",
      review: "Osm teaching experience mind blowing.",
      date: "Recent",
      stars: 5,
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-brand-primary mb-4">
            Voices of Success
          </h2>
          <div className="flex justify-center items-center gap-2 text-brand-secondary">
            <span className="font-bold text-2xl">4.9/5</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <span className="text-gray-500 ml-2">(76 Google Reviews)</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 bg-warm-bg rounded-3xl border border-gray-100 shadow-sm relative group hover:shadow-md transition-shadow"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-brand-secondary/10 group-hover:text-brand-secondary/20 transition-colors" />
              <div className="flex text-yellow-500 mb-4">
                {[...Array(item.stars)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-gray-700 italic mb-6 leading-relaxed relative z-10">"{item.review}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold">
                  {item.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-brand-primary">{item.name}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">{item.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
