import React, { useState } from 'react';

const About = () => {
  const [isAccordionOpen, setAccordionOpen] = useState(null);

  const toggleAccordion = (index) => {
    setAccordionOpen(index === isAccordionOpen ? null : index);
  };

  return (
    <section id="about" className="py-16 bg-gray-100 w-screen">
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
  );
};

export default About;
