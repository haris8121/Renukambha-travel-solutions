import { Phone, Mail, Instagram, MapPin } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Shree Renukadevi
              <br />
              Travel Solutions
            </h3>
            <p className="text-gray-400 mb-4">
              Reliable & Comfortable Travel Services
            </p>
            <p className="text-gray-400 text-sm">
              Your trusted partner for safe and comfortable journeys across
              Karnataka and beyond.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('vehicles')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Vehicles
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Airport Pickup & Drop</li>
              <li>Outstation Trips</li>
              <li>Local City Travel</li>
              <li>Family & Group Tours</li>
              <li>Corporate Travel</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="text-blue-400 flex-shrink-0 mt-1" size={18} />
                <div>
                  <a
                    href="tel:9731383880"
                    className="text-gray-400 hover:text-white transition-colors block"
                  >
                    Raj: 9731383880
                  </a>
                  <a
                    href="tel:9945430703"
                    className="text-gray-400 hover:text-white transition-colors block"
                  >
                    Prakash: 9945430703
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail className="text-blue-400 flex-shrink-0 mt-1" size={18} />
                <a
                  href="mailto:renukambatravelsolutions@gmail.com"
                  className="text-gray-400 hover:text-white transition-colors break-all"
                >
                  renukambatravelsolutions@gmail.com
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Instagram className="text-blue-400 flex-shrink-0 mt-1" size={18} />
                <a
                  href="https://instagram.com/Raj_kamba_r"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  @Raj_kamba_r
                </a>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="text-blue-400 flex-shrink-0 mt-1" size={18} />
                <span className="text-gray-400">
                  Karnataka & Neighboring States
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              &copy; {currentYear} Shree Renukadevi Travel Solutions. All rights
              reserved.
            </p>

            <div className="flex gap-4">
              <a
                href="https://instagram.com/Raj_kamba_r"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-blue-600 p-3 rounded-full transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="tel:9731383880"
                className="bg-gray-800 hover:bg-blue-600 p-3 rounded-full transition-colors"
              >
                <Phone size={20} />
              </a>
              <a
                href="mailto:renukambatravelsolutions@gmail.com"
                className="bg-gray-800 hover:bg-blue-600 p-3 rounded-full transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
