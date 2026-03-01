import Link from 'next/link'
import { getPostMetadata } from '@/lib/posts'

export default function Posts() {
  const posts = getPostMetadata()

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">所有文章</h1>
        <p className="text-gray-500 text-lg">
          共 {posts.length} 篇文章
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <Link 
            key={post.slug} 
            href={`/posts/${post.slug}`}
            className="group"
          >
            <article className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover h-full flex flex-col">
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-gradient-to-r from-[#a8c0ff]/30 to-[#3f2b96]/20 text-[#3f2b96] text-xs font-medium rounded-full">
                  {post.category || '技术'}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-[#3f2b96] transition-colors">
                {post.title}
              </h3>

              <p className="text-gray-500 text-sm mb-4 flex-grow line-clamp-3">
                {post.description}
              </p>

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
    </div>
  )
}
