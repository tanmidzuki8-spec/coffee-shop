import Link from 'next/link'
import { notFound } from 'next/navigation'

// Данные блюд (в реальном проекте должны быть в отдельном файле)
const menuItems = {
  '1': {
    id: 1,
    name: 'Эспрессо',
    description: 'Крепкий черный кофе с насыщенным вкусом и богатым ароматом. Приготовлен из 100% арабики, обжаренной специально для нашей кофейни.',
    price: '150 ₽',
    category: 'Кофе',
    image: '/espresso.jpg',
    composition: 'Кофе, вода',
    weight: '30 мл'
  },
  '2': {
    id: 2,
    name: 'Капучино',
    description: 'Классический итальянский напиток с идеальным балансом эспрессо, горячего молока и молочной пены.',
    price: '250 ₽',
    category: 'Кофе',
    image: '/cappuccino.jpg',
    composition: 'Эспрессо, молоко, молочная пена',
    weight: '200 мл'
  },
  '3': {
    id: 3,
    name: 'Латте',
    description: 'Мягкий и нежный кофейный напиток с большим количеством молока и тонкой шапкой молочной пены.',
    price: '270 ₽',
    category: 'Кофе',
    image: '/latte.jpg',
    composition: 'Эспрессо, молоко, молочная пена',
    weight: '300 мл'
  },
  '4': {
    id: 4,
    name: 'Круассан с шоколадом',
    description: 'Свежий круассан из слоеного теста с начинкой из бельгийского шоколада. Выпекается каждое утро.',
    price: '200 ₽',
    category: 'Выпечка',
    image: '/croissant.jpg',
    composition: 'Мука, масло, шоколад, сахар',
    weight: '80 г'
  },
  '5': {
    id: 5,
    name: 'Чизкейк',
    description: 'Нежный сырный десерт на песочной основе с ягодным соусом. Готовится по классическому рецепту.',
    price: '280 ₽',
    category: 'Десерты',
    image: '/cheesecake.jpg',
    composition: 'Сливочный сыр, печенье, ягоды',
    weight: '120 г'
  },
  '6': {
    id: 6,
    name: 'Сэндвич с лососем',
    description: 'Сытный сэндвич с слабосоленым лососем, сливочным сыром, свежим огурцом и зеленью на хрустящей чиабатте.',
    price: '350 ₽',
    category: 'Закуски',
    image: '/sandwich.jpg',
    composition: 'Чиабатта, лосось, сливочный сыр, огурец, зелень',
    weight: '200 г'
  }
}

export default function MenuItem({ params }: { params: { id: string } }) {
  const item = menuItems[params.id as keyof typeof menuItems]

  if (!item) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <Link 
          href="/menu" 
          className="inline-block mb-6 text-amber-600 hover:text-amber-800 transition"
        >
          ← Назад в меню
        </Link>

        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2">
              <div className="h-64 md:h-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                <span className="text-8xl opacity-50">☕</span>
              </div>
            </div>
            <div className="md:w-1/2 p-8">
              <div className="mb-4">
                <span className="text-sm text-amber-600 font-semibold uppercase tracking-wide">
                  {item.category}
                </span>
                <h1 className="text-3xl font-bold text-amber-900 mt-1">{item.name}</h1>
              </div>

              <div className="mb-6">
                <p className="text-gray-600 text-lg">{item.description}</p>
              </div>

              <div className="mb-6 space-y-3">
                <div className="flex items-center">
                  <span className="w-24 text-gray-500">Состав:</span>
                  <span className="text-gray-800">{item.composition}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-24 text-gray-500">Вес/Объем:</span>
                  <span className="text-gray-800">{item.weight}</span>
                </div>
              </div>

              <div className="border-t border-amber-100 pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-amber-900">{item.price}</span>
                  <button className="bg-amber-600 text-white px-8 py-3 rounded-lg hover:bg-amber-500 transition">
                    Заказать
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Похожие товары */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-amber-900 mb-6">Похожие товары</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.values(menuItems)
              .filter(i => i.category === item.category && i.id !== item.id)
              .slice(0, 3)
              .map((similarItem) => (
                <Link 
                  href={`/menu/${similarItem.id}`} 
                  key={similarItem.id}
                  className="block bg-amber-50 rounded-lg p-4 hover:shadow-md transition"
                >
                  <h3 className="font-semibold text-amber-800">{similarItem.name}</h3>
                  <p className="text-amber-600 font-bold mt-2">{similarItem.price}</p>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}