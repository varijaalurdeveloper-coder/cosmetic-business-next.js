import { Mail, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#5F5E18] bg-[#263819] text-[#F8F1E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="mb-4">About Rima Cosmetics</h3>
            <p className="text-[#DDC59A]">
              100% organic handmade cosmetic products crafted with love and care for your natural beauty.
            </p>
          </div>

          <div>
            <h3 className="mb-4">Contact Us</h3>
            <div className="space-y-2 text-[#DDC59A]">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>9629354868</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>rimaorganiccosmetics@gmail.com</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-1" />
                <span>
                  Tejas Lakeview apartments,<br />
                  Manthopo Salai, Siruseri,<br />
                  Chennai, Tamil Nadu
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4">Quick Links</h3>
            <ul className="space-y-2 text-[#DDC59A]">
              <li><Link href="/about" className="transition-colors hover:text-[#C99241]">About Us</Link></li>
              <li><Link href="/products" className="transition-colors hover:text-[#C99241]">Products</Link></li>
              <li><Link href="/contact" className="transition-colors hover:text-[#C99241]">Contact</Link></li>
              <li><Link href="/login" className="transition-colors hover:text-[#C99241]">Login</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-[#5F5E18] pt-8 text-center text-[#DDC59A]">
          <p>&copy; {new Date().getFullYear()} Rima Cosmetics. All rights reserved.</p>
          <p className="mt-2">Owner: Mounica MK</p>
        </div>
      </div>
    </footer>
  );
}
