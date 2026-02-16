import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-amber-800 text-white shadow-lg">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold hover:text-amber-200 transition">
            Coffee House
          </Link>
          <ul className="flex space-x-6">
            <li>
              <Link href="/" className="hover:text-amber-200 transition">
                Главная
              </Link>
            </li>
            <li>
              <Link href="/menu" className="hover:text-amber-200 transition">
                Меню
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-amber-200 transition">
                О нас
              </Link>
            </li>
            <li>
              <Link href="/location" className="hover:text-amber-200 transition">
                Где нас найти
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}