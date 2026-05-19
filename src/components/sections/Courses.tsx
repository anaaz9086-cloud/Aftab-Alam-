import { motion } from "motion/react";
import { BookOpen, Calculator, Beaker, Globe, Languages, Lightbulb } from "lucide-react";

export default function Courses() {
  const courses = [
    {
      title: "Class 12th (BSEB)",
      icon: <BookOpen className="w-8 h-8" />,
      desc: "Complete preparation for Bihar School Examination Board with focus on core concepts and previous years' papers.",
      color: "bg-blue-50 text-blue-600 border-blue-100"
    },
    {
      title: "Mathematics",
      icon: <Calculator className="w-8 h-8" />,
      desc: "Master calculations and logic with specialized coaching for all levels of school mathematics.",
      color: "bg-orange-50 text-orange-600 border-orange-100"
    },
    {
      title: "Science",
      icon: <Beaker className="w-8 h-8" />,
      desc: "In-depth understanding of Physics, Chemistry, and Biology with practical examples.",
      color: "bg-green-50 text-green-600 border-green-100"
    },
    {
      title: "All Subjects",
      icon: <Globe className="w-8 h-8" />,
      desc: "Comprehensive coaching for lower classes covering all major subjects under one roof.",
      color: "bg-purple-50 text-purple-600 border-purple-100"
    },
    {
      title: "English & Hindi",
      icon: <Languages className="w-8 h-8" />,
      desc: "Strong focus on language skills, grammar, and literature to boost overall percentage.",
      color: "bg-red-50 text-red-600 border-red-100"
    },
    {
      title: "Guidance & Strategy",
      icon: <Lightbulb className="w-8 h-8" />,
      desc: "Motivational sessions and exam strategies to help students stay ahead of the competition.",
      color: "bg-yellow-50 text-yellow-600 border-yellow-100"
    }
  ];

  return (
    <section id="courses" className="py-20 bg-warm-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-brand-primary mb-6">
            Academic Programs
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            We offer specialized coaching for students across various levels, with a primary focus on quality teaching and student success.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`p-8 rounded-3xl border-2 transition-all hover:shadow-xl hover:-translate-y-1 ${course.color}`}
            >
              <div className="mb-6">{course.icon}</div>
              <h3 className="text-2xl font-display font-bold mb-4">{course.title}</h3>
              <p className="text-gray-700 leading-relaxed opacity-90">{course.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
