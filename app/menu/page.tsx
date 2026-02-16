import Link from 'next/link'

// Данные меню
const menuItems = [
  {
    id: 1,
    name: 'Эспрессо',
    description: 'Крепкий черный кофе с насыщенным вкусом',
    price: '150 ₽',
    category: 'Кофе'
  },
  {
    id: 2,
    name: 'Капучино',
    description: 'Кофе с молочной пенкой и нежным вкусом',
    price: '250 ₽',
    category: 'Кофе'
  },
  {
    id: 3,
    name: 'Латте',
    description: 'Мягкий кофе с большим количеством молока',
    price: '270 ₽',
    category: 'Кофе'
  },
  {
    id: 4,
    name: 'Круассан с шоколадом',
    description: 'Хрустящий круассан с начинкой из бельгийского шоколада',
    price: '200 ₽',
    category: 'Выпечка'
  },
  {
    id: 5,
    name: 'Чизкейк',
    description: 'Нежный сырный десерт с ягодным соусом',
    price: '280 ₽',
    category: 'Десерты'
  },
  {
    id: 6,
    name: 'Сэндвич с лососем',
    description: 'Свежий сэндвич с лососем, сливочным сыром и зеленью',
    price: '350 ₽',
    category: 'Закуски'
  }
]

export default function Menu() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-4 text-amber-900">Наше меню</h1>
      <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
        У нас вы найдете разнообразные напитки и блюда, приготовленные с любовью из свежих продуктов
      </p>

      {/* Категории меню */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {['Кофе', 'Выпечка', 'Десерты', 'Закуски'].map((category) => (
          <div key={category} className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-amber-800 border-b-2 border-amber-200 pb-2">
              {category}
            </h2>
            <div className="space-y-4">
              {menuItems
                .filter(item => item.category === category)
                .map((item) => (
                  <Link 
                    href={`/menu/${item.id}`} 
                    key={item.id}
                    className="block bg-white rounded-lg shadow-md hover:shadow-xl transition p-4 border border-amber-100"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-semibold text-amber-900">{item.name}</h3>
                      <span className="text-lg font-bold text-amber-700">{item.price}</span>
                    </div>
                    <p className="text-gray-600">{item.description}</p>
                    <div className="mt-2 text-amber-600 text-sm hover:underline">
                      Подробнее →
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}