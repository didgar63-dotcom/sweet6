import products from '../../data/products.json';
import ProductCard from '../components/ProductCard';

export default function Home(){
  const featured = products.slice(0, 9);
  return (
    <section>
      <div className="hero mb-8">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          <div>
            <h1 className="text-4xl font-bold" style={{color: 'var(--purple-900)'}}>La Pâtisserie — لوکس‌ترین کیک‌ها و شیرینی‌ها</h1>
            <p className="mt-4 small-muted">با طعم‌های دست‌ساز و طراحی‌های کارتونی جذاب — سفارش آنلاین و ارسال سریع در تهران</p>
            <div className="mt-6 flex gap-4">
              <a href="/products" className="btn-primary">مشاهده محصولات</a>
              <a href="#contact" className="text-sm small-muted">تماس و سفارش تلفنی</a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {featured.map((p:any)=>(
              <div key={p.id} className="card-lux p-2">
                <img src={p.image} alt={p.name} className="w-full h-40 object-cover rounded-md" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-semibold mb-4" style={{color:'var(--purple-700)'}}>پرفروش‌ترین‌ها</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p:any)=> <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  )
}
