import { motion } from "motion/react";

export default function Gallery() {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1577891729319-f4871de65df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      caption: "Our Classroom Environment"
    },
    {
      url: "https://images.unsplash.com/photo-1524178232363-1fb28f74b0cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      caption: "Building Excellence"
    },
    {
      url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      caption: "Group Learning Sessions"
    },
    {
      url: "https://images.unsplash.com/photo-1511629091441-ee46146481b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      caption: "Teacher's Day Celebrations"
    },
    {
      url: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      caption: "Exam Preparation Hall"
    },
    {
      url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      caption: "Success Celebrations"
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-warm-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-brand-primary mb-4">
            Life at Karna Coaching
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Take a glimpse into our campus, classrooms, and the vibrant student community at Ekma.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-2xl shadow-md aspect-[4/3]"
            >
              <img 
                src={img.url} 
                alt={img.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white font-bold text-lg">{img.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
