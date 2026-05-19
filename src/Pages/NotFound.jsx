import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
      <h1 className="text-7xl font-extrabold text-slate-200">404</h1>
      <h2 className="mt-4 text-2xl font-bold text-slate-900">Page Not Found</h2>
      <p className="mt-2 text-sm text-slate-500">
        Sorry, we could not find the page you were looking for.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-full bg-amber-400 px-6 py-2 text-sm font-semibold text-slate-900"
      >
        Go back home
      </Link>
    </div>
  );
}