import products from '../../../../data/products.json';

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = products.find((x:any)=> x.slug === params.slug);
  if(!p) return <div className="max-w-6xl mx-auto px-4 py-8">محصول یافت نشد</div>;
  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="card-lux overflow-hidden">
          <img src={p.image} alt={p.name} className="w-full h-96 object-cover" />
        </div>
        <div>
          <h1 className="text-3xl font-bold product-title">{p.name}</h1>
          <p className="small-muted mt-2">{p.short}</p>
          <div className="mt-6 text-2xl font-bold">{p.price.toLocaleString('fa-IR')} تومان</div>
          <button className="mt-6 btn-primary">افزودن به سبد</button>

          <section className="mt-8">
            <h3 className="font-semibold">توضیحات</h3>
            <p className="small-muted mt-2">این یک توضیح نمونه است. در نسخهٔ نهایی می‌توانید توضیحات کامل محصول را قرار دهید.</p>
          </section>
        </div>
      </div>
    </article>
  )
}
