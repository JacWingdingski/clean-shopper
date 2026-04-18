// FreebieDetailPage.tsx
// Built from Figma: _JACALIN_BRAND › Freebie page - detail page - unique URL (node: 834:2941)
//
// Token mapping notes:
// - Spacing (gap-*, p-*, py-*) → uses Clean Shopper Tailwind tokens (space-1–16)
// - Border radius → rounded-full for pills; rounded-sm for components
// - Colours → Jac's brand colours (not in Clean Shopper config) → arbitrary values
// - Fonts → Agrandir (display/headings) + Satoshi (body) → arbitrary values
//           Ensure both fonts are loaded in index.html or your font provider
// - Figma asset URLs expire after 7 days — replace with local assets before shipping

import React, { useState } from 'react';

// ─── Figma asset URLs ─────────────────────────────────────────────
const logoLight = 'https://www.figma.com/api/mcp/asset/3fdc6f68-aa25-40cc-9f06-a806426b79cc';
const logoDark  = 'https://www.figma.com/api/mcp/asset/f936a3ad-a075-4338-b8a6-24ff5531ae15';
const arrowLeft = 'https://www.figma.com/api/mcp/asset/18d9a18d-850a-4ff1-97c3-91e3efd064b3';
const arrowRight = 'https://www.figma.com/api/mcp/asset/23458a14-dea4-4656-9130-c6b5d50b8082';
const iconLinkedin  = 'https://www.figma.com/api/mcp/asset/c6c4629c-c8a3-4ec0-9862-8037c465a261';
const iconFacebook  = 'https://www.figma.com/api/mcp/asset/c4fcf7a1-3798-49ef-832a-23080e001d0e';
const iconInstagram = 'https://www.figma.com/api/mcp/asset/0bc0c978-0bfe-497b-b92e-92a1ff457034';
const dotActive   = 'https://www.figma.com/api/mcp/asset/71fab8da-d8fa-49d6-8b0f-b74effe78b22';
const dotInactive = 'https://www.figma.com/api/mcp/asset/a07189d0-a3fc-4640-bbf2-bccfc12c94b6';

// ─── Atomic sub-components ────────────────────────────────────────

function JacLabel({ text = 'Coming soon', className = '' }: { text?: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center h-8 px-3 py-1 rounded-full
        bg-[#E1EC45] text-black font-['Satoshi'] text-xs font-medium leading-[1.5] whitespace-nowrap
        ${className}`}
    >
      {text}
    </span>
  );
}

type JacButtonProps = {
  label?: string;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  className?: string;
  onClick?: () => void;
};

function JacButton({
  label = 'Get started',
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  onClick,
}: JacButtonProps) {
  const sizes = {
    sm: 'h-10 px-3 py-2 text-sm',
    md: 'h-14 px-6 py-3 text-lg',
    lg: 'h-[60px] px-6 py-3 text-lg',
  };
  const variants = {
    primary: 'bg-black text-white border border-black',
    secondary: 'bg-white text-black border border-black',
  };
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center font-['Satoshi'] font-medium leading-[1.5] whitespace-nowrap
        ${sizes[size]} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {label}
    </button>
  );
}

type EmailFieldProps = {
  placeholder?: string;
  className?: string;
};

function EmailField({ placeholder = 'Enter email...', className = '' }: EmailFieldProps) {
  const [value, setValue] = useState('');
  return (
    <div className={`flex items-center h-[60px] px-4 bg-white border border-black ${className}`}>
      <input
        type="email"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="flex-1 font-['Satoshi'] font-medium text-lg text-black
          placeholder:text-black placeholder:opacity-30 outline-none bg-transparent"
      />
    </div>
  );
}

function PaginationDot({ active = false }: { active?: boolean }) {
  return <img src={active ? dotActive : dotInactive} alt="" className="w-2 h-2 shrink-0" />;
}

// ─── Section components ───────────────────────────────────────────

function JacNav() {
  const navLinks = ['Courses', 'Blog', 'Freebie', 'Speak', 'AMA'];
  return (
    <nav className="w-full h-16 flex items-center px-8 border-b border-black bg-white/20 shrink-0">
      <div className="flex flex-1 items-center justify-between max-w-[1140px] mx-auto">
        <img src={logoLight} alt="Jacalin Ding" className="h-5 w-auto" />
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="px-2 py-1 font-['Satoshi'] font-medium text-base text-black
                  leading-[1.5] whitespace-nowrap hover:opacity-60 transition-opacity duration-fast"
              >
                {link}
              </a>
            ))}
          </div>
          <JacButton label="Join 1000+ designers" size="sm" />
        </div>
      </div>
    </nav>
  );
}

type FreebieHeroProps = {
  title?: string;
  description?: string;
};

function FreebieHero({
  title = 'Free Resource Title',
  description = "Tap into the real live MBA strategies and success frameworks I've used to grow my own multi 6 figure businesses, as well as helping companies to secure millions in funding.",
}: FreebieHeroProps) {
  return (
    <section className="w-full flex justify-center px-8">
      <div className="w-full max-w-[1140px] flex flex-col items-center gap-12 py-[100px]">

        {/* Title + description */}
        <div className="flex flex-col items-center gap-3 text-center w-[654px]">
          <h1 className="font-['Agrandir'] font-bold text-[32px] leading-[1.3] text-black">
            {title}
          </h1>
          <p className="font-['Satoshi'] font-medium text-lg leading-[1.5] text-[#2B3D4D]">
            {description}
          </p>
        </div>

        {/* 16:9 video / image placeholder */}
        <div className="w-[654px] h-[490px] bg-[#4B5761] shrink-0" />

        {/* Email capture row */}
        <div className="flex items-center gap-4 w-[653px]">
          <EmailField placeholder="Enter email..." className="flex-1" />
          <JacButton label="Get it for free" size="lg" className="shrink-0" />
        </div>

      </div>
    </section>
  );
}

type FreebieCardProps = {
  title?: string;
  description?: string;
  ctaLabel?: string;
};

function FreebieCard({
  title = 'Product Design Career Matrix',
  description = "It's a comprehensive self-evaluation tool meticulously crafted to empower designers to assess and enhance skillsets.",
  ctaLabel = 'I want this',
}: FreebieCardProps) {
  return (
    <div className="flex flex-col gap-8 p-8 border border-black w-[459px] shrink-0">
      {/* Image placeholder */}
      <div className="w-full aspect-[2/1] bg-[#4B5761]" />
      {/* Content */}
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <h3 className="font-['Agrandir'] font-bold text-2xl leading-[1.3] text-black">{title}</h3>
          <p className="font-['Satoshi'] font-medium text-base leading-[1.5] text-[#2B3D4D]">{description}</p>
        </div>
        <div className="flex flex-col gap-4">
          <EmailField placeholder="Enter email" />
          <JacButton label={ctaLabel} size="lg" fullWidth />
        </div>
      </div>
    </div>
  );
}

function MoreFreebiesSection() {
  return (
    <section className="w-full flex justify-center px-8">
      <div className="w-full max-w-[1140px] flex flex-col gap-12 py-[100px]">

        {/* Header */}
        <div className="flex items-center justify-between w-full">
          <h2 className="font-['Agrandir'] font-bold text-[32px] leading-[1.3] text-black whitespace-nowrap">
            More Free Resources
          </h2>
          <div className="flex items-center gap-4">
            <button className="flex items-center justify-center w-14 h-14 rounded-full border border-black bg-white hover:bg-neutral-100 transition-colors duration-fast">
              <img src={arrowLeft} alt="Previous" className="w-10 h-10" />
            </button>
            <button className="flex items-center justify-center w-14 h-14 rounded-full border border-black bg-white hover:bg-neutral-100 transition-colors duration-fast">
              <img src={arrowRight} alt="Next" className="w-10 h-10" />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="flex gap-6 overflow-hidden w-full">
          <FreebieCard />
          <FreebieCard />
          <FreebieCard />
        </div>

        {/* Footer row */}
        <div className="flex items-center justify-between w-full">
          <JacButton label="View all" variant="secondary" size="md" />
          <div className="flex items-center gap-2">
            <PaginationDot active />
            <PaginationDot />
            <PaginationDot />
          </div>
        </div>

      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="w-full bg-[#E1EC45] flex justify-center px-8">
      <div className="w-full max-w-[1140px] flex flex-col items-center gap-16 py-[100px]">

        <h2 className="font-['Agrandir'] font-bold text-[32px] leading-[1.3] text-black text-center w-[556px]">
          Ready to level up with Strategic Business Acumen for designers?
        </h2>

        {/* Pricing card */}
        <div className="bg-white flex flex-col gap-[26px] items-start px-8 py-12 w-[389px]">
          <p className="font-['Satoshi'] font-bold text-base leading-[1.5] text-[#879654] text-center w-[320px]">
            Strategic Business Acumen For Designers
          </p>
          <p className="font-['Agrandir'] font-bold text-[48px] leading-none text-black text-center w-[320px]">
            $375
          </p>
          <div className="font-['Satoshi'] font-medium text-lg leading-[1.5] text-[#2B3D4D] flex flex-col">
            <p>✓ 5 in-depth foundational chapters</p>
            <p>✓ 70+ video training lessons</p>
            <p>✓ 50+ tried and tested frameworks</p>
            <p>✓ 10 hands on chapter exercises</p>
            <p>✓ Instructors approach references</p>
          </div>
          <JacLabel text="Bonus included" />
          <div className="font-['Satoshi'] font-medium text-lg leading-[1.5] text-[#2B3D4D] flex flex-col">
            <p>✓ Strategic career planning course</p>
            <p>✓ Storytelling templates</p>
            <p>✓ Quantitative research worksheet</p>
          </div>
        </div>

        <JacButton label="ENROL NOW" size="lg" />

      </div>
    </section>
  );
}

const footerCourseLinks = [
  'Strategic Business Acumen for Designers (Intermediate)',
  'Designer Workshop Master 101',
  'Design Rationale backed with Data',
  'Strategic Career Planning',
  'Winning Pitch',
];

function JacFooter() {
  return (
    <footer className="w-full bg-[#191F2D] px-8 pt-[100px]">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-12 pb-[100px]">

        {/* Top row */}
        <div className="flex gap-20 items-start w-full">

          {/* Logo + socials */}
          <div className="flex flex-col gap-6 shrink-0">
            <img src={logoDark} alt="Jacalin Ding" className="h-8 w-auto" />
            <div className="flex gap-2">
              {[iconLinkedin, iconFacebook, iconInstagram].map((icon, i) => (
                <img key={i} src={icon} alt="" className="w-6 h-6" />
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="flex flex-1 gap-6">

            {/* Courses column */}
            <div className="flex flex-col gap-2 flex-1">
              <p className="font-['Agrandir'] text-lg leading-[1.3] text-white">Courses</p>
              <div className="flex flex-col gap-6 mt-2">
                <p className="font-['Satoshi'] font-medium text-sm leading-[1.5] text-[#D9D9D9]">
                  Business Acumen for Designers (Entry Level)
                </p>
                <div className="flex flex-col gap-4">
                  <JacLabel text="Coming soon" />
                  <div className="flex flex-col gap-2">
                    {footerCourseLinks.map((item) => (
                      <p key={item} className="font-['Satoshi'] font-medium text-sm leading-[1.5] text-[#D9D9D9]">
                        {item}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Other columns */}
            <div className="flex flex-1 flex-col gap-12">
              <div className="flex gap-8">
                <FooterLinkGroup
                  title="Blog"
                  links={['Strategic Business Acumen for Designers (Intermediate)', 'Strategic Business Acumen for Designers (Intermediate)', 'View all']}
                />
                <FooterLinkGroup
                  title="Freebie"
                  links={['Free Webinar', 'Free UXR Discovery Template', 'Free 5 days email course']}
                />
              </div>
              <div className="flex gap-8">
                <FooterLinkGroup
                  title="Speak"
                  links={['Podcast', 'Public Speaking', 'Bookings']}
                />
                <FooterLinkGroup
                  title="AMA"
                  links={['Ask me anything', 'Q&A', 'Subscribe']}
                />
              </div>
            </div>

          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 w-full" />

        {/* Acknowledgement */}
        <p className="font-['Satoshi'] font-medium text-sm leading-[1.5] text-[#D9D9D9]">
          I acknowledge the Traditional Owners of Country throughout Australia and acknowledges their continuing connection to land, waters and community. We pay our respects to the people, the cultures and the Elders past and present.
        </p>

      </div>
    </footer>
  );
}

function FooterLinkGroup({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="flex flex-col gap-2 flex-1">
      <p className="font-['Agrandir'] text-lg leading-[1.3] text-white whitespace-nowrap">{title}</p>
      <div className="flex flex-col gap-2 mt-2">
        {links.map((link) => (
          <p key={link} className="font-['Satoshi'] font-medium text-sm leading-[1.5] text-[#D9D9D9]">
            {link}
          </p>
        ))}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────

export default function FreebieDetailPage() {
  return (
    <div
      className="flex flex-col min-h-screen w-full
        bg-[linear-gradient(116.15deg,rgb(251,246,255)_18.569%,rgb(255,255,255)_57%,rgb(245,255,255)_93.193%)]"
    >
      <JacNav />
      <main className="flex flex-col items-center w-full">
        <FreebieHero />
        <div className="w-full px-8">
          <div className="max-w-[1140px] mx-auto border-t border-black" />
        </div>
        <MoreFreebiesSection />
        <CTASection />
      </main>
      <JacFooter />
    </div>
  );
}
