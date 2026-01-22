import React from 'react';
import { FiMail, FiPhone } from 'react-icons/fi';

const ContactUs = () => {
  return (
    <section id="contact" className="py-16 bg-gray-100 w-screen" >
      <h2 className="text-4xl font-bold text-center mb-10">Contact Us</h2>
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-md rounded-lg p-6">
          <ul className="space-y-4">
            {[
              { name: 'Atharva Mukane', email: 'athrv@gmail.com', phone: '123-456-7890' },
              { name: 'Harshal Patil', email: 'harshal@gmail.com', phone: '987-654-3210' },
              { name: 'yugal wani', email: 'yugal@gmail.com', phone: '555-555-5555' },
              { name: 'Payal Gaikwad', email: 'payal@gmail.com', phone: '666-666-6666' },
              { name: 'vaishnavi Hagwane', email: 'vaishnavi@gmail.com', phone: '777-777-7777' },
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
  );
};

export default ContactUs;
