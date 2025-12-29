import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      {/* Navigation */}
      <nav className="max-w-6xl mx-auto mb-12">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-700">SimpleApp</h1>
          <div className="space-x-6">
            <a href="#" className="text-gray-600 hover:text-indigo-600 font-medium">Home</a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 font-medium">About</a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 font-medium">Contact</a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-indigo-600">Tailwind CSS v4</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            A simple, clean React app built with the latest Tailwind CSS using Vite plugin.
            No configuration files needed!
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg">
              Get Started
            </button>
            <button className="bg-white text-indigo-600 border-2 border-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors">
              Learn More
            </button>
          </div>
        </section>

        {/* Features Grid */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Fast Setup</h3>
              <p className="text-gray-600">No configuration files needed. Just install and import.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🎨</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Modern Design</h3>
              <p className="text-gray-600">Built with Tailwind's latest utilities and features.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Responsive</h3>
              <p className="text-gray-600">Looks great on mobile, tablet, and desktop.</p>
            </div>
          </div>
        </section>

        {/* Example Components */}
        <section className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Try These Components</h2>
          
          <div className="space-y-8">
            {/* Cards */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Cards</h3>
              <div className="flex flex-wrap gap-4">
                <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-6 rounded-xl w-64">
                  <h4 className="font-bold text-lg mb-2">Primary Card</h4>
                  <p>With gradient background</p>
                </div>
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-xl w-64">
                  <h4 className="font-bold text-lg mb-2">Secondary Card</h4>
                  <p>Another beautiful gradient</p>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Buttons</h3>
              <div className="flex flex-wrap gap-4">
                <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition-colors">
                  Success
                </button>
                <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-colors">
                  Danger
                </button>
                <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg transition-colors">
                  Warning
                </button>
                <button className="bg-gray-800 hover:bg-black text-white px-6 py-2 rounded-lg transition-colors">
                  Dark
                </button>
              </div>
            </div>

            {/* Alerts */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Alerts</h3>
              <div className="space-y-4">
                <div className="bg-blue-100 border border-blue-300 text-blue-800 px-4 py-3 rounded-lg">
                  This is an informational message
                </div>
                <div className="bg-green-100 border border-green-300 text-green-800 px-4 py-3 rounded-lg">
                  Success! Your action was completed
                </div>
                <div className="bg-red-100 border border-red-300 text-red-800 px-4 py-3 rounded-lg">
                  Error! Something went wrong
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-600 border-t pt-8">
          <p className="mb-2">Built with React + Vite + Tailwind CSS v4</p>
          <p className="text-sm">No tailwind.config.js or postcss.config.js needed!</p>
        </footer>
      </main>
    </div>
  )
}

export default App