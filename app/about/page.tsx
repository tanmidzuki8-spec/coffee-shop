export default function About() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-4 text-amber-900">О нас</h1>
      
      <div className="max-w-4xl mx-auto">
        {/* История */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-amber-800">Наша история</h2>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <p className="text-gray-700 mb-4 leading-relaxed">
              Coffee House открыла свои двери в 2015 году. Все началось с мечты создать уютное место, 
              где каждый сможет насладиться качественным кофе в приятной атмосфере. За эти годы мы 
              выросли из маленькой кофейни в любимое место встреч жителей района.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Сегодня мы гордимся тем, что стали не просто кофейней, а настоящим центром притяжения 
              для ценителей хорошего кофе и уютной атмосферы.
            </p>
          </div>
        </section>

        {/* Концепция */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-amber-800">Наша концепция</h2>
          <div className="bg-amber-50 rounded-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-3 text-amber-900">Миссия</h3>
                <p className="text-gray-700">
                  Мы стремимся сделать каждый день наших гостей немного лучше, 
                  даря им качественный кофе и приятные эмоции.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 text-amber-900">Видение</h3>
                <p className="text-gray-700">
                  Стать местом, куда хочется возвращаться снова и снова, 
                  местом, где рождаются теплые воспоминания.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Ценности */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-amber-800">Наши ценности</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-4xl mb-3">🌱</div>
              <h3 className="font-semibold mb-2 text-amber-800">Качество</h3>
              <p className="text-gray-600 text-sm">
                Используем только свежеобжаренные зерна и натуральные продукты
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-4xl mb-3">🤝</div>
              <h3 className="font-semibold mb-2 text-amber-800">Гостеприимство</h3>
              <p className="text-gray-600 text-sm">
                Каждый гость для нас — особенный, мы создаем атмосферу уюта
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-4xl mb-3">💚</div>
              <h3 className="font-semibold mb-2 text-amber-800">Любовь</h3>
              <p className="text-gray-600 text-sm">
                Вкладываем душу в каждую чашку кофе и каждое блюдо
              </p>
            </div>
          </div>
        </section>

        {/* Подход к приготовлению */}
        <section>
          <h2 className="text-2xl font-bold mb-4 text-amber-800">Подход к приготовлению кофе</h2>
          <div className="bg-gradient-to-r from-amber-700 to-amber-600 text-white rounded-lg p-8">
            <div className="max-w-3xl">
              <p className="text-lg mb-4">
                Мы относимся к приготовлению кофе как к искусству. Каждый этап — 
                от выбора зерен до подачи — мы контролируем лично.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <span className="mr-2">✓</span>
                  Свежая обжарка зерен каждую неделю
                </li>
                <li className="flex items-center">
                  <span className="mr-2">✓</span>
                  Профессиональное оборудование
                </li>
                <li className="flex items-center">
                  <span className="mr-2">✓</span>
                  Обученные бариста с опытом работы
                </li>
                <li className="flex items-center">
                  <span className="mr-2">✓</span>
                  Авторские рецепты и сезонные предложения
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}