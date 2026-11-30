import React, { useState } from 'react';
import {
  Mail,
  MessageCircle,
  Linkedin,
  Github,
  Instagram,
  Youtube,
  Globe,
  ChevronLeft,
  ChevronRight,
  type LucideIcon,
} from 'lucide-react';
import { TEAM_MEMBERS } from '../data/teamMembers.ts';

interface SocialLinkProps {
  href: string;
  label: string;
  icon: LucideIcon;
  quiet?: boolean;
}

const SocialLink: React.FC<SocialLinkProps> = ({ href, label, icon: Icon, quiet }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[11px] font-bold uppercase tracking-widest transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black ${
      quiet ? 'border-neutral-300 bg-neutral-50 text-black' : 'border-neutral-300 text-black'
    } hover:border-black hover:bg-black hover:text-white`}
  >
    <Icon size={14} strokeWidth={2} aria-hidden="true" />
    {label} ↗
  </a>
);

export const AboutUsPage: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = TEAM_MEMBERS.length;

  const goTo = (index: number) => {
    setCurrentIndex((index + total) % total);
  };

  const onCarouselKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(currentIndex - 1);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(currentIndex + 1);
    }
  };

  return (
    <div className="relative z-1 min-h-screen pt-24 sm:pt-28 pb-20 px-5 sm:px-8 md:px-12 max-w-6xl mx-auto">

      {/* القسم العلوي */}
      <div className="mb-12 sm:mb-16">
        <div className="text-base md:text-lg font-bold font-mono tracking-widest text-neutral-500 uppercase mb-3">
          ATHAR TEAM
        </div>
        <h1
          className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight text-black mb-6 max-w-4xl leading-tight"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          We engineer the future of smart mechatronic systems.
        </h1>
        <p className="text-lg sm:text-xl text-neutral-700 max-w-3xl font-light leading-relaxed">
          <strong className="font-medium text-black">ATHAR</strong> is a specialized engineering team dedicated entirely to the technical advancement of Mechatronics. We bridge the gap between heavy industrial hardware and intelligent software to build robust, autonomous, and highly efficient physical systems.
        </p>
      </div>

      {/* قسم الدومينات الثلاثة */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="p-7 rounded-3xl bg-white/95 backdrop-blur-md border border-neutral-200/80 shadow-xs">
          <div className="text-xs font-mono tracking-wider text-neutral-400 mb-2">DOMAIN 01</div>
          <h3 className="text-xl font-medium tracking-tight text-black mb-3">Industrial Automation</h3>
          <p className="text-sm text-neutral-600 leading-relaxed">
            Designing robust control systems for the modern industry. We specialize in classic control panels, PLCs, and SCADA architectures to optimize and secure heavy industrial processes.
          </p>
        </div>
        <div className="p-7 rounded-3xl bg-white/95 backdrop-blur-md border border-neutral-200/80 shadow-xs">
          <div className="text-xs font-mono tracking-wider text-neutral-400 mb-2">DOMAIN 02</div>
          <h3 className="text-xl font-medium tracking-tight text-black mb-3">Robotics</h3>
          <p className="text-sm text-neutral-600 leading-relaxed">
            Building intelligent, dynamic machines. From autonomous navigation algorithms to complex kinematics, we bring hardware to life using advanced control theory and computer vision.
          </p>
        </div>
        <div className="p-7 rounded-3xl bg-white/95 backdrop-blur-md border border-neutral-200/80 shadow-xs">
          <div className="text-xs font-mono tracking-wider text-neutral-400 mb-2">DOMAIN 03</div>
          <h3 className="text-xl font-medium tracking-tight text-black mb-3">Embedded Systems</h3>
          <p className="text-sm text-neutral-600 leading-relaxed">
            Developing the brain inside the machine. We write precise, low-level firmware in C++ and Python for microcontrollers, ensuring seamless real-time communication between sensors and actuators.
          </p>
        </div>
      </div>

      {/* قسم الأعضاء */}
      <div className="mt-24 mb-16">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-neutral-200">
          <span className="text-sm md:text-base font-bold font-mono tracking-widest text-neutral-500 uppercase">
            MEET OUR MEMBERS
          </span>
          <span className="text-xs font-mono tracking-widest text-neutral-400" aria-live="polite">
            {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Team members"
          tabIndex={0}
          onKeyDown={onCarouselKeyDown}
          className="relative overflow-hidden rounded-3xl bg-white border border-neutral-200/80 shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black"
        >
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {TEAM_MEMBERS.map((member, idx) => (
              <div
                key={member.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${total}`}
                aria-hidden={idx !== currentIndex}
                inert={idx !== currentIndex}
                className="w-full flex-shrink-0 flex flex-col md:flex-row min-h-[450px]"
              >
                <div className="md:w-2/5 bg-neutral-50 border-b md:border-b-0 md:border-r border-neutral-200/80 flex items-center justify-center relative overflow-hidden aspect-[4/5] md:aspect-auto md:min-h-[460px]">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      width={member.imageWidth}
                      height={member.imageHeight}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  ) : (
                    <span className="text-xs font-mono text-neutral-400 tracking-widest text-center z-10">
                      [ IMAGE PLACEHOLDER <br/> MEMBER {idx + 1} ]
                    </span>
                  )}
                </div>

                <div className="md:w-3/5 p-8 md:p-12 flex flex-col justify-center">
                  {member.name ? (
                    <>
                      <h3 className="text-3xl md:text-4xl font-bold text-black mb-1 tracking-tight">{member.name}</h3>
                      <div className="text-sm md:text-base font-mono text-neutral-500 mb-2">{member.role}</div>
                      <div className="text-xs text-neutral-400 uppercase tracking-widest mb-6">{member.major}</div>

                      <p className="text-sm md:text-base text-neutral-600 leading-relaxed mb-8">
                        {member.description}
                      </p>

                      <div className="flex flex-wrap gap-3">
                        {member.linkedin && <SocialLink href={member.linkedin} label="LinkedIn" icon={Linkedin} />}
                        {member.github && <SocialLink href={member.github} label="GitHub" icon={Github} />}
                        {member.instagram && <SocialLink href={member.instagram} label="Instagram" icon={Instagram} />}
                        {member.youtube && <SocialLink href={member.youtube} label="YouTube" icon={Youtube} />}
                        {member.website && <SocialLink href={member.website} label="Website" icon={Globe} quiet />}
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="text-xs font-mono text-neutral-400 tracking-widest mb-6">
                        [ WAITING FOR DATA ]
                      </span>
                      <div className="h-8 bg-neutral-100 rounded w-1/3 mb-2"></div>
                      <div className="h-4 bg-neutral-100 rounded w-1/4 mb-8"></div>
                      <div className="h-3 bg-neutral-100 rounded w-full mb-3"></div>
                      <div className="h-3 bg-neutral-100 rounded w-full mb-3"></div>
                      <div className="h-3 bg-neutral-100 rounded w-5/6 mb-8"></div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation: arrows on desktop, dots everywhere — both minimal. */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            type="button"
            onClick={() => goTo(currentIndex - 1)}
            aria-label="Previous member"
            className="w-11 h-11 flex items-center justify-center rounded-full border border-neutral-300 text-black hover:border-black hover:bg-black hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black"
          >
            <ChevronLeft size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(currentIndex + 1)}
            aria-label="Next member"
            className="w-11 h-11 flex items-center justify-center rounded-full border border-neutral-300 text-black hover:border-black hover:bg-black hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black"
          >
            <ChevronRight size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-4">
          {TEAM_MEMBERS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              aria-current={currentIndex === idx ? 'true' : undefined}
              className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black ${
                currentIndex === idx ? 'w-6 bg-black' : 'w-2 bg-neutral-300 hover:bg-neutral-500'
              }`}
            />
          ))}
        </div>

      </div>

      {/* ═══════════════ CONTACT US SECTION ═══════════════ */}
      <div className="mt-32 mb-10 border-t border-neutral-200/80 pt-20">
        <div className="text-center mb-16">
          <div className="text-sm md:text-base font-bold font-mono tracking-widest text-neutral-500 uppercase mb-3">
            GET IN TOUCH
          </div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-black uppercase">
            Contact Us
          </h2>
          <p className="text-neutral-500 mt-4 max-w-lg mx-auto text-sm md:text-base font-medium leading-relaxed">
            Have a question, a project idea, or want to collaborate? Reach out to our leadership directly. We're always open to new opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">

          <a
            href="mailto:atherteamm@gmail.com"
            className="flex flex-col items-center justify-center p-8 bg-white border border-neutral-200 rounded-[2rem] hover:border-black transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black group"
          >
            <div className="w-16 h-16 bg-neutral-50 text-neutral-600 flex items-center justify-center rounded-2xl mb-6 group-hover:bg-black group-hover:text-white transition-colors duration-200">
              <Mail size={28} strokeWidth={1.5} aria-hidden="true" />
            </div>
            <h4 className="font-bold text-lg text-black uppercase tracking-tight mb-2">Team Email</h4>
            <div className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">General Inquiries</div>
            <span className="text-sm font-mono font-bold text-neutral-500 group-hover:text-black transition-colors">
              Drop us a message ↗
            </span>
          </a>

          <a
            href="https://wa.me/962795977852"
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center p-8 bg-white border border-neutral-200 rounded-[2rem] hover:border-black transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black group"
          >
            <div className="w-16 h-16 bg-neutral-50 text-neutral-600 flex items-center justify-center rounded-2xl mb-6 group-hover:bg-black group-hover:text-white transition-colors duration-200">
              <MessageCircle size={28} strokeWidth={1.5} aria-hidden="true" />
            </div>
            <h4 className="font-bold text-lg text-black uppercase tracking-tight mb-2">Aws Gharaibeh</h4>
            <div className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">Team Chair</div>
            <span className="text-sm font-mono font-bold text-neutral-500 group-hover:text-black transition-colors">
              Chat on WhatsApp ↗
            </span>
          </a>

          <a
            href="https://wa.me/962787001254"
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center p-8 bg-white border border-neutral-200 rounded-[2rem] hover:border-black transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black group"
          >
            <div className="w-16 h-16 bg-neutral-50 text-neutral-600 flex items-center justify-center rounded-2xl mb-6 group-hover:bg-black group-hover:text-white transition-colors duration-200">
              <MessageCircle size={28} strokeWidth={1.5} aria-hidden="true" />
            </div>
            <h4 className="font-bold text-lg text-black uppercase tracking-tight mb-2">Ahmad Radwan</h4>
            <div className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">Vice-Chair</div>
            <span className="text-sm font-mono font-bold text-neutral-500 group-hover:text-black transition-colors">
              Chat on WhatsApp ↗
            </span>
          </a>

        </div>
      </div>

    </div>
  );
};
