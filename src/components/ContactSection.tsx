import React from 'react';
import { motion } from 'motion/react';
import { Phone, Linkedin, Facebook, Mail, ArrowUpRight } from 'lucide-react';
import {
  CONTACT_LINKS,
  ContactLink,
  SKILLS_HEADING_GRADIENT,
} from '../utils/portfolioLogic';

const ICONS: Record<ContactLink['kind'], React.ComponentType<{ className?: string }>> = {
  phone: Phone,
  linkedin: Linkedin,
  facebook: Facebook,
  email: Mail,
};

// Same navy-to-cyan steps as the Skills numbers, so the two white panels read as a pair.
const BADGE_GRADIENTS: Record<ContactLink['kind'], string> = {
  phone: 'linear-gradient(135deg, #0A1440 0%, #0B2A9E 100%)',
  linkedin: 'linear-gradient(135deg, #0A1F7A 0%, #0B3BD6 100%)',
  facebook: 'linear-gradient(135deg, #0B3BD6 0%, #0D8FE0 100%)',
  email: 'linear-gradient(135deg, #0B5FE0 0%, #0FB5E0 100%)',
};

// Last page of the site. The card pops in each time the visitor reaches the end.
export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative z-10 min-h-[100dvh] flex items-center justify-center px-4 sm:px-8 md:px-10 py-20 bg-transparent"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.82, y: 60 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: false, amount: 0.45 }}
        transition={{ type: 'spring', stiffness: 170, damping: 18, mass: 0.9 }}
        className="w-full max-w-5xl bg-[#FFFFFF] text-[#0C0C0C] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] px-6 sm:px-10 md:px-16 py-12 sm:py-14 md:py-20"
        style={{ boxShadow: '0 30px 90px rgba(15, 181, 224, 0.28)' }}
      >
        <h2
          id="contact-title"
          className="skills-gradient-text font-black uppercase leading-none tracking-tight text-center w-fit mx-auto"
          style={{
            fontSize: 'clamp(2.75rem, 10vw, 130px)',
            backgroundImage: SKILLS_HEADING_GRADIENT,
          }}
        >
          Contact me
        </h2>

        <ul className="mt-10 sm:mt-12 md:mt-16 max-w-3xl mx-auto flex flex-col">
          {CONTACT_LINKS.map((item) => {
            const Icon = ICONS[item.kind];
            const external = item.href.startsWith('http');
            return (
              <li
                key={item.kind}
                className="border-b last:border-b-0"
                style={{ borderColor: 'rgba(12, 12, 12, 0.15)' }}
              >
                <a
                  href={item.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 sm:gap-6 py-5 sm:py-6 px-2 sm:px-4 rounded-[24px] transition-colors duration-200 hover:bg-[#0B3BD6]/[0.06]"
                >
                  <span
                    className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full text-white transition-transform duration-200 group-hover:scale-110"
                    style={{
                      background: BADGE_GRADIENTS[item.kind],
                      boxShadow: '0 8px 18px rgba(11, 59, 214, 0.28)',
                    }}
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-xs sm:text-sm uppercase tracking-widest font-medium text-[#0B3BD6]">
                      {item.label}
                    </span>
                    <span
                      className="block font-medium text-[#0C0C0C] break-all select-text"
                      style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.4rem)' }}
                    >
                      {item.value}
                    </span>
                  </span>

                  <ArrowUpRight className="h-5 w-5 sm:h-6 sm:w-6 shrink-0 text-[#0B3BD6]/50 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0FB5E0]" />
                </a>
              </li>
            );
          })}
        </ul>
      </motion.div>
    </section>
  );
};
