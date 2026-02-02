import { useState } from 'react';
import Icon from './Icon';

const SearchBox = ({ onSearch }) => {
  const [location, setLocation] = useState('');
  const [area, setArea] = useState('');
  const [stayType, setStayType] = useState('');

  const locations = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Ahmedabad'];
  const stayTypes = ['PG', 'Hostel', 'Co-Living', 'Flat Share'];

  const handleSearch = () => {
    onSearch({ location, area, stayType });
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-2 md:p-3 w-full max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row gap-2 md:gap-0">
        <div className="flex-1 px-4 py-3 border-b md:border-b-0 md:border-r border-gray-200">
          <label className="block text-xs text-gray-500 mb-1">Location</label>
          <div className="flex items-center gap-2">
            <Icon name="MapPin" className="w-5 h-5 text-[#FF6A13]" />
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-transparent text-gray-900 font-medium focus:outline-none appearance-none cursor-pointer"
            >
              <option value="">Select City</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex-1 px-4 py-3 border-b md:border-b-0 md:border-r border-gray-200">
          <label className="block text-xs text-gray-500 mb-1">Area / Locality</label>
          <div className="flex items-center gap-2">
            <Icon name="Navigation" className="w-5 h-5 text-[#FF6A13]" />
            <input
              type="text"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="Enter area name"
              className="w-full bg-transparent text-gray-900 font-medium placeholder:text-gray-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex-1 px-4 py-3">
          <label className="block text-xs text-gray-500 mb-1">Stay Type</label>
          <div className="flex items-center gap-2">
            <Icon name="Building2" className="w-5 h-5 text-[#FF6A13]" />
            <select
              value={stayType}
              onChange={(e) => setStayType(e.target.value)}
              className="w-full bg-transparent text-gray-900 font-medium focus:outline-none appearance-none cursor-pointer"
            >
              <option value="">Any Type</option>
              {stayTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={handleSearch}
          className="md:ml-2 px-8 py-4 bg-[#FF6A13] text-white font-semibold rounded-2xl hover:bg-[#E55A03] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <Icon name="Search" className="w-5 h-5" />
          <span>Search</span>
        </button>
      </div>
    </div>
  );
};

export default SearchBox;