export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-[#a8c0ff] to-[#3f2b96] flex items-center justify-center text-5xl text-white font-bold shadow-lg">
          J
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          关于我
        </h1>
        <p className="text-xl text-gray-500">
          Jack Xiao
        </p>
      </div>

      {/* Content */}
      <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100">
        <div className="prose-blog max-w-none">
          <h2>我是谁？</h2>
          <p>
            你好！我是 Jack，一个对技术充满热情的探索者。目前主要关注 <strong>AI</strong>、<strong>软件开发</strong> 以及 <strong>自动化</strong> 相关的领域。
          </p>

          <h2>这个博客关于什么？</h2>
          <p>
            这个博客主要记录我关于以下几个主题的思考：
          </p>
          <ul>
            <li><strong>人工智能</strong>：AI 的最新发展、技术原理、实践心得</li>
            <li><strong>科技探索</strong>：新工具、新框架的学习与使用</li>
            <li><strong>生活思考</strong>：工作、学习、生活中的一些感悟</li>
          </ul>

          <h2>技术栈</h2>
          <p>
            我日常使用和关注的技术包括：
          </p>
          <ul>
            <li>Python / JavaScript / TypeScript</li>
            <li>Next.js / React</li>
            <li>OpenClaw / Claude / GPT</li>
            <li>各种 AI Agent 框架</li>
          </ul>

          <h2>联系方式</h2>
          <p>
            你可以通过以下方式找到我：
          </p>
          <ul>
            <li>GitHub: <a href="https://github.com">github.com/jackxiao</a></li>
            <li>Twitter: <a href="https://twitter.com">@jackxiao</a></li>
            <li>Email: hello@jackxiao.com</li>
          </ul>

          <blockquote>
            "Keep exploring, keep learning."
          </blockquote>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mt-12">
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
          <div className="text-3xl font-bold gradient-text mb-2">10+</div>
          <div className="text-gray-500 text-sm">技术文章</div>
        </div>
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
          <div className="text-3xl font-bold gradient-text mb-2">100+</div>
          <div className="text-gray-500 text-sm">阅读量</div>
        </div>
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
          <div className="text-3xl font-bold gradient-text mb-2">50+</div>
          <div className="text-gray-500 text-sm">关注者</div>
        </div>
      </div>
    </div>
  )
}
