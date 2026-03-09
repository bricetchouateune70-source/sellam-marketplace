import { useState } from 'react'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-slate-900">Sellam</h1>
              <span className="ml-2 text-sm text-slate-500 hidden sm:inline">Buy & Sell Locally</span>
            </div>
            <nav className="flex items-center space-x-4">
              <button className="text-slate-600 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium">
                Browse
              </button>
              <button className="text-slate-600 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium">
                Sell
              </button>
              <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
                Sign In
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
              Buy & Sell Locally in Cameroon
            </h2>
            <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
              Discover great deals on electronics, vehicles, furniture, and more in your area. 
              Connect with sellers directly via WhatsApp or in-person.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  className="flex-1 px-5 py-4 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent text-lg"
                />
                <select className="px-4 py-4 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-500 bg-white text-slate-600">
                  <option value="">All Cities</option>
                  <option value="douala">Douala</option>
                  <option value="yaounde">Yaoundé</option>
                  <option value="bafoussam">Bafoussam</option>
                  <option value="bamenda">Bamenda</option>
                  <option value="garoua">Garoua</option>
                </select>
                <button className="bg-slate-900 text-white px-8 py-4 rounded-xl font-semibold hover:bg-slate-800 transition-colors">
                  Search
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">Popular Categories</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <div key={category.name} className="p-4 rounded-xl border border-slate-200 hover:border-slate-400 hover:shadow-md transition-all cursor-pointer text-center">
                  <div className="text-3xl mb-2">{category.icon}</div>
                  <p className="font-medium text-slate-700">{category.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Ads */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-bold text-slate-900">Recent Listings</h3>
              <button className="text-slate-600 hover:text-slate-900 font-medium">
                View All →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentAds.map((ad) => (
                <div key={ad.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="h-48 bg-slate-100 flex items-center justify-center">
                    <span className="text-4xl">📦</span>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-500 mb-1">{ad.location} • {ad.date}</p>
                    <h4 className="font-semibold text-slate-900 mb-2 truncate">{ad.title}</h4>
                    <p className="text-lg font-bold text-slate-900">{ad.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-slate-900 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-3xl font-bold mb-4">Start Selling Today</h3>
            <p className="text-slate-300 mb-8 text-lg">
              List your items in minutes and reach thousands of buyers in Cameroon
            </p>
            <button className="bg-white text-slate-900 px-8 py-4 rounded-xl font-semibold hover:bg-slate-100 transition-colors">
              Post a Free Ad
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <div className="mb-4 sm:mb-0">
              <span className="text-xl font-bold text-slate-900">Sellam</span>
              <span className="ml-2 text-sm text-slate-500">Buy & Sell Locally</span>
            </div>
            <div className="flex space-x-6 text-sm text-slate-600">
              <a href="#" className="hover:text-slate-900">About</a>
              <a href="#" className="hover:text-slate-900">Terms</a>
              <a href="#" className="hover:text-slate-900">Privacy</a>
              <a href="#" className="hover:text-slate-900">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

const categories = [
  { name: 'Electronics', icon: '📱' },
  { name: 'Vehicles', icon: '🚗' },
  { name: 'Furniture', icon: '🛋️' },
  { name: 'Fashion', icon: '👔' },
  { name: 'Real Estate', icon: '🏠' },
  { name: 'Jobs', icon: '💼' },
]

const recentAds = [
  { id: 1, title: 'iPhone 13 Pro Max 256GB', price: '350,000 XAF', location: 'Douala', date: '2 days ago' },
  { id: 2, title: 'Toyota Camry 2018', price: '8,500,000 XAF', location: 'Yaoundé', date: '3 days ago' },
  { id: 3, title: 'Samsung Smart TV 55"', price: '180,000 XAF', location: 'Douala', date: '1 week ago' },
  { id: 4, title: 'Modern Sofa Set', price: '120,000 XAF', location: 'Bafoussam', date: '5 days ago' },
]

export default App