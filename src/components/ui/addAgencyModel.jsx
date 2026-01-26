import { useState } from "react";

export default function AddAgencyForm(props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      <form
        action={props.action}
        className="relative w-full max-w-2xl rounded-xl bg-[#0b0f14] p-6 shadow-2xl"
      >
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-300">Agency Name</label>
            <input
              name="name"
              type="text"
              placeholder="e.g. Downtown Car Rentals"
              className="mt-1 w-full rounded-lg bg-[#131a22] px-3 py-2 text-sm text-white placeholder-gray-500 ring-1 ring-white/10 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">Agency Code</label>
            <input
              name="code"
              type="text"
              value="AG-0007"
              disabled
              className="mt-1 w-full rounded-lg bg-[#131a22] px-3 py-2 text-sm text-gray-400 ring-1 ring-white/10 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">City</label>
            <select name="city" className="mt-1 w-full rounded-lg bg-[#131a22] px-3 py-2 text-sm text-white ring-1 ring-white/10 focus:ring-blue-500 outline-none">
              <option>Select city</option>
              <option value="casablanca">Casablanca</option>
              <option value="rabat">Rabat</option>
              <option value="marrakech">Marrakech</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-300">Email Address</label>
            <input
            name="email"
              type="email"
              placeholder="agency@example.com"
              className="mt-1 w-full rounded-lg bg-[#131a22] px-3 py-2 text-sm text-white placeholder-gray-500 ring-1 ring-white/10 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">Phone Number</label>
            <input
              name="nubmer"
              type="text"
              placeholder="+1 (555) 000-0000"
              className="mt-1 w-full rounded-lg bg-[#131a22] px-3 py-2 text-sm text-white placeholder-gray-500 ring-1 ring-white/10 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">Number of Cars</label>
            <input
              name="cars"
              type="number"
              placeholder="0"
              className="mt-1 w-full rounded-lg bg-[#131a22] px-3 py-2 text-sm text-white placeholder-gray-500 ring-1 ring-white/10 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-lg bg-[#131a22] px-4 py-3 ring-1 ring-white/10">
          <div>
            <p className="text-sm text-white">Agency Status</p>
            <p className="text-xs text-gray-400">
              Set whether this agency is currently active in the system.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">Disabled</span>
            <div className="relative h-5 w-10 rounded-full bg-blue-600 cursor-pointer"
                  onClick={props.onClickIsActive}
                  style={{
                    backgroundColor: props.isActive ? "#2563EB" : "#9CA3AF",
                  }}>
              <div 
                  className="absolute top-0.5 h-4 w-4 rounded-full bg-white" 
                  style={{
                    right: props.isActive ? "0.25rem" : "calc(100% - 1rem - 0.25rem)",
                  }}/>
            </div>
            <span  className={`text-sm ${props.isActive ? "text-white" : "text-gray-400"}`}>Active</span>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={props.cancel}
            type="button"
            className=" rounded-lg px-4 py-2 text-sm cursor-pointer 
                        text-gray-300 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm cursor-pointer
                       font-medium text-white hover:bg-blue-700"
          >
            Save Agency
          </button>
        </div>
      </form>
    </div>
  );
}
