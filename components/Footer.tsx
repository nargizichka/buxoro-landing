
'use client';

import Link from 'next/link';
import { useTranslation } from '@/lib/i18n';
import Image from "next/image";

const Footer = () => {
  const footerTranslations = useTranslation('footer');
  return (
    <footer className="bg-gradient-to-r from-emerald-900 to-teal-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Logo and Description */}
          <div className="sm:col-span-2 lg:col-span-3">
            <div className="flex items-center space-x-2 sm:space-x-3 mb-4 sm:mb-6">
              {/*<div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center">*/}
              {/*  <i className="ri-mosque-line text-white text-xl sm:text-2xl"></i>*/}
              {/*</div>*/}
              {/*<span className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: 'var(--font-pacifico)' }}>*/}
              {/*  {footerTranslations.logoText}*/}
              {/*</span>*/}
              <Image src='/logo3.png' width={48} height={48} alt="Buxoro Ziyoratgohlari Logo" className="w-12 h-12 sm:w-12 sm:h-12 object-contain" />
            </div>
            <p className="text-white/80 text-sm sm:text-lg leading-relaxed max-w-md mb-4 sm:mb-6">
              {footerTranslations.description}
            </p>
            
            {/* Social Media Icons */}
            {/*<div className="flex flex-wrap gap-2 sm:gap-4">*/}
            {/*  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">*/}
            {/*    <i className="ri-facebook-fill text-white text-sm sm:text-base"></i>*/}
            {/*  </div>*/}
            {/*  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">*/}
            {/*    <i className="ri-instagram-line text-white text-sm sm:text-base"></i>*/}
            {/*  </div>*/}
            {/*  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">*/}
            {/*    <i className="ri-youtube-line text-white text-sm sm:text-base"></i>*/}
            {/*  </div>*/}
            {/*  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">*/}
            {/*    <i className="ri-telegram-line text-white text-sm sm:text-base"></i>*/}
            {/*  </div>*/}
            {/*</div>*/}
          </div>

          {/* Pages Links */}
          <div>
            <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">{footerTranslations.pages}</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link href="/" className="text-white/80 hover:text-white transition-colors text-sm sm:text-base">
                  {footerTranslations.home}
                </Link>
              </li>
              <li>
                <Link href="/ziyoratgohlar" className="text-white/80 hover:text-white transition-colors text-sm sm:text-base">
                  {footerTranslations.shrines}
                </Link>
              </li>
              <li>
                <Link href="/3d" className="text-white/80 hover:text-white transition-colors text-sm sm:text-base">
                  {footerTranslations.threeDView}
                </Link>
              </li>
              {/*<li>*/}
              {/*  <Link href="/interactive" className="text-white/80 hover:text-white transition-colors text-sm sm:text-base">*/}
              {/*    {footerTranslations.interactive}*/}
              {/*  </Link>*/}
              {/*</li>*/}
              <li>
                <Link href="/about" className="text-white/80 hover:text-white transition-colors text-sm sm:text-base">
                  {footerTranslations.about}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          {/*<div>*/}
          {/*  <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">{footerTranslations.contact}</h3>*/}
          {/*  <div className="space-y-2 sm:space-y-3">*/}
          {/*    <div className="flex items-start space-x-2 sm:space-x-3">*/}
          {/*      <i className="ri-map-pin-line text-emerald-300 text-sm sm:text-base mt-1"></i>*/}
          {/*      <span className="text-white/80 text-sm sm:text-base">{footerTranslations.address}</span>*/}
          {/*    </div>*/}
          {/*    <div className="flex items-start space-x-2 sm:space-x-3">*/}
          {/*      <i className="ri-mail-line text-emerald-300 text-sm sm:text-base mt-1"></i>*/}
          {/*      <span className="text-white/80 text-sm sm:text-base break-all">{footerTranslations.email}</span>*/}
          {/*    </div>*/}
          {/*    <div className="flex items-start space-x-2 sm:space-x-3">*/}
          {/*      <i className="ri-phone-line text-emerald-300 text-sm sm:text-base mt-1"></i>*/}
          {/*      <span className="text-white/80 text-sm sm:text-base">{footerTranslations.phone}</span>*/}
          {/*    </div>*/}
          {/*    <div className="flex items-start space-x-2 sm:space-x-3">*/}
          {/*      <i className="ri-time-line text-emerald-300 text-sm sm:text-base mt-1"></i>*/}
          {/*      <span className="text-white/80 text-sm sm:text-base">{footerTranslations.openHours}</span>*/}
          {/*    </div>*/}
          {/*  </div>*/}
          {/*</div>*/}
        </div>

        {/* Bottom Section */}
        {/*<div className="border-t border-white/20 mt-8 sm:mt-12 pt-6 sm:pt-8">*/}
        {/*  <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">*/}
        {/*    <p className="text-white/60 text-xs sm:text-sm text-center sm:text-left">*/}
        {/*      {footerTranslations.copyright}*/}
        {/*    </p>*/}
        {/*    <div className="flex flex-wrap justify-center sm:justify-end gap-4 sm:gap-6">*/}
        {/*      <Link href="/privacy" className="text-white/60 hover:text-white text-xs sm:text-sm transition-colors">*/}
        {/*        {footerTranslations.privacyPolicy}*/}
        {/*      </Link>*/}
        {/*      <Link href="/terms" className="text-white/60 hover:text-white text-xs sm:text-sm transition-colors">*/}
        {/*        {footerTranslations.termsOfUse}*/}
        {/*      </Link>*/}
        {/*      <Link href="/help" className="text-white/60 hover:text-white text-xs sm:text-sm transition-colors">*/}
        {/*        {footerTranslations.help}*/}
        {/*      </Link>*/}
        {/*    </div>*/}
        {/*  </div>*/}
        {/*</div>*/}
      </div>
    </footer>
  );
};

export default Footer;
