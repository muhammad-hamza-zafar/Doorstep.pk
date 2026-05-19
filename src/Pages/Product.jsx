import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { addToCart } from "../store/cartSlice";

const API_BASE = "https://dummyjson.com";

function Product() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const fetchProduct = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`${API_BASE}/products/${id}`, {
          signal: controller.signal,
        });
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Unable to load product details.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();

    return () => {
      controller.abort();
    };
  }, [id]);

  const handleAdd = () => {
    if (!product) {
      return;
    }
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        quantity,
      })
    );
  };

  if (loading) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
        Loading product...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-sm text-rose-700">
        {error}
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-80 w-full rounded-2xl object-cover"
        />
        <div className="mt-6 flex flex-wrap gap-2">
          {(product.images || []).slice(0, 4).map((image) => (
            <img
              key={image}
              src={image}
              alt={product.title}
              className="h-16 w-16 rounded-xl object-cover"
            />
          ))}
        </div>
      </div>

      <div className="space-y-5 rounded-3xl bg-white p-6 shadow-sm">
        <Link to="/" className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-500">
          Back to shop
        </Link>
        <h1 className="text-3xl font-bold text-slate-900">{product.title}</h1>
        <p className="text-sm text-slate-500">{product.description}</p>
        <div className="flex items-center justify-between">
          <p className="text-3xl font-bold text-slate-900">${product.price}</p>
          <p className="text-sm text-slate-500">Rating: {product.rating}</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
            className="h-10 w-10 rounded-full border border-slate-200 text-lg font-semibold"
          >
            -
          </button>
          <span className="w-10 text-center text-lg font-semibold">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((prev) => prev + 1)}
            className="h-10 w-10 rounded-full border border-slate-200 text-lg font-semibold"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="w-full rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Add to cart
        </button>
      </div>
    </section>
  );
}

export default Product;