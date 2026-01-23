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
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* HD Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${carImage})`,
          imageRendering: 'crisp-edges',
          WebkitBackfaceVisibility: 'hidden',
          backfaceVisibility: 'hidden',
          transform: 'translateZ(0)',
        }}
      >
        {/* Gradient Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-transparent"></div>
      </div>

      {/* Animated background effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white mb-6 leading-tight drop-shadow-2xl">
          <span className="block mb-2 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent animate-pulse">
            Shree Renukadevi
          </span>
          <span className="block text-blue-400 drop-shadow-lg">Travel Solutions</span>
        </h1>

        <p className="text-xl md:text-2xl lg:text-3xl text-gray-100 mb-12 max-w-3xl mx-auto font-medium drop-shadow-lg">
          Reliable & Comfortable Travel Services
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href="tel:9731383880"
            className="group bg-blue-600 text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-blue-700 transition-all duration-300 shadow-2xl hover:shadow-blue-500/50 hover:scale-105 flex items-center gap-3 w-full sm:w-auto justify-center transform"
          >
            <Phone size={24} className="group-hover:animate-pulse" />
            Call Now
          </a>

          <button
            onClick={() => scrollToSection('contact')}
            className="group bg-white text-gray-900 px-10 py-5 rounded-full text-lg font-bold hover:bg-gray-50 transition-all duration-300 shadow-2xl hover:shadow-white/50 hover:scale-105 flex items-center gap-3 w-full sm:w-auto justify-center transform"
          >
            <Calendar size={24} className="group-hover:animate-pulse" />
            Book a Trip
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 text-white">
          <div className="group bg-white/15 backdrop-blur-lg p-8 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl transform">
            <h3 className="text-5xl lg:text-6xl font-extrabold text-blue-400 mb-3 drop-shadow-lg">500+</h3>
            <p className="text-gray-100 text-lg font-medium">Happy Customers</p>
          </div>

          <div className="group bg-white/15 backdrop-blur-lg p-8 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl transform">
            <h3 className="text-5xl lg:text-6xl font-extrabold text-blue-400 mb-3 drop-shadow-lg">24/7</h3>
            <p className="text-gray-100 text-lg font-medium">Available Service</p>
          </div>

          <div className="group bg-white/15 backdrop-blur-lg p-8 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl transform">
            <h3 className="text-5xl lg:text-6xl font-extrabold text-blue-400 mb-3 drop-shadow-lg">100%</h3>
            <p className="text-gray-100 text-lg font-medium">Safety Guaranteed</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <button
          onClick={() => scrollToSection('about')}
          className="text-white opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-110 animate-bounce"
          aria-label="Scroll down"
        >
          <svg
            className="w-10 h-10 drop-shadow-lg"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Hero;
