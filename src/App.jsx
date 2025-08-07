import React from "react";
import "./App.css";
import { Phone, MapPin, Clock, Star, ChefHat, Users } from "lucide-react";

// Import images
import heroImage from "./assets/93qAD4cmX3OG.jpg";
import burgerImage from "./assets/eDR1sfBUn9Yt.jpg";
import menuImage from "./assets/mz6T7LvslmqQ.jpg";

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <ChefHat className="h-8 w-8 text-red-500 mr-2" />
              <span className="text-2xl font-bold text-gray-800">
                Aryan Fast Food
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#home"
                className="text-gray-700 hover:text-red-500 transition-colors"
              >
                Home
              </a>
              <a
                href="#menu"
                className="text-gray-700 hover:text-red-500 transition-colors"
              >
                Menu
              </a>
              <a
                href="#about"
                className="text-gray-700 hover:text-red-500 transition-colors"
              >
                About
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-red-500 transition-colors"
              >
                Contact
              </a>
              <a
                href="tel:7747873965"
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors flex items-center"
              >
                <Phone className="h-4 w-4 mr-2" />
                Order Now
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fade-in">
            Aryan Fast Food
          </h1>
          <p className="text-xl md:text-2xl mb-8 animate-fade-in-delay">
            Delicious Food, Quick Service, Unbeatable Taste!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="tel:7747873965"
              className="bg-red-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-600 transition-all transform hover:scale-105 flex items-center"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call Now: 7747873965
            </a>
            <a
              href="#menu"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-gray-800 transition-all"
            >
              View Menu
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              About Aryan Fast Food
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Welcome to Aryan Fast Food, where quality meets speed. Under the
              leadership of our owner, Rajesh Kumar Bais, we've been serving the
              community with fresh, delicious, and affordable fast food.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ChefHat className="h-8 w-8 text-red-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fresh Ingredients</h3>
              <p className="text-gray-600">
                We use only the freshest ingredients to ensure every bite is
                delicious and nutritious.
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quick Service</h3>
              <p className="text-gray-600">
                Fast preparation without compromising on quality. Your time is
                valuable to us.
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-yellow-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Family Owned</h3>
              <p className="text-gray-600">
                A family business led by Rajesh Kumar Bais, serving the
                community with love and care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Our Popular Menu
            </h2>
            <p className="text-xl text-gray-600">
              Taste the difference with our signature dishes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Menu Item 1 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img
                src={burgerImage}
                alt="Delicious Burger"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Special Burger</h3>
                <p className="text-gray-600 mb-4">
                  Juicy beef patty with fresh vegetables and our special sauce
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-red-500">₹120</span>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-gray-600">4.8</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Menu Item 2 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img
                src={menuImage}
                alt="Fast Food Combo"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Combo Meal</h3>
                <p className="text-gray-600 mb-4">
                  Burger, fries, and drink - perfect value combo
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-red-500">₹180</span>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-gray-600">4.9</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Menu Item 3 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img
                src={heroImage}
                alt="Crispy Fries"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Crispy Fries</h3>
                <p className="text-gray-600 mb-4">
                  Golden crispy fries with our signature seasoning
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-red-500">₹60</span>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-gray-600">4.7</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <a
              href="tel:7747873965"
              className="bg-red-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-600 transition-all transform hover:scale-105 inline-flex items-center"
            >
              <Phone className="h-5 w-5 mr-2" />
              Order Your Favorite
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-300">
              Ready to order? Contact us now!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Phone</h3>
              <p className="text-gray-300 mb-2">Call us for quick orders</p>
              <a
                href="tel:7747873965"
                className="text-red-400 hover:text-red-300 text-lg font-semibold"
              >
                7747873965
              </a>
            </div>

            <div className="text-center">
              <div className="bg-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Location</h3>
              <p className="text-gray-300 mb-2">Visit our restaurant</p>
              <p className="text-gray-300">
                Main Market Rajmilan
                <br />
                Near State Bank of India
              </p>
            </div>

            <div className="text-center">
              <div className="bg-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Hours</h3>
              <p className="text-gray-300 mb-2">We're open</p>
              <p className="text-gray-300">
                Mon - Sun
                <br />
                10:00 AM - 11:00 PM
              </p>
            </div>
          </div>

          <div className="text-center mt-16 p-8 bg-gray-700 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">
              Owner: Rajesh Kumar Bais
            </h3>
            <p className="text-gray-300 mb-6">
              "At Aryan Fast Food, we believe in serving quality food with a
              smile. Every dish is prepared with care and love for our valued
              customers."
            </p>
            <a
              href="tel:7747873965"
              className="bg-red-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-600 transition-all transform hover:scale-105 inline-flex items-center"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call Now: 7747873965
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <ChefHat className="h-8 w-8 text-red-500 mr-2" />
              <span className="text-2xl font-bold">Aryan Fast Food</span>
            </div>
            <div className="text-center md:text-right">
              <p className="text-gray-400">
                © 2025 Aryan Fast Food. All rights reserved.
              </p>
              <p className="text-gray-400">
                Owner: Rajesh Kumar Bais | Phone: 7747873965
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
