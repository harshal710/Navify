import React, { useState } from 'react';
import { AiOutlineLoading3Quarters, AiOutlineShop } from 'react-icons/ai';
import { FaMapMarkerAlt } from 'react-icons/fa';
import Footer from './Footer';
import Logo from '../assets/Logo.jpeg';
const Home = () => {
  const [loading, setLoading] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('');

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

  return (
    <div>
      {/* Hero Section */}
      <section
        id="home"
        className="bg-gradient-to-r from-blue-500 to-blue-700 text-white text-center py-24 mt-16 relative overflow-hidden w-screen h-full overflow-x-hidden"
      >
      {/* <Logo/> */}
      <div>
      {/* <img src={Logo} alt="Smart Shopping Logo" className="h-12 w-auto" /> */}
      </div>
        
        <h1 className="text-5xl font-extrabold mb-6 animate-pulse">Welcome to Navify!</h1>
        <p className="text-2xl max-w-3xl mx-auto mb-8">
          <span className="animate-textChange">Navigate</span> through your favorite stores effortlessly. Experience the future of shopping with our smart cart and indoor navigation services at DMart and Zudio!
        </p>
        <button className="mt-8 bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-bold py-3 px-8 rounded-lg shadow-md transition-transform transform hover:scale-110">
          <AiOutlineShop className="inline mr-2" /> Start Shopping Now
        </button>
      </section>

      {/* Location Selection Section */}
      <div className="flex-grow flex flex-col items-center py-12 bg-gray-100">
        <h2 className="text-4xl font-bold mb-8">Select Your Shopping Location</h2>
        <div className="flex justify-center mb-8">
          <select
            onChange={handleLocationChange}
            className="p-4 text-lg border border-gray-400 rounded-md shadow-sm w-80 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            defaultValue=""
          >
            <option value="" disabled>Select a Location</option>
            <option value="dmart-karvenagar">Dmart Karvenagar</option>
            <option value="dmart-katraj">Dmart Katraj</option>
            <option value="dmart-pcmc">Dmart PCMC</option>
            <option value="zudio-bavdhan">Zudio Bavdhan</option>
            <option value="zudio-karvenagar">Zudio Karvenagar</option>
          </select>
        </div>

        {/* Conditionally display map or "Map not added" message */}
        {selectedLocation === 'dmart-karvenagar' ? (
          <div className="relative w-full max-w-4xl shadow-lg border border-gray-200 rounded-lg overflow-hidden">
            {/* Loader */}
            {loading && (
              <div className="absolute inset-0 flex justify-center items-center bg-white bg-opacity-90">
                <div className="loader flex flex-col items-center">
                  <AiOutlineLoading3Quarters className="h-20 w-20 animate-spin text-green-600" />
                  <p className="mt-4 text-xl">Loading...</p>
                </div>
              </div>
            )}

            {/* Only show iframe after selection */}
            <iframe
              src="https://app.mappedin.com/map/670c21caf624af000b887201?floor=m_4a6fb59f66b3e027"
              width="100%"
              height="600px"
              style={{ border: 'none' }}
              allowFullScreen
              onLoad={handleIframeLoad}
            ></iframe>
          </div>
        ) : selectedLocation ? (
          <div className="text-center text-2xl font-bold mt-4 text-red-600">
            <FaMapMarkerAlt className="inline mr-2" />
            Map for {selectedLocation.replace('-', ' ').toUpperCase()} not added yet
          </div>
        ) : (
          <div className="text-center text-2xl font-bold mt-4 text-gray-700">
            <FaMapMarkerAlt className="inline mr-2" /> Please select a location to view the map
          </div>
        )}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
