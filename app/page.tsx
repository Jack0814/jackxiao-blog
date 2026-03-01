import Link from 'next/link'
import { getPostMetadata } from '@/lib/posts'

export default function Home() {
  const postMetadata = getPostMetadata()

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* 渐变背景 */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#a8c0ff]/20 via-white to-[#3f2b96]/10" />
        
        {/* 装饰性圆形 */}
        <div className="absolute top-20 -left-20 w-96 h-96 bg-[#a8c0ff]/30 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-[#3f2b96]/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />

        <div className="max-w-6xl mx-auto px-6 py-32 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full text-sm text-[#3f2b96] mb-6 shadow-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
              欢迎来到我的思想空间
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              你好，我是 <span className="gradient-text">Jack Xiao</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              这里记录我关于 <strong>AI</strong>、<strong>科技</strong> 与 <strong>生活</strong> 的思考与探索。
              作为一个关注前沿技术的探索者，我希望通过文字与你分享所学、所思、所想。
            </p>

            <div className="flex flex-wrap gap-4">
              <Link 
                href="/posts"
                className="btn-gradient px-8 py-3 rounded-xl text-white font-medium shadow-md"
              >
                阅读文章
              </Link>
              <Link 
                href="/about"
                className="px-8 py-3 rounded-xl bg-white text-gray-700 font-medium border border-gray-200 hover:border-[#a8c0ff] hover:text-[#3f2b96] transition-all shadow-sm"
              >
                了解更多
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Posts Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            最新文章
          </h2>
          <Link 
            href="/posts" 
            className="text-[#3f2b96] hover:text-[#5b83ff] font-medium flex items-center"
          >
            查看全部 →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {postMetadata.map((post) => (
            <Link 
              key={post.slug} 
              href={`/posts/${post.slug}`}
              className="group"
            >
              <article className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover h-full flex flex-col">
                {/* Category Tag */}
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-gradient-to-r from-[#a8c0ff]/30 to-[#3f2b96]/20 text-[#3f2b96] text-xs font-medium rounded-full">
                    {post.category || '技术'}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-[#3f2b96] transition-colors">
                  {post.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 text-sm mb-4 flex-grow line-clamp-3">
                  {post.description}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <span>{post.date}</span>
                  <span className="flex items-center text-[#3f2b96] opacity-0 group-hover:opacity-100 transition-opacity">
                    阅读全文 →
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-[#a8c0ff]/20 to-[#3f2b96]/20 rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            订阅更新
          </h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            当我有新文章发布时，你会第一时间收到通知。也可以关注我的社交媒体获取最新动态。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="输入你的邮箱" 
              className="flex-1 px-6 py-3 rounded-xl border border-gray-200 focus:border-[#3f2b96] focus:ring-2 focus:ring-[#a8c0ff]/30 outline-none transition-all"
            />
            <button className="btn-gradient px-8 py-3 rounded-xl text-white font-medium">
              订阅
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
