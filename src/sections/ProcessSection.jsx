import { motion } from 'framer-motion';

const steps = [
  {
    id: '01',
    title: '模糊火花',
    desc: '带着一个说不清的想法进来。',
  },
  {
    id: '02',
    title: '访谈拆解',
    desc: '访谈猿追问，分析狮拆解，审判鹳把关。',
  },
  {
    id: '03',
    title: '方案生成',
    desc: '总结蜂压缩要点，方案狸生成蓝图。',
  },
  {
    id: '04',
    title: '落地行动',
    desc: '带着一份可执行的说明书离开。',
  },
];

export default function ProcessSection() {
  const MotionDiv = motion.div;
  return (
    <section id="流程" className="py-24 bg-bg-0 border-t border-border-2">
      <div className="max-w-[1440px] mx-auto px-4 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="md:w-1/2">
            <h2 className="text-accent-gold font-medium tracking-wide mb-4">How it works</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-text-primary">
              思想的助产术
            </h3>
          </div>
          <p className="md:w-1/2 text-lg text-text-secondary">
            我们不追求“秒级生成的快感”，而是通过提问、追问、质疑与确认，帮助你把脑子里那团还没成形的东西“接生出来”。
          </p>
        </div>

        <div className="relative">
            {/* Connecting line (desktop only) */}
            <div className="hidden md:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border-1 to-transparent" />
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
                <MotionDiv 
                    key={step.id}
                    className="relative pt-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.15 }}
                >
                    <div className="absolute top-0 left-0 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-bg-0 border-2 border-accent-gold z-10" />
                    <div className="text-6xl font-bold text-bg-2 mb-4 absolute -top-4 right-4 md:right-auto md:left-4 select-none pointer-events-none opacity-50">
                        {step.id}
                    </div>
                    
                    <div className="bg-bg-1 border border-border-2 rounded-lg p-6 relative z-0 h-full hover:border-accent-gold/30 transition-colors">
                        <h4 className="text-xl font-bold text-text-primary mb-3">{step.title}</h4>
                        <p className="text-sm text-text-secondary">{step.desc}</p>
                    </div>
                </MotionDiv>
            ))}
            </div>
        </div>
        
        {/* Access CTA */}
        <div className="mt-32 rounded-2xl bg-gradient-to-br from-bg-1 to-bg-2 border border-border-2 p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-accent-copper/5 pointer-events-none" />
            <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6 relative z-10">
                准备好把想法变成现实了吗？
            </h2>
            <p className="text-lg text-text-secondary mb-10 max-w-2xl mx-auto relative z-10">
                Maia 已经准备好与你对话。带着你的火花进来，带走一份可执行的蓝图。
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                <button className="h-14 px-10 rounded-full bg-accent-copper text-white font-bold text-lg hover:brightness-110 transition-all shadow-xl shadow-accent-copper/20 active:scale-95">
                    开始访谈
                </button>
                <button className="h-14 px-10 rounded-full bg-transparent border border-border-1 text-text-primary font-medium hover:bg-white/5 transition-all active:scale-95">
                    查看示例报告
                </button>
            </div>
        </div>
      </div>
    </section>
  );
}
