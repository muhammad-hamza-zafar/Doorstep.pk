import { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import Card from "../Components/Card";
import { addToCart } from "../store/cartSlice";

const API_BASE = "https://dummyjson.com";

function Home() {
    const dispatch = useDispatch();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [category, setCategory] = useState("all");
    const [query, setQuery] = useState("");
    const [sort, setSort] = useState("none");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;

        const fetchCategories = async () => {
            try {
                const response = await fetch(`${API_BASE}/products/categories`);
                const data = await response.json();
                if (isMounted) {
                    setCategories(data);
                }
            } catch (err) {
                if (isMounted) {
                    setCategories([]);
                }
            }
        };

        fetchCategories();

        return () => {
            isMounted = false;
        };
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        const fetchProducts = async (url) => {
            setLoading(true);
            setError("");

            try {
                const response = await fetch(url, { signal: controller.signal });
                const data = await response.json();
                setProducts(data.products ?? []);
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError("Unable to load products. Please try again.");
                }
            } finally {
                setLoading(false);
            }
        };

        const debounceId = setTimeout(() => {
            if (query.trim()) {
                fetchProducts(`${API_BASE}/products/search?q=${query.trim()}`);
                return;
            }

            if (category !== "all") {
                fetchProducts(`${API_BASE}/products/category/${category}`);
                return;
            }

            fetchProducts(`${API_BASE}/products`);
        }, 500);

        return () => {
            clearTimeout(debounceId);
            controller.abort();
        };
    }, [category, query]);

    const sortedProducts = useMemo(() => {
        if (sort === "none") {
            return products;
        }

        const next = [...products];
        next.sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price));
        return next;
    }, [products, sort]);

    const handleAdd = (product) => {
        dispatch(
            addToCart({
                id: product.id,
                title: product.title,
                price: product.price,
                thumbnail: product.thumbnail,
            })
        );
    };

    return (
        <section className="space-y-6">
            <header className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 text-white">
                <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
                    Fresh picks
                </p>
                <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
                    Shop the latest arrivals
                </h1>
                <p className="mt-2 max-w-2xl text-sm text-slate-200">
                    Discover curated favorites and drop them into your cart in seconds.
                </p>
            </header>

            <div className="grid gap-4 md:grid-cols-[1fr_auto_auto]">
                <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search products..."
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-slate-900 focus:outline-none"
                />
                <select
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-slate-900 focus:outline-none"
                >
                    <option value="all">All categories</option>
                    {categories.map((item) => {
                        const value = typeof item === "string" ? item : item.slug;
                        const label = typeof item === "string" ? item : item.name;

                        return (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        );
                    })}
                </select>
                <select
                    value={sort}
                    onChange={(event) => setSort(event.target.value)}
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-slate-900 focus:outline-none"
                >
                    <option value="none">Sort by</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                </select>
            </div>

            {loading && (
                <p className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
                    Loading products...
                </p>
            )}
            {error && (
                <p className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-sm text-rose-700">
                    {error}
                </p>
            )}

            {!loading && !error && (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {sortedProducts.map((product) => (
                        <Card key={product.id} product={product} onAdd={handleAdd} />
                    ))}
                </div>
            )}
        </section>
    );
}

export default Home;