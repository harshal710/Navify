import React, { useState } from 'react';

const Tabs = () => {
  const [activeTab, setActiveTab] = useState('flights');

  return (
    <div>
      {/* Tabs */}
      <div className="flex space-x-4 p-4 items-center">
        {/* Flights Tab with Conic Section */}
        <div
          className={`${
            activeTab === 'flights'
              ? 'bg-lime-600 text-white relative'
              : 'bg-blue-900 text-white'
          } px-4 py-2 rounded-t-lg shadow-lg cursor-pointer`}
          onClick={() => setActiveTab('flights')}
        >
          <div className="flex items-center space-x-2">
            <span>✈️</span>
            <span>FLIGHTS</span>
          </div>
          {activeTab === 'flights' && (
            <div className="absolute left-0 right-0 -bottom-4 mx-auto w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-lime-600"></div>
          )}
        </div>

        {/* Hotels Tab */}
        <div
          className={`${
            activeTab === 'hotels' ? 'bg-lime-600 text-white' : 'bg-blue-900 text-white'
          } px-4 py-2 rounded-t-lg shadow-lg cursor-pointer`}
          onClick={() => setActiveTab('hotels')}
        >
          <div className="flex items-center space-x-2">
            <span>🛏️</span>
            <span>HOTELS</span>
          </div>
        </div>

        {/* Insurance Tab */}
        <div
          className={`${
            activeTab === 'insurance'
              ? 'bg-lime-600 text-white'
              : 'bg-blue-900 text-white'
          } px-4 py-2 rounded-t-lg shadow-lg cursor-pointer`}
          onClick={() => setActiveTab('insurance')}
        >
          <div className="flex items-center space-x-2">
            <span>🛡️</span>
            <span>INSURANCE</span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="bg-gray-800 text-yellow-400 p-4 text-center mt-4">
        <h2 className="font-bold text-xl">BOOK FLIGHT TICKETS</h2>
        <div className="flex justify-center space-x-8 mt-2">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="flight-type"
              className="form-radio"
              defaultChecked
            />
            <span>ONE WAY</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input type="radio" name="flight-type" className="form-radio" />
            <span>ROUND TRIP</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input type="radio" name="flight-type" className="form-radio" />
            <span>GDS MULTICITY</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default Tabs;
