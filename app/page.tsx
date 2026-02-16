import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero секция */}
      <section className="relative h-[600px] bg-gradient-to-r from-amber-900 to-amber-700 text-white">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Coffee House
            </h1>
            <p className="text-2xl mb-6 text-amber-200">
              Где каждая чашка кофе — это маленькое путешествие
            </p>
            <p className="text-lg mb-8">
              Мы создаем уютную атмосферу и варим лучший кофе в городе. 
              Используем только свежеобжаренные зерна и авторские рецепты.
            </p>
            <Link 
              href="/menu" 
              className="inline-block bg-amber-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-amber-500 transition transform hover:scale-105"
            >
              Посмотреть меню
            </Link>
          </div>
        </div>
      </section>

      {/* Промо секция */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-amber-50 rounded-lg">
              <div className="text-4xl mb-4">☕</div>
              <h3 className="text-xl font-bold mb-2">Авторский кофе</h3>
              <p className="text-gray-600">Уникальные рецепты от наших бариста</p>
            </div>
            <div className="text-center p-6 bg-amber-50 rounded-lg">
              <div className="text-4xl mb-4">🥐</div>
              <h3 className="text-xl font-bold mb-2">Свежая выпечка</h3>
              <p className="text-gray-600">Каждое утро прямо из печи</p>
            </div>
            <div className="text-center p-6 bg-amber-50 rounded-lg">
              <div className="text-4xl mb-4">🎵</div>
              <h3 className="text-xl font-bold mb-2">Уютная атмосфера</h3>
              <p className="text-gray-600">Живая музыка и приятная обстановка</p>
            </div>
          </div>
        </div>
      </section>

      {/* Изображение */}
      <section className="py-16 bg-amber-50">
        <div className="container mx-auto px-4">
          <div className="relative h-[400px] rounded-lg overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-400 opacity-90"></div>
            <div className="relative h-full flex items-center justify-center text-white text-center p-8">
              <div>
                <h2 className="text-3xl font-bold mb-4">Попробуйте наш фирменный кофе</h2>
                <p className="text-xl">Специальное предложение: кофе + десерт всего 499 ₽</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}