import { motion } from 'framer-motion';

const MotionDiv = motion.div;

const FeatureCard = ({ title, sub, desc, icon, delay }) => (
  <MotionDiv 
    className="bg-bg-2/60 backdrop-blur-sm border border-border-2 rounded-lg-card p-8 hover:border-accent-steel/50 transition-colors group"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
  >
    <div className="w-12 h-12 rounded-lg bg-bg-1 border border-border-1 flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-text-primary mb-2">{title}</h3>
    <h4 className="text-accent-steel text-sm font-medium mb-4 uppercase tracking-wider">{sub}</h4>
    <p className="text-text-secondary leading-relaxed">
      {desc}
    </p>
  </MotionDiv>
);

export default function OverviewSection() {
  return (
    <section id="价值" className="py-24 bg-bg-0 relative">
      <div className="max-w-[1440px] mx-auto px-4 md:px-12">
        <div className="mb-16 md:w-1/2">
          <h2 className="text-accent-steel font-medium tracking-wide mb-4">Why Maia?</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
            在代码之前，<br />先把方向定住。
          </h3>
          <p className="text-lg text-text-secondary">
            Maia 处理的是 AI 开发流程的上游问题：如何思考、如何定义、如何把想法变成可执行的蓝图。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            title="挖掘" 
            sub="Excavate"
            desc="把直觉和灵感变成结构化需求与清晰边界。我们不只记录你说的话，更通过追问帮你补齐那些“以为自己想清楚了”的盲区。"
            icon="⛏️"
            delay={0.1}
          />
          <FeatureCard 
            title="战略" 
            sub="Strategy"
            desc="评估价值、用户匹配度、可行性与风险。让你的选择更有底气，而不是在模糊的假设上堆砌代码。"
            icon="♟️"
            delay={0.2}
          />
          <FeatureCard 
            title="蓝图" 
            sub="Blueprint"
            desc="生成 PRD、技术架构图、用户体验路径、MVP 路线图。你拿到的不是聊天记录，而是一份给开发者的施工说明书。"
            icon="🗺️"
            delay={0.3}
          />
        </div>
      </div>
    </section>
  );
}
