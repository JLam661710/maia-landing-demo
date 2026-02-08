export default function Footer() {
  return (
    <footer className="bg-bg-0 border-t border-border-2 pt-16 pb-8">
      <div className="max-w-[1440px] mx-auto px-4 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {/* Col 1 */}
          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-4">产品</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary">Maia 访谈局</a></li>
              <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary">Agent 团队</a></li>
              <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary">路线图生成</a></li>
            </ul>
          </div>
          {/* Col 2 */}
          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-4">资源</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary">使用指南</a></li>
              <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary">案例库</a></li>
              <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary">API 文档</a></li>
            </ul>
          </div>
          {/* Col 3 */}
          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-4">关于</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary">Manifesto</a></li>
              <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary">Project Genie</a></li>
              <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary">联系我们</a></li>
            </ul>
          </div>
          {/* Col 4 */}
          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-4">法律</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary">隐私政策</a></li>
              <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary">服务条款</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border-2 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-text-tertiary">
            © 2026 Project Maia. All rights reserved.
          </p>
          <div className="flex gap-6">
            {/* Social Icons Placeholder */}
            <div className="w-5 h-5 bg-text-tertiary/20 rounded-full" />
            <div className="w-5 h-5 bg-text-tertiary/20 rounded-full" />
            <div className="w-5 h-5 bg-text-tertiary/20 rounded-full" />
          </div>
        </div>
      </div>
    </footer>
  );
}
