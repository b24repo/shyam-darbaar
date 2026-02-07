'use client'
import { Phone, MapPin, Clock, Star, UtensilsCrossed, Flame, Crown, MessageCircle } from 'lucide-react'

export default function Home() {
  const whatsappLink = "https://wa.me/919116661119?text=Hi!%20I%20found%20you%20on%20your%20website.%20I'd%20like%20to%20make%20a%20reservation."

  return (
    <main className="min-h-screen bg-gradient-to-b from-red-900 via-rose-800 to-orange-900">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1567337710282-00832b415979?w=1920')] bg-cover bg-center opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-red-900/80 to-transparent"></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <Crown className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">Shyam Darbaar</h1>
          <p className="text-xl md:text-2xl text-rose-200 mb-6">Royal North Indian Cuisine</p>
          
          <div className="flex items-center justify-center gap-2 text-yellow-400 mb-8">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-6 h-6 ${i < 5 ? 'fill-current' : ''}`} />
            ))}
            <span className="text-white ml-2">4.5 • 779 Reviews</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={whatsappLink} target="_blank" className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center justify-center gap-2">
              <MessageCircle className="w-6 h-6" /> Book Table
            </a>
            <a href="tel:+919116661119" className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center justify-center gap-2">
              <Phone className="w-6 h-6" /> Call Now
            </a>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-red-900 mb-12">Our Specialties</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Flame, title: 'Tandoor Specials', desc: 'Naan, Roti, Tandoori Chicken, Paneer Tikka' },
              { icon: UtensilsCrossed, title: 'Main Course', desc: 'Dal Makhani, Paneer Butter Masala, Biryani' },
              { icon: Crown, title: 'Thali', desc: 'Royal Rajasthani & North Indian Thalis' },
            ].map((item, i) => (
              <div key={i} className="bg-gradient-to-br from-red-50 to-rose-50 p-8 rounded-2xl text-center hover:shadow-xl">
                <div className="bg-red-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-red-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4 bg-red-900 text-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">
          {[
            { num: '779+', label: 'Happy Reviews' },
            { num: '4.5★', label: 'Google Rating' },
            { num: '100+', label: 'Menu Items' },
            { num: 'Pure Veg', label: 'Available' },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-4xl font-bold text-yellow-400 mb-2">{stat.num}</div>
              <div className="text-rose-200">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Location */}
      <section className="py-20 px-4 bg-gray-100">
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-3xl font-bold text-center text-red-900 mb-8">Visit Us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-red-600 mt-1" />
                <div>
                  <h3 className="font-bold">Address</h3>
                  <p className="text-gray-600">C-17, Swej Farm Rd, Hawa Sadak, Bais Godam, Jaipur</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-red-600 mt-1" />
                <div>
                  <h3 className="font-bold">Phone</h3>
                  <a href="tel:+919116661119" className="text-red-600">+91 91166 61119</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-red-600 mt-1" />
                <div>
                  <h3 className="font-bold">Hours</h3>
                  <p className="text-gray-600">11:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <a href={whatsappLink} target="_blank" className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2">
                <MessageCircle /> Reserve Table
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-red-950 text-white py-8 px-4 text-center">
        <Crown className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
        <p className="text-xl font-bold">Shyam Darbaar Restaurant</p>
        <p className="text-rose-300 mt-2">Royal North Indian Dining Experience</p>
        <p className="text-rose-400 text-sm mt-4">© 2024 All rights reserved.</p>
      </footer>
    </main>
  )
}
