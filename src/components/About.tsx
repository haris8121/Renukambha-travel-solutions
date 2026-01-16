import { Shield, Clock, Users, Award } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Shield,
      title: 'Safety First',
      description:
        'Your safety is our top priority. All vehicles are regularly maintained and inspected.',
    },
    {
      icon: Clock,
      title: 'On-Time Service',
      description:
        'Punctuality guaranteed. We value your time and ensure timely pickups and drops.',
    },
    {
      icon: Users,
      title: 'Professional Drivers',
      description:
        'Experienced and courteous drivers with extensive knowledge of routes.',
    },
    {
      icon: Award,
      title: 'Comfort & Quality',
      description:
        'Travel in comfort with our well-maintained, air-conditioned vehicles.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Us
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Shree Renukadevi Travel Solutions is your trusted partner for all
            travel needs. With years of experience in the industry, we provide
            safe, comfortable, and reliable transportation services across
            Karnataka and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-shadow duration-300"
            >
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <feature.icon className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                Why Choose Us?
              </h3>
              <p className="text-blue-100 mb-6">
                We understand that travel is more than just getting from point A
                to point B. It's about the experience, comfort, and peace of
                mind. That's why we're committed to providing exceptional
                service on every journey.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                  Transparent pricing with no hidden charges
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                  Well-maintained and sanitized vehicles
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                  24/7 customer support
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                  Flexible booking and cancellation policy
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm p-6 rounded-xl">
                <h4 className="text-3xl font-bold mb-2">5+</h4>
                <p className="text-blue-100">Years Experience</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm p-6 rounded-xl">
                <h4 className="text-3xl font-bold mb-2">1000+</h4>
                <p className="text-blue-100">Trips Completed</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm p-6 rounded-xl">
                <h4 className="text-3xl font-bold mb-2">98%</h4>
                <p className="text-blue-100">Customer Satisfaction</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm p-6 rounded-xl">
                <h4 className="text-3xl font-bold mb-2">24/7</h4>
                <p className="text-blue-100">Support Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
