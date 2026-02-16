export default function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="bg-amber-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Coffee House</h3>
            <p className="text-amber-200">Уютное место для любителей кофе</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Часы работы</h3>
            <p className="text-amber-200">Пн-Пт: 8:00 - 22:00</p>
            <p className="text-amber-200">Сб-Вс: 9:00 - 23:00</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Контакты</h3>
            <p className="text-amber-200">ул. Кофейная, 123</p>
            <p className="text-amber-200">+7 (999) 123-45-67</p>
            <p className="text-amber-200">info@coffeehouse.ru</p>
          </div>
        </div>
        <div className="border-t border-amber-700 mt-8 pt-4 text-center text-amber-300">
          <p>&copy; {currentYear} Coffee House. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}