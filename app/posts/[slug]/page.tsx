import { getPostData, getPostMetadata } from '@/lib/posts'
import Link from 'next/link'

export const revalidate = 60

export async function generateStaticParams() {
  const posts = getPostMetadata()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export default async function Post({ params }: { params: { slug: string } }) {
  const post = await getPostData(params.slug)

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      {/* Back Link */}
      <Link 
        href="/posts" 
        className="inline-flex items-center text-gray-500 hover:text-[#3f2b96] mb-8 transition-colors"
      >
        ← 返回文章列表
      </Link>

      {/* Article Header */}
      <header className="mb-12">
        <div className="flex items-center gap-4 mb-6">
          <span className="inline-block px-4 py-1.5 bg-gradient-to-r from-[#a8c0ff]/30 to-[#3f2b96]/20 text-[#3f2b96] text-sm font-medium rounded-full">
            {post.category || '技术'}
          </span>
          <span className="text-gray-400 text-sm">{post.date}</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          {post.title}
        </h1>

        <p className="text-xl text-gray-500">
          {post.description}
        </p>
      </header>

      {/* Article Content */}
      <article className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
        <div 
          className="blog-content"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </article>

      {/* Tags */}
      {post.tags && (
        <div className="mt-8 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span 
              key={tag}
              className="px-4 py-2 bg-gray-100 text-gray-600 text-sm rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Share */}
      <div className="mt-12 pt-8 border-t border-gray-100">
        <p className="text-gray-500 mb-4">觉得文章有帮助？</p>
        <div className="flex gap-4">
          <button className="px-6 py-2 bg-[#1da1f2] text-white rounded-lg hover:bg-[#1a91da] transition-colors">
            分享到 Twitter
          </button>
        </div>
      </div>
    </div>
  )
}
