import React from 'react';
import { Monitor } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-12 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <Monitor className="text-blue-600" />
          <span className="font-bold text-xl text-white">ModernWeb AI</span>
        </div>
        <p className="text-center md:text-left">
          © 2026 ModernWeb AI. All rights reserved. Built with AI for local businesses.
        </p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition">Twitter</a>
          <a href="#" className="hover:text-white transition">LinkedIn</a>
          <a href="#" className="hover:text-white transition">Instagram</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
