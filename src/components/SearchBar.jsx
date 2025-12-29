import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input);
      setInput(''); 
    }
  };

  return (
    <div className="text-center mb-10">
      <h2 className="text-3xl md:text-5xl font-semibold mb-16 tracking-tight">How's the sky looking today?</h2>
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row justify-center gap-4 max-w-2xl mx-auto">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search for a city (e.g. Jakarta, London)..." 
          className="bg-gray-900 border border-gray-700 rounded-xl px-6 py-3 w-full md:w-96 focus:outline-none focus:border-indigo-500 text-white transition-all"
        />
        <button 
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 px-8 py-3 rounded-xl font-semibold transition active:scale-95 shadow-lg shadow-indigo-500/20"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;

// import React from 'react';

// const SearchBar = () => {
//   return (
//     <div className="text-center mb-10">
//       <h2 className="text-4xl md:text-6xl font-bold mb-8">How's the sky looking today?</h2>
//       <div className="flex flex-col md:flex-row justify-center gap-4 max-w-2xl mx-auto">
//         <input 
//           type="text" 
//           placeholder="Search for a place..." 
//           className="bg-gray-900 border border-gray-700 rounded-xl px-6 py-3 w-full md:w-96 focus:outline-none focus:border-blue-500 text-white"
//         />
//         <button className="bg-indigo-600 hover:bg-indigo-700 px-8 py-3 rounded-xl font-semibold transition">
//           Search
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SearchBar;