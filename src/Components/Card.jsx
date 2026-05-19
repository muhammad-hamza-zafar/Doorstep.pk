import { Link } from "react-router-dom";

function Card({ product, onAdd }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <Link to={`/products/${product.id}`} className="block">
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="h-44 w-full rounded-xl object-cover"
                    loading="lazy"
                />
                <div className="mt-4 space-y-1">
                    <h3 className="text-sm font-semibold text-slate-900">
                        {product.title}
                    </h3>
                    <p className="text-xs text-slate-500">{product.brand}</p>
                    <p className="text-lg font-bold text-slate-900">${product.price}</p>
                </div>
            </Link>
            <button
                type="button"
                onClick={() => onAdd(product)}
                className="mt-4 w-full rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-amber-500"
            >
                Add to Cart
            </button>
        </div>
    );
}

export default Card;