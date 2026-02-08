import { motion } from 'framer-motion';

const baseUrl = import.meta.env.BASE_URL;

const MotionDiv = motion.div;

const agents = [
  {
    name: '访谈猿',
    role: 'Interviewer',
    desc: '你唯一直接对话的人。负责把对话变得自然、有温度，并在关键处追问。',
    img: `${baseUrl}agents/访谈猿interviewer-头像光圈.png`,
  },
  {
    name: '分析狮',
    role: 'Analyst',
    desc: '负责把你的大白话拆开、归类、补齐缺口，整理成清晰的结构化要点。',
    img: `${baseUrl}agents/分析狮analyst-头像光圈.png`,
  },
  {
    name: '审判鹳',
    role: 'Judge',
    desc: '负责挑刺和把关，遇到关键信息缺失会“驳回重来”，防止在模糊基础上堆高楼。',
    img: `${baseUrl}agents/审判鹳judge-头像光圈.png`,
  },
  {
    name: '总结蜂',
    role: 'Summary',
    desc: '负责做“随手记”和要点压缩，防止长对话把重要东西冲走，让你随时回到主线。',
    img: `${baseUrl}agents/总结蜂summary-头像光圈.png`,
  },
  {
    name: '方案狸',
    role: 'Architect',
    desc: '负责把整理好的信息变成可执行的路线图：PRD、架构方案、MVP 切分。',
    img: `${baseUrl}agents/方案狸architect-头像光圈.png`,
  },
];

const AgentCard = ({ agent, index }) => (
  <MotionDiv
    className="relative group rounded-card overflow-hidden bg-bg-1 border border-border-1 hover:border-accent-olive/50 transition-colors"
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
  >
    <div className="aspect-square bg-bg-2 relative p-8 flex items-center justify-center overflow-hidden">
        {/* Glow effect behind image */}
        <div className="absolute inset-0 bg-accent-olive/10 blur-3xl group-hover:bg-accent-olive/20 transition-colors duration-500" />
        <img 
            src={agent.img} 
            alt={agent.name} 
            className="w-full h-full object-contain drop-shadow-2xl transform group-hover:scale-105 transition-transform duration-500"
        />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-text-primary mb-1">{agent.name}</h3>
      <h4 className="text-sm font-medium text-accent-olive mb-3">{agent.role}</h4>
      <p className="text-sm text-text-secondary leading-relaxed">
        {agent.desc}
      </p>
    </div>
  </MotionDiv>
);

export default function AgentsSection() {
  return (
    <section id="角色" className="py-24 bg-bg-0 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent-olive/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 md:px-12 relative z-10">
        <div className="mb-16 md:w-2/3">
          <h2 className="text-accent-olive font-medium tracking-wide mb-4">The Team</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
            你会和谁一起工作？
          </h3>
          <p className="text-lg text-text-secondary">
            Maia 不是一个单体模型，而是一支由五个角色组成的智能体小队。你只需要跟访谈猿聊，其他成员会在后台协作，把过程摊在桌面上。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {agents.map((agent, i) => (
            <AgentCard key={agent.name} agent={agent} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
