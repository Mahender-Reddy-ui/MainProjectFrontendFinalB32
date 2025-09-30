import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { FaFacebook, FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-white">Job-Board Platform</h2>
          <p className="mt-4 text-sm">
            Find your dream job or hire top talent easily with our platform.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/jobs" className="hover:text-white">Jobs</Link></li>
            <li><Link to="/companies" className="hover:text-white">Companies</Link></li>
            <li><Link to="/about" className="hover:text-white">About</Link></li>
          </ul>
        </div>

        {/* Newsletter Section */}
        <div>
          <h3 className="text-lg font-semibold text-white">Stay Updated</h3>
          <p className="mt-4 text-sm">
            Subscribe to our newsletter for the latest job updates.
          </p>
          <div className="mt-4 flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 rounded-l-md focus:outline-none text-black"
            />
            <Button className="rounded-l-none">Subscribe</Button>
          </div>
        </div>
      </div>

      {/* Divider (Instead of Separator) */}
      <div className="w-full h-px bg-gray-700 my-6" />

      {/* Bottom Bar */}
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} Job Board Platform. All rights reserved.</p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white"><FaFacebook size={20} /></a>
          <a href="#" className="hover:text-white"><FaTwitter size={20} /></a>
          <a href="#" className="hover:text-white"><FaLinkedin size={20} /></a>
          <a href="#" className="hover:text-white"><FaGithub size={20} /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
