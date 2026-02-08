import { motion } from 'framer-motion';
import HeroSketch from '../components/HeroSketch';

export default function HeroSection() {
  const MotionDiv = motion.div;
  return (
    <section id="定位" className="relative w-full h-screen min-h-[800px] flex items-center overflow-hidden bg-bg-0">
      {/* Background P5 Sketch */}
      <HeroSketch />
      
      {/* Overlay Gradient (左侧加深，保证文字可读性) */}
      <div className="absolute inset-0 bg-gradient-to-r from-bg-0 via-bg-0/80 to-transparent z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 max-w-[1440px] mx-auto px-4 md:px-12 w-full grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-6 flex flex-col justify-center pt-20">
          <MotionDiv
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-accent-copper font-medium tracking-wide mb-4">Maia Manifesto</h2>
            <h1 className="text-5xl md:text-[64px] font-bold text-text-primary leading-[1.1] mb-6">
              主动响应式<br />
              <span className="text-accent-copper">AI 产品战略</span>访谈局
            </h1>
            <p className="text-lg md:text-xl text-text-secondary mb-10 max-w-[540px] leading-relaxed">
              这里不是“一个人”，也不是“一个聊天机器人”。<br/>
              这是一间专门处理“想法与方向”的小办公室，帮你把脑子里那团模糊的火花，变成能落地的行动指南。
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="h-12 px-8 rounded-full bg-accent-copper text-white font-semibold text-lg hover:brightness-110 transition-all shadow-lg shadow-accent-copper/20 active:scale-95">
                开始访谈
              </button>
              <button className="h-12 px-8 rounded-full border border-border-1 text-text-primary font-medium hover:bg-white/5 transition-all active:scale-95">
                了解工作流
              </button>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                 {/* Mock user avatars */}
                 {[1,2,3].map(i => (
                   <div key={i} className="w-10 h-10 rounded-full bg-bg-2 border-2 border-bg-0 flex items-center justify-center text-xs text-text-tertiary">
                     U{i}
                   </div>
                 ))}
              </div>
              <div className="text-sm text-text-tertiary">
                <span className="text-text-primary font-bold">1,000+</span> 想法在这里孵化
              </div>
            </div>
          </MotionDiv>
        </div>
        {/* Right side is left empty for the Agents visual */}
        <div className="md:col-span-6" />
      </div>
    </section>
  );
}
