export default function ProductCard({product}:{product:any}){
  return (
    <div className="card-lux overflow-hidden">
      <div className="w-full h-56 overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="product-title text-lg">{product.name}</h3>
        <p className="small-muted mt-1">{product.short}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="text-xl font-bold">{product.price.toLocaleString('fa-IR')} تومان</div>
          <a href={`/products/${product.slug}`} className="text-sm text-purple-700 underline">مشاهده</a>
        </div>
      </div>
    </div>
  )
}
