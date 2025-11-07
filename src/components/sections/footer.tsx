import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-[#FAF9F7] text-primary print:hidden">
      <div className="relative flex flex-col items-center justify-center p-8 lg:p-16 min-h-[50vh] overflow-hidden rounded-t-[2.5rem]">
        {/* Backgrounds */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#114a6e] to-[#2cb1e3]"></div>
        <div
          className="absolute top-[-50vh] left-0 right-0 bottom-[-50vh] bg-repeat opacity-50"
          style={{ backgroundImage: "url('https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/stars-14.png?')" }}
        ></div>

        {/* Clouds */}
        <Image
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/cloud-1.C_9MDCPm_Z1LbSI0-1.webp?"
          alt=""
          width={3320}
          height={2203}
          className="max-w-none pointer-events-none absolute -bottom-[50vh] -left-1/4 h-auto w-[250%] lg:-left-full lg:top-auto lg:-bottom-1/4 lg:w-[150%] xl:-left-[80%]"
          unoptimized
        />
        <Image
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d1faf37f-d1ba-4b23-bbd7-bd48e09e833f-makeitgolden-co-uk/assets/images/cloud-1.C_9MDCPm_Z1LbSI0-1.webp?"
          alt=""
          width={3320}
          height={2203}
          className="max-w-none pointer-events-none absolute -bottom-[50vh] -right-1/4 h-auto w-[250%] lg:-right-full lg:top-auto lg:-bottom-1/4 lg:w-[150%] xl:-right-[80%]"
          unoptimized
        />

        {/* Top Navigation */}
        <ul className="flex items-center flex-wrap justify-center gap-x-8 gap-y-2 relative text-white font-medium text-sm md:text-base">
          <li><Link href="/find-a-role" className="hover:opacity-50 duration-500">Find a role</Link></li>
          <li><Link href="/find-talent" className="hover:opacity-50 duration-500">Find talent</Link></li>
          <li><Link href="/about-us" className="hover:opacity-50 duration-500">About us</Link></li>
          <li><Link href="/contact-us" className="hover:opacity-50 duration-500">Contact us</Link></li>
        </ul>

        {/* "golden" Wordmark */}
        <div className="absolute bottom-0 text-[35vw] lg:text-[25vw] font-black text-black leading-none pointer-events-none">
          <div className="flex justify-center">
            <span>golden</span>
          </div>
        </div>

        {/* Bottom Bar: Legal & Socials */}
        <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-16 flex flex-wrap justify-center sm:justify-between items-end gap-x-8 gap-y-4 text-white">
          <ul className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 text-sm relative">
            <li><Link href="/terms-conditions/" className="hover:opacity-50 duration-500">Terms &amp; conditions</Link></li>
            <li><Link href="/privacy-policy/" className="hover:opacity-50 duration-500">Privacy policy</Link></li>
            <li><Link href="/equality-policy/" className="hover:opacity-50 duration-500">Equality policy</Link></li>
          </ul>
          <ul className="flex gap-4 relative">
            <li>
              <a href="https://www.linkedin.com/company/makeitgolden/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="w-6 h-6 text-white fill-white"/>
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/golden_ldn" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram className="w-6 h-6 text-white"/>
              </a>
            </li>
          </ul>
        </div>
      </div>
      
      {/* Copyright Info */}
      <div className="px-8 lg:px-16 py-4 flex flex-col md:flex-row gap-4 items-center justify-between text-primary text-xs">
        <p className="text-center md:text-left">© 2025 Golden LDN Limited. All rights reserved.</p>
        <p className="text-center md:text-right max-w-lg">Registered in England. Registered company address: 85 Great Portland Street, First Floor, London, W1W 7LT. Company number: 15359041.</p>
      </div>
    </footer>
  );
};

export default Footer;