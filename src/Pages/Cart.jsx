import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { removeFromCart, updateQuantity } from "../store/cartSlice";

function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Your cart is empty</h2>
        <p className="mt-2 text-sm text-slate-500">
          Explore the catalog and add your first item.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-amber-400 px-6 py-2 text-sm font-semibold text-slate-900"
        >
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="h-24 w-24 rounded-2xl object-cover"
            />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-500">${item.price}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  dispatch(updateQuantity({ id: item.id, type: "decrement" }))
                }
                className="h-9 w-9 rounded-full border border-slate-200 text-lg"
              >
                -
              </button>
              <span className="w-8 text-center font-semibold">{item.quantity}</span>
              <button
                type="button"
                onClick={() =>
                  dispatch(updateQuantity({ id: item.id, type: "increment" }))
                }
                className="h-9 w-9 rounded-full border border-slate-200 text-lg"
              >
                +
              </button>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-slate-900">
                ${item.price * item.quantity}
              </p>
              <button
                type="button"
                onClick={() => dispatch(removeFromCart(item.id))}
                className="text-xs font-semibold uppercase tracking-wide text-rose-500"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-28">
        <h2 className="text-xl font-bold text-slate-900">Order summary</h2>
        <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
          <span>Items</span>
          <span>{items.length}</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm text-slate-500">
          <span>Delivery</span>
          <span>Free</span>
        </div>
        <div className="mt-4 flex items-center justify-between text-lg font-bold text-slate-900">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <Link
          to="/checkout"
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white"
        >
          Continue to checkout
        </Link>
      </aside>
    </section>
  );
}

export default Cart;