import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Ready to upgrade your web presence? Contact us today for a free consultation and quote.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-6">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-gray-400">Email us at</p>
                  <p className="font-semibold">hello@modernwebai.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-gray-400">Call us at</p>
                  <p className="font-semibold">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-gray-400">Visit us</p>
                  <p className="font-semibold">123 AI Boulevard, Tech City</p>
                </div>
              </div>
            </div>
          </div>
          <form className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label htmlFor="name" className="sr-only">Your Name</label>
                <input id="name" type="text" placeholder="Your Name" aria-label="Your Name" className="bg-slate-800 border border-slate-700 rounded-md px-4 py-3 focus:outline-none focus:border-blue-500 transition" />
              </div>
              <div className="flex flex-col">
                <label htmlFor="email" className="sr-only">Your Email</label>
                <input id="email" type="email" placeholder="Your Email" aria-label="Your Email" className="bg-slate-800 border border-slate-700 rounded-md px-4 py-3 focus:outline-none focus:border-blue-500 transition" />
              </div>
            </div>
            <div className="flex flex-col">
              <label htmlFor="subject" className="sr-only">Subject</label>
              <input id="subject" type="text" placeholder="Subject" aria-label="Subject" className="w-full bg-slate-800 border border-slate-700 rounded-md px-4 py-3 focus:outline-none focus:border-blue-500 transition" />
            </div>
            <div className="flex flex-col">
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea id="message" placeholder="Message" aria-label="Message" rows="4" className="w-full bg-slate-800 border border-slate-700 rounded-md px-4 py-3 focus:outline-none focus:border-blue-500 transition"></textarea>
            </div>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-md transition duration-300">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
