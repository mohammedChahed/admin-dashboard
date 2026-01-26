import React from 'react';

import { FaSearch } from "react-icons/fa";

export default function SearchFilterBar(props) {
  return (
    <div className="flex bg-[#122335]  items-center gap-3  p-4 rounded-xl border border-[#343f52] mb-7">
      
      <div className="flex items-center flex-1 bg-gray-800 rounded-lg px-3 py-2">
        <FaSearch className="w-4 h-4 text-gray-400 mr-2" />
        <input
          type="text"
          onChange={props.onchange}
          placeholder={props.placeholder}
          className="bg-transparent text-gray-300 text-sm flex-1 outline-none placeholder-gray-500"
        />
      </div>

      
      <div className="flex items-center gap-2">
        <button onClick={props.allClick} className="px-4 py-2 bg-[#3173b4] text-white text-sm 
                                                    font-medium rounded-lg hover:bg-blue-700 
                                                    transition-colors cursor-pointer">
          All clients
        </button>
        
        <button onClick={props.activeClick} className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-gray-300 text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          Active
        </button>
        
        <button onClick={props.blockClick} className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-gray-300 text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors">
          <span className="w-2 h-2 bg-red-500 rounded-full"></span>
          Blocked
        </button>
      </div>
    </div>
  );
}