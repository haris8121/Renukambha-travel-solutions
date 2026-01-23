import { Wind, Sparkles, Users as UsersIcon, Briefcase, CheckCircle } from 'lucide-react';
import carImage from '../assets/image.png';

const Vehicles = () => {
  const features = [
    {
      icon: Wind,
      title: 'Air-Conditioned',
      description: 'Climate controlled comfort',
    },
    {
      icon: Sparkles,
      title: 'Clean Interiors',
      description: 'Sanitized & well-maintained',
    },
    {
      icon: UsersIcon,
      title: 'Spacious Seating',
      description: 'Comfortable for 6-7 passengers',
    },
    {
      icon: Briefcase,
      title: 'Ample Luggage Space',
      description: 'Room for all your belongings',
    },
  ];

  const highlights = [
    'Premium SUV/MPV fleet',
    'Regular maintenance & safety checks',
    'GPS enabled vehicles',
    'First aid kit available',
    'Music system & charging ports',
    'Comfortable suspension for long trips',
  ];

  return (
    <section id="vehicles" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Vehicles
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Experience luxury and comfort with our fleet of premium vehicles.
            Every journey is designed to be memorable and comfortable.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src={carImage}
              alt="Premium White SUV"
              className="w-full rounded-2xl shadow-2xl"
            />
          </div>

          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Premium SUV/MPV
            </h3>
            <p className="text-gray-600 mb-8">
              Our flagship vehicles are designed for maximum comfort and safety.
              Whether you're traveling with family or on a business trip, our
              premium SUVs provide the perfect blend of luxury and reliability.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4"
                >
                  <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12 text-white">
          <h3 className="text-3xl font-bold mb-8 text-center">
            Vehicle Highlights
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white bg-opacity-10 backdrop-blur-sm p-4 rounded-lg hover:bg-opacity-20 transition-all"
              >
                <CheckCircle className="text-blue-400 flex-shrink-0" size={24} />
                <span>{highlight}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-300 mb-6">
              Experience the difference with our premium fleet
            </p>
            <a
              href="tel:9731383880"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
            >
              Book Your Ride Now
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="bg-gray-50 p-6 rounded-xl">
            <h4 className="text-3xl font-bold text-blue-600 mb-2">6-7</h4>
            <p className="text-gray-600">Seating Capacity</p>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl">
            <h4 className="text-3xl font-bold text-blue-600 mb-2">100%</h4>
            <p className="text-gray-600">Clean & Sanitized</p>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl">
            <h4 className="text-3xl font-bold text-blue-600 mb-2">GPS</h4>
            <p className="text-gray-600">Enabled Tracking</p>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl">
            <h4 className="text-3xl font-bold text-blue-600 mb-2">24/7</h4>
            <p className="text-gray-600">Service Available</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vehicles;
