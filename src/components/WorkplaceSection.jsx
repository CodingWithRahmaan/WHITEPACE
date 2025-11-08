import React from "react";
import WorkImage from '../assets/ii.jpggit ';

export default function WorkplaceSection() {
  return (
    <section className="py-24 bg-gray-50 text-center border-t border-gray-200">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          Work <span className="text-blue-500">together</span>
        </h2>

        <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
          With whitepace, share your notes with your colleagues and collaborate on them.
          You can also publish a note to the internet and share the URL with others.
        </p>

        <img
          src={WorkImage}
          alt="Team collaboration illustration"
          className="mx-auto rounded-lg shadow-md mb-10 w-full max-w-[600px]"
        />

        <button className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600">
          Try it now →
        </button>
      </div>
    </section>
  );
}