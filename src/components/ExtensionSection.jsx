import React from "react";
import ExtensionImage from '../assets/abc.png';

export default function ExtensionSection() {
  return (
    <section className="bg-[#0b3b72] text-white py-24">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center px-6 md:px-12 gap-10">
        {/* Left Text */}
        <div className="md:w-1/2">
          <h2 className="text-4xl font-bold mb-6">
            Use as <span className="text-blue-300">Extension</span>
          </h2>
          <p className="text-gray-200 mb-8">
            Use the web clipper extension, available on Chrome and Firefox, to save web pages
            or take screenshots as notes.
          </p>
          <button className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600">
            Let’s Go →
          </button>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2">
          <img
            src={ExtensionImage}
            alt="Team collaboration illustration"
            className="rounded-lg shadow-lg mx-auto w-full max-w-[600px]"
          />
        </div>
      </div>
    </section>
  );
}
