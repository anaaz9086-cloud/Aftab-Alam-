import { GraduationCap, Facebook, Instagram, Youtube, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white py-16 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="w-10 h-10 text-brand-secondary" />
              <span className="text-2xl font-display font-bold text-brand-primary tracking-tight">Karna Coaching Center</span>
            </div>
            <p className="text-gray-500 max-w-sm leading-relaxed mb-8">
              Providing excellence in education since 2020. Our mission is to empower students through quality coaching and dedicated mentorship by Er. Ratnesh Kumar.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-brand-secondary transition-colors"><Facebook size={20} /></a>
              <a href="#" className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-brand-secondary transition-colors"><Instagram size={20} /></a>
              <a href="#" className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-brand-secondary transition-colors"><Youtube size={20} /></a>
              <a href="#" className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-brand-secondary transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-brand-primary mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-500 hover:text-brand-secondary transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-500 hover:text-brand-secondary transition-colors">About Us</a></li>
              <li><a href="#courses" className="text-gray-500 hover:text-brand-secondary transition-colors">Courses</a></li>
              <li><a href="#testimonials" className="text-gray-500 hover:text-brand-secondary transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="text-gray-500 hover:text-brand-secondary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-brand-primary mb-6 uppercase tracking-widest text-sm">Contact Info</h4>
            <ul className="space-y-4 text-gray-500">
              <li className="flex items-start gap-3">
                <span className="font-bold text-brand-secondary">A:</span>
                Near shankar icecream, Hans Raj Pur, Ekma, Bihar 841208
              </li>
              <li className="flex items-center gap-3">
                <span className="font-bold text-brand-secondary">P:</span>
                082403 65746
              </li>
              <li className="flex items-center gap-3">
                <span className="font-bold text-brand-secondary">E:</span>
                info@karnaedu.com
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Karna Coaching Center. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand-secondary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-secondary transition-colors">Terms of Service</a>
          </div>
          <p className="italic">Designed by Er. Ratnesh Kumar</p>
        </div>
      </div>
    </footer>
  );
}
