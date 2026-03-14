import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-black text-gray-400 px-10 md:px-24 py-12">
       <div className="flex gap-6 text-xl mb-6">
        <FaFacebookF/>
        <FaInstagram/>
        <FaTwitter/>
        <FaYoutube/>
       </div>

       <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
         <ul className="space-y-2">
          <li>Audio and Subtitles</li>
          <li>Media Center</li>
          <li>Privacy</li>
          <li>Contact Us</li>
         </ul>

         <ul className="space-y-2">
          <li>Audio Description</li>
          <li>Investor Relations</li>
          <li>Legal Notices</li>
        </ul>

        <ul className="space-y-2">
          <li>Help Center</li>
          <li>Jobs</li>
          <li>Cookie Preferences</li>
        </ul>

        <ul className="space-y-2">
          <li>Gift Cards</li>
          <li>Terms of Use</li>
          <li>Corporate Information</li>
        </ul>
       </div>

       <button className="border border-gray-500 text-sm px-4 py-1 mt-8">
        Service Code
      </button>

      <p className="text-xs mt-6">
        © 1997-2026 Netflix, Inc. 
      </p>
    </div>
  );
};

export default Footer;