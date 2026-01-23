import { Phone, Calendar } from 'lucide-react';
import carImage from '../assets/image.png';

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden"
    >
      <div className="absolute inset-0 bg-black opacity-40"></div>

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${carImage})`,
          backgroundBlendMode: 'overlay',
        }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Shree Renukadevi
          <br />
          <span className="text-blue-400">Travel Solutions</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto">
          Reliable & Comfortable Travel Services
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="tel:9731383880"
            className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-3 w-full sm:w-auto justify-center"
          >
            <Phone size={24} />
            Call Now
          </a>

          <button
            onClick={() => scrollToSection('contact')}
            className="bg-white text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl flex items-center gap-3 w-full sm:w-auto justify-center"
          >
            <Calendar size={24} />
            Book a Trip
          </button>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
          <div className="bg-white bg-opacity-10 backdrop-blur-md p-6 rounded-lg">
            <h3 className="text-4xl font-bold text-blue-400 mb-2">500+</h3>
            <p className="text-gray-200">Happy Customers</p>
          </div>

          <div className="bg-white bg-opacity-10 backdrop-blur-md p-6 rounded-lg">
            <h3 className="text-4xl font-bold text-blue-400 mb-2">24/7</h3>
            <p className="text-gray-200">Available Service</p>
          </div>

          <div className="bg-white bg-opacity-10 backdrop-blur-md p-6 rounded-lg">
            <h3 className="text-4xl font-bold text-blue-400 mb-2">100%</h3>
            <p className="text-gray-200">Safety Guaranteed</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button
          onClick={() => scrollToSection('about')}
          className="text-white opacity-75 hover:opacity-100 transition-opacity"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Hero;
