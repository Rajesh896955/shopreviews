import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-gray-900">
          ShopReview
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link href="/" className="transition-colors hover:text-gray-900">
            Home
          </Link>
          <Link href="/contact" className="transition-colors hover:text-gray-900">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
