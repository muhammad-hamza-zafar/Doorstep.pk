import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { clearCart } from "../store/cartSlice";

function Checkout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = () => {
    dispatch(clearCart());
    navigate("/");
  };

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Nothing to checkout</h2>
        <p className="mt-2 text-sm text-slate-500">
          Add products to your cart before placing an order.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-amber-400 px-6 py-2 text-sm font-semibold text-slate-900"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="h-20 w-20 rounded-2xl object-cover"
            />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-500">${item.price}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500">Qty {item.quantity}</p>
              <p className="text-lg font-bold text-slate-900">
                ${item.price * item.quantity}
              </p>
            </div>
          </div>
        ))}
      </div>

      <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-28">
        <h2 className="text-xl font-bold text-slate-900">Payment summary</h2>
        <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
          <span>Subtotal</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm text-slate-500">
          <span>Shipping</span>
          <span>Free</span>
        </div>
        <div className="mt-4 flex items-center justify-between text-lg font-bold text-slate-900">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <button
          type="button"
          onClick={handlePlaceOrder}
          className="mt-6 w-full rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white"
        >
          Place order
        </button>
        <p className="mt-4 text-xs text-slate-400">
          You will receive a confirmation message after placing the order.
        </p>
      </aside>
    </section>
  );
}

export default Checkout;