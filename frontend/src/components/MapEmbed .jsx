import React, { useState } from 'react';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import { FiMail, FiPhone } from 'react-icons/fi';

const MapEmbed = () => {
  const [loading, setLoading] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [isAccordionOpen, setAccordionOpen] = useState(null);

  // Handle location change
  const handleLocationChange = (event) => {
    const selected = event.target.value;
    setSelectedLocation(selected);

    if (selected === 'dmart-karvenagar') {
      setLoading(true);
    }
  };

  const handleIframeLoad = () => {
    setLoading(false);
  };

  // Toggle accordion
  const toggleAccordion = (index) => {
    setAccordionOpen(index === isAccordionOpen ? null : index);
  };

  return (
    <div className="w-screen min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-green-600 text-white p-4 flex justify-between items-center shadow-md fixed top-0 w-full z-10">
        <div className="text-2xl font-bold">Smart Shopping</div>
        <nav className="space-x-8 text-lg">
          <a href="#home" className="hover:text-yellow-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-yellow-400 transition-colors">About</a>
          <a href="#contact" className="hover:text-yellow-400 transition-colors">Contact Us</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="bg-gradient-to-r from-green-500 to-green-700 text-white text-center py-24 mt-16 relative overflow-hidden"
      >
        <h1 className="text-5xl font-extrabold mb-6 animate-float">Welcome to Smart Shopping!</h1>
        <p className="text-2xl max-w-3xl mx-auto mb-8 animate-fadeIn">
          Navigate through your favorite stores effortlessly. Experience the future of shopping with
          our smart cart and indoor navigation services at DMart and Zudio!
        </p>
        <button className="mt-8 bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-bold py-3 px-8 rounded-lg shadow-md transition-all animate-bounce">
          Start Shopping Now
        </button>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-16 bg-gray-100">
        <h2 className="text-4xl font-bold text-center mb-10">About Us</h2>
        <div className="max-w-4xl mx-auto">
          <div className="bg-white shadow-md rounded-lg">
            {/* Accordion for Services */}
            <div
              onClick={() => toggleAccordion(1)}
              className="cursor-pointer p-4 border-b-2 flex justify-between items-center"
            >
              <h3 className="text-2xl font-bold">Our Services</h3>
              <span>{isAccordionOpen === 1 ? '-' : '+'}</span>
            </div>
            {isAccordionOpen === 1 && (
              <div className="p-4 bg-gray-50">
                <ul className="list-disc pl-6 space-y-2">
                  <li>Indoor navigation using smart carts at DMart and Zudio.</li>
                  <li>Real-time product location assistance.</li>
                  <li>Efficient checkout process with RFID technology.</li>
                  <li>Exclusive offers and recommendations while shopping.</li>
                </ul>
              </div>
            )}

            {/* Accordion for Our Vision */}
            <div
              onClick={() => toggleAccordion(2)}
              className="cursor-pointer p-4 border-b-2 flex justify-between items-center"
            >
              <h3 className="text-2xl font-bold">Our Vision</h3>
              <span>{isAccordionOpen === 2 ? '-' : '+'}</span>
            </div>
            {isAccordionOpen === 2 && (
              <div className="p-4 bg-gray-50">
                <p>
                  We aim to revolutionize the shopping experience by integrating technology into everyday
                  activities, making shopping smarter, faster, and more enjoyable.
                </p>
              </div>
            )}

            {/* Accordion for Our Team */}
            <div
              onClick={() => toggleAccordion(3)}
              className="cursor-pointer p-4 flex justify-between items-center"
            >
              <h3 className="text-2xl font-bold">Our Team</h3>
              <span>{isAccordionOpen === 3 ? '-' : '+'}</span>
            </div>
            {isAccordionOpen === 3 && (
              <div className="p-4 bg-gray-50">
                <p>
                  Our team is a group of innovators passionate about enhancing customer experiences through
                  the power of technology. From developers to designers, we strive to bring the best shopping
                  experience to life.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Location Selection Section */}
      

      {/* Contact Us Section */}
      <section id="contact" className="py-16 bg-gray-100">
        <h2 className="text-4xl font-bold text-center mb-10">Contact Us</h2>
        <div className="max-w-4xl mx-auto">
          <div className="bg-white shadow-md rounded-lg p-6">
            <ul className="space-y-4">
              {[
                { name: 'John Doe', email: 'john@example.com', phone: '123-456-7890' },
                { name: 'Jane Smith', email: 'jane@example.com', phone: '987-654-3210' },
                { name: 'Mike Johnson', email: 'mike@example.com', phone: '555-555-5555' },
                { name: 'Alice Williams', email: 'alice@example.com', phone: '666-666-6666' },
                { name: 'Bob Brown', email: 'bob@example.com', phone: '777-777-7777' },
              ].map((contact, index) => (
                <li key={index} className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold">{contact.name}</h3>
                    <p className="text-gray-600 flex items-center"><FiMail className="mr-2" /> {contact.email}</p>
                    <p className="text-gray-600 flex items-center"><FiPhone className="mr-2" /> {contact.phone}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white p-8 mt-8 text-center">
        <div className="flex justify-center space-x-6 mb-4">
          <FaFacebook className="h-8 w-8 cursor-pointer hover:text-blue-500 transition-colors" />
          <FaInstagram className="h-8 w-8 cursor-pointer hover:text-pink-500 transition-colors" />
          <FaTwitter className="h-8 w-8 cursor-pointer hover:text-blue-400 transition-colors" />
        </div>
        <p>© {new Date().getFullYear()} Smart Shopping App. All rights reserved.</p>
        <p className="mt-2">
          Designed and developed with ❤️ for a smarter shopping experience.
        </p>
      </footer>
    </div>
  );
};

export default MapEmbed;
