import Link from 'next/link'

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary-100">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#a8c0ff] to-[#3f2b96] flex items-center justify-center">
              <span className="text-white font-bold text-lg">J</span>
            </div>
            <span className="text-xl font-semibold text-gray-800">JackXiao</span>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-gray-600 hover:text-[#3f2b96] transition-colors font-medium"
            >
              首页
            </Link>
            <Link 
              href="/posts" 
              className="text-gray-600 hover:text-[#3f2b96] transition-colors font-medium"
            >
              文章
            </Link>
            <Link 
              href="/about" 
              className="text-gray-600 hover:text-[#3f2b96] transition-colors font-medium"
            >
              关于
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
