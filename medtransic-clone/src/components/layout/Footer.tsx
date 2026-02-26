import { Mail, Phone, Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';
import { FOOTER_COLUMNS } from '../../constants';

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <span className="text-white font-bold text-xl">MEDTRANSIC</span>
            </div>
            <p className="text-gray-400 mb-6 text-sm">
              Expert medical billing services that maximize reimbursements, reduce denials, and accelerate your cash flow.
            </p>
            <div className="flex gap-4 mb-6">
              <a href="#" className="text-gray-400 hover:text-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors">
                <Youtube size={20} />
              </a>
            </div>
            <div className="space-y-2">
              <a href="tel:+18885008860" className="flex items-center gap-2 text-gray-400 hover:text-accent text-sm">
                <Phone size={16} />
                <span>+1 (888) 500-8860</span>
              </a>
              <a href="mailto:info@medtransic.com" className="flex items-center gap-2 text-gray-400 hover:text-accent text-sm">
                <Mail size={16} />
                <span>info@medtransic.com</span>
              </a>
            </div>
          </div>

          {/* Footer Columns */}
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="font-semibold text-lg mb-4">{column.title}</h3>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-accent transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Medtransic. All rights reserved. Empowering healthcare providers nationwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
