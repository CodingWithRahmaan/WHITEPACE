import React from "react";
import CustomizeImage from '../assets/cdf.gif';

export default function CustomizeSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center px-6 md:px-12 gap-10">
        {/* Left Image */}
        <div className="md:w-1/2">
          <img
            src={CustomizeImage}
            alt="Team collaboration illustration"
            className="rounded-lg shadow-lg mx-auto w-full max-w-[600px]"
          />
        </div>

        {/* Right Text */}
        <div className="md:w-1/2 text-left">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Customise it to <span className="text-yellow-400 underline">your needs</span>
          </h2>
          <p className="text-gray-600 mb-8">
            Customise the app with plugins, custom themes and multiple text editors
            (Rich Text or Markdown). Or create your own scripts and plugins using the Extension API.
          </p>
          <button className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600">
            Let’s Go →
          </button>
        </div>
      </div>
    </section>
  );
}