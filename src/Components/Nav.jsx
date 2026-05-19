import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

function Nav() {
  const totalItems = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  const navClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive ? "bg-slate-900 text-white" : "bg-slate-200 text-slate-800"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-xl font-extrabold tracking-tight">
          DoorStep.pk
        </Link>
        <nav className="flex items-center gap-3">
          <NavLink to="/" className={navClass}>
            Home
          </NavLink>
          <NavLink to="/cart" className={navClass}>
            Cart
            <span className="ml-2 rounded-full bg-amber-400 px-2 py-0.5 text-xs font-bold text-slate-900">
              {totalItems}
            </span>
          </NavLink>
          <NavLink to="/checkout" className={navClass}>
            Checkout
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Nav;