import Link from "next/link";
import { Instagram, Youtube, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1A0A0F] text-white pt-20 pb-8 border-t border-rosePink/20">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        <div className="col-span-1 md:col-span-2">
          <Link href="/">
            <span className="font-playfair italic text-3xl font-bold text-accent">
              RK Weddings
            </span>
          </Link>
          <p className="font-playfair italic text-xl mt-4 text-white/80 max-w-sm">
            "We Don't Just Capture Moments. We Create Timeless Stories."
          </p>
          <div className="flex gap-4 mt-8">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors">
              <Youtube size={18} />
            </a>
            <a href="https://wa.me/919827687105" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors">
              <Phone size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-poppins font-medium text-gold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
          <ul className="space-y-4">
            <li><Link href="/portfolio" className="font-poppins font-light text-white/70 hover:text-accent transition-colors">Portfolio</Link></li>
            <li><Link href="/services" className="font-poppins font-light text-white/70 hover:text-accent transition-colors">Services</Link></li>
            <li><Link href="/about" className="font-poppins font-light text-white/70 hover:text-accent transition-colors">About</Link></li>
            <li><Link href="/contact" className="font-poppins font-light text-white/70 hover:text-accent transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-poppins font-medium text-gold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <Phone size={18} className="text-accent shrink-0 mt-1" />
              <a href="tel:+919827687105" className="font-poppins font-light text-white/70 hover:text-white transition-colors">
                +91 98276 87105
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={18} className="text-accent shrink-0 mt-1" />
              <a href="mailto:rkphotostudio.2011@gmail.com" className="font-poppins font-light text-white/70 hover:text-white transition-colors break-all">
                rkphotostudio.2011@gmail.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-accent shrink-0 mt-1" />
              <span className="font-poppins font-light text-white/70">
                Serving all over India, based locally.
              </span>
            </li>
          </ul>
        </div>

      </div>

      <div className="container mx-auto px-6 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between">
        <p className="font-poppins font-light text-sm text-white/50">
          © {new Date().getFullYear()} RK Weddings. All rights reserved.
        </p>
        <p className="font-poppins font-light text-sm text-white/50 mt-2 md:mt-0 flex items-center gap-1">
          Crafted with <span className="text-accent">♥</span> in India 🇮🇳
        </p>
      </div>
    </footer>
  );
}
