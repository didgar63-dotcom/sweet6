import products from '../../../data/products.json';
import ProductCard from '../../components/ProductCard';

export default function ProductsPage(){
  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">همهٔ محصولات</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p:any)=> <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  )
}
