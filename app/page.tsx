import Link from "next/link";

export default function Home() {
  return (
    <main className="flex-1 bg-white text-slate-900">
      <section className="max-w-5xl mx-auto px-5 py-24 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Welcome to Shop<span className="text-green-600">Review</span>
        </h1>
        <p className="mt-5 text-lg text-slate-600 max-w-2xl mx-auto">
          Discover trusted local shops, share your shopping experiences, and
          earn exciting rewards with every approved visit.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/about"
            className="px-6 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition"
          >
            Learn More
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}
