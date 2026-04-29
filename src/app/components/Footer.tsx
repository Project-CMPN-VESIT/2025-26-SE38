import { Leaf, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-green-500 p-2 rounded-lg">
                <Leaf className="size-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-gray-800">
                Swachh<span className="text-green-600">Setu</span>
              </span>
            </div>
            <p className="text-gray-600 max-w-md">
              Bridging communities, volunteers, NGOs, and organizations to create
              a cleaner and healthier environment for all.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/get-involved" className="text-gray-600 hover:text-green-600">
                  Get Involved
                </Link>
              </li>
              <li>
                <Link to="/educational-content" className="text-gray-600 hover:text-green-600">
                  Learn More
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-green-600">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-600">
                <Mail className="size-4 text-green-600" />
                <span className="text-sm">contact@swachhsetu.org</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <Phone className="size-4 text-green-600" />
                <span className="text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <MapPin className="size-4 text-green-600" />
                <span className="text-sm">New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-600 text-sm">
          © 2026 SwachhSetu. All rights reserved. | Committed to a cleaner tomorrow.
        </div>
      </div>
    </footer>
  );
}
