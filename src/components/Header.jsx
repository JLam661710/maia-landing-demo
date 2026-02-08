import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

export default function Header() {
  const MotionHeader = motion.header;
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <MotionHeader
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled ? 'bg-bg-1/80 backdrop-blur-md border-b border-border-2' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-12 h-[72px] flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-text-primary tracking-tight">Maia</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-accent-olive/20 text-accent-olive border border-accent-olive/30 hidden sm:block">
            Beta
          </span>
        </div>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {['定位', '价值', '角色', '流程'].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <a href="#" className="hidden sm:block text-sm font-medium text-text-secondary hover:text-text-primary">
            文档
          </a>
          <button className="h-10 px-5 rounded-full bg-text-primary text-bg-0 text-sm font-semibold hover:bg-white transition-transform active:scale-95">
            开始访谈
          </button>
        </div>
      </div>
    </MotionHeader>
  );
}
