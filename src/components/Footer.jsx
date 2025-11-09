import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-richblack-700 text-white py-8 mt-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Hospital Info */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Jarurat Care</h2>
          <p>Providing compassionate care and advanced medical services since 1995.</p>
          <p className="mt-2">© 2025 Jarurat Care. All rights reserved.</p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="/about" className="hover:underline">About Us</a></li>
            <li><a href="/services" className="hover:underline">Services</a></li>
            <li><a href="/appointments" className="hover:underline">Book Appointment</a></li>
            <li><a href="/contact" className="hover:underline">Contact</a></li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Contact Us</h2>
          <p>123 Health Street, Mumbai, India</p>
          <p>Phone: +91 99999 99999</p>
          <p>Email: info@jaruratcare.in</p>
          <div className="flex space-x-4 mt-4">
            <a href="#" aria-label="Facebook" className="hover:text-blue-300">📘</a>
            <a href="#" aria-label="Twitter" className="hover:text-blue-300">🐦</a>
            <a href="#" aria-label="Instagram" className="hover:text-blue-300">📸</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
