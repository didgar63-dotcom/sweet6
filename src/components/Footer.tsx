export default function Footer(){
  return (
    <footer className="mt-12 border-t pt-6">
      <div className="max-w-6xl mx-auto px-4 text-sm text-gray-600 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>© {new Date().getFullYear()} La Pâtisserie — همه حقوق محفوظ است.</div>
        <div className="flex items-center gap-3">
          <a href="#" className="text-sm small-muted">اینستاگرام</a>
          <a href="#" className="text-sm small-muted">تلگرام</a>
          <a href="#" className="text-sm small-muted">تماس</a>
        </div>
      </div>
    </footer>
  )
}
