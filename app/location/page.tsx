export default function Location() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-4 text-amber-900">Где нас найти</h1>
      <p className="text-center text-gray-600 mb-12">Приходите в гости, мы всегда рады новым гостям!</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Информация */}
        <div className="space-y-8">
          {/* Адрес */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-amber-800 flex items-center">
              <span className="mr-2">📍</span> Адрес
            </h2>
            <p className="text-gray-700 text-lg">ул. Кофейная, 123</p>
            <p className="text-gray-600">Центральный район, г. Москва</p>
          </div>

          {/* Часы работы */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-amber-800 flex items-center">
              <span className="mr-2">🕒</span> Часы работы
            </h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-medium">Понедельник - Пятница</span>
                <span className="text-amber-700">8:00 - 22:00</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Суббота - Воскресенье</span>
                <span className="text-amber-700">9:00 - 23:00</span>
              </div>
            </div>
          </div>

          {/* Контакты */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-amber-800 flex items-center">
              <span className="mr-2">📞</span> Контакты
            </h2>
            <div className="space-y-3">
              <p className="flex items-center">
                <span className="w-24 text-gray-600">Телефон:</span>
                <a href="tel:+79991234567" className="text-amber-700 hover:underline">
                  +7 (999) 123-45-67
                </a>
              </p>
              <p className="flex items-center">
                <span className="w-24 text-gray-600">Email:</span>
                <a href="mailto:info@coffeehouse.ru" className="text-amber-700 hover:underline">
                  info@coffeehouse.ru
                </a>
              </p>
              <p className="flex items-center">
                <span className="w-24 text-gray-600">Instagram:</span>
                <a href="#" className="text-amber-700 hover:underline">
                  @coffeehouse
                </a>
              </p>
            </div>
          </div>

          {/* Как добраться */}
          <div className="bg-amber-50 rounded-lg p-6">
            <h3 className="font-semibold text-amber-800 mb-2">🚇 Как добраться:</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Метро "Центральная" (5 минут пешком)</li>
              <li>• Автобусы № 15, 27, 42 (остановка "Кофейная улица")</li>
              <li>• Бесплатная парковка для гостей</li>
            </ul>
          </div>
        </div>

        {/* Карта (заглушка) */}
        <div className="lg:sticky lg:top-8 h-[500px] bg-gradient-to-br from-amber-100 to-amber-300 rounded-lg shadow-xl overflow-hidden">
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
            <div className="text-8xl mb-4">🗺️</div>
            <h3 className="text-2xl font-bold text-amber-800 mb-2">Здесь будет карта</h3>
            <p className="text-amber-700 mb-4">
              Интерактивная карта с маршрутом до нашей кофейни
            </p>
            <div className="bg-white rounded-lg p-4 text-left w-full max-w-sm">
              <p className="text-sm text-gray-600 mb-2">Координаты:</p>
              <p className="font-mono text-amber-800">55.7558° N, 37.6176° E</p>
            </div>
            <div className="mt-6 text-sm text-amber-600">
              <p>Схема проезда:</p>
              <p className="mt-2">От метро "Центральная" прямо до перекрестка,</p>
              <p>налево, затем направо — вы на месте!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}