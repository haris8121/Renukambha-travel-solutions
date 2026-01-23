import { Plane, MapPin, Building2, Users, Calendar } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Plane,
      title: 'Airport Pickup & Drop',
      description:
        'Comfortable and timely airport transfers. We track your flight and adjust pickup times accordingly.',
      features: ['Flight tracking', 'Meet & greet service', 'Luggage assistance'],
    },
    {
      icon: MapPin,
      title: 'Outstation Trips',
      description:
        'Travel anywhere in Karnataka and neighboring states with our reliable outstation services.',
      features: ['Flexible schedules', 'Multiple destinations', 'Experienced drivers'],
    },
    {
      icon: Building2,
      title: 'Local City Travel',
      description:
        'Explore your city with ease. Perfect for shopping, events, or daily commutes.',
      features: ['Hourly packages', 'Multiple stops', 'Best routes'],
    },
    {
      icon: Users,
      title: 'Family & Group Tours',
      description:
        'Spacious vehicles perfect for family trips and group outings. Make memories together.',
      features: ['Comfortable seating', 'Flexible itinerary', 'Tour planning'],
    },
    {
      icon: Calendar,
      title: 'Corporate Travel',
      description:
        'Professional transportation for business meetings, conferences, and corporate events.',
      features: ['Professional service', 'On-time guarantee', 'Bulk bookings'],
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We offer a wide range of travel services to meet all your
            transportation needs. From airport transfers to long-distance trips,
            we've got you covered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-8 group"
            >
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                <service.icon
                  className="text-blue-600 group-hover:text-white transition-colors duration-300"
                  size={32}
                />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>

              <p className="text-gray-600 mb-6">{service.description}</p>

              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-700">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="mt-6 text-blue-600 font-semibold hover:text-blue-700 transition-colors flex items-center gap-2">
                Learn More
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">
            Need a custom travel solution? We're here to help!
          </p>
          <a
            href="tel:9731383880"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
          >
            Contact Us for Custom Services
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
