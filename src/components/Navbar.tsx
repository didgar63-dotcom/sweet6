export default function Navbar(){
  return (
    <header className="header-glass">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="logo" width={56} height={56} className="rounded-full shadow-sm" />
          <div className="text-lg font-bold" style={{color: "var(--purple-700)"}}>La Pâtisserie</div>
        </div>
        <nav className="flex items-center gap-4">
          <a href="/" className="text-sm small-muted">خانه</a>
          <a href="/products" className="text-sm small-muted">محصولات</a>
          <a href="/about" className="text-sm small-muted">درباره ما</a>
          <a href="/contact" className="text-sm btn-primary">سفارش آنلاین</a>
        </nav>
      </div>
    </header>
  )
}
