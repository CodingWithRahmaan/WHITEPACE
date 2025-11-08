import React from 'react';

const Data = () => {
  return (
    <section className="w-full py-20 bg-white">
      {/* zyada spacing left-right ke liye px-6 sm:px-10 lg:px-20 */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 flex flex-col lg:flex-row items-center justify-between gap-10">
        
        {/* Left Side */}
        <div className="lg:w-1/2 mb-10 lg:mb-0">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-snug">
            100% <span className="text-yellow-400">your data</span>
          </h2>
          <p className="text-gray-600 mb-8 max-w-md sm:max-w-lg">
            The app is open source and your notes are saved to an open format, so you'll always have access to them. Uses End-To-End Encryption (E2EE) to secure your notes and ensure no-one but you can access them.
          </p>
          <button className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors">
            Read more →
          </button>
        </div>

        {/* Right Side */}
        <div className="lg:w-1/2 relative">
          <div className="relative w-full max-w-md mx-auto">
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -z-10 opacity-60" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-yellow-50 rounded-full -z-10 opacity-60" />

            {/* Icon grid */}
            <div className="grid grid-cols-2 gap-6 sm:gap-8">
              <div className="bg-white p-4 sm:p-5 rounded-lg shadow-lg">
                <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              <div className="bg-white p-4 sm:p-5 rounded-lg shadow-lg">
                <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m0 0v2m0-2h2m-2 0H8m4-6V4m0 0h2m-2 0H8m12 0v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2h8a2 2 0 012 2z" />
                </svg>
              </div>

              <div className="bg-white p-4 sm:p-5 rounded-lg shadow-lg">
                <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>

              <div className="bg-white p-4 sm:p-5 rounded-lg shadow-lg">
                <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Data;
