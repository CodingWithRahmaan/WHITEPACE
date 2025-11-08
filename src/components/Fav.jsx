import React from 'react';

const Fav = () => {
  return (
    <section className="w-full py-20 bg-blue-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">
            Work with Your Favorite Apps Using whitepace
          </h2>
          <p className="text-gray-300 mb-12">
            Whitepace works with how you already store your files and gives you an easy way to access your notes whenever and wherever you need.
          </p>
          <button className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors">
            Read more →
          </button>
        </div>

        {/* Floating App Icons */}
        <div className="relative max-w-3xl mx-auto mt-16">
          {/* Center circle with dashed border */}
          <div className="absolute inset-0 border-4 border-dashed border-blue-700 rounded-full opacity-30" />
          
          {/* App Icons */}
          <div className="relative">
            {/* Gmail */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="bg-white p-3 rounded-full shadow-lg">
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg" 
                     alt="Gmail" 
                     className="w-8 h-8" />
              </div>
            </div>
            
            {/* Slack */}
            <div className="absolute top-1/4 right-0">
              <div className="bg-white p-3 rounded-full shadow-lg">
                <img src="https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg" 
                     alt="Slack" 
                     className="w-8 h-8" />
              </div>
            </div>

            {/* Microsoft */}
            <div className="absolute bottom-0 right-1/4">
              <div className="bg-white p-3 rounded-full shadow-lg">
                <img src="https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg" 
                     alt="Microsoft" 
                     className="w-8 h-8" />
              </div>
            </div>

            {/* Zoom */}
            <div className="absolute bottom-1/4 left-0">
              <div className="bg-white p-3 rounded-full shadow-lg">
                <img src="https://upload.wikimedia.org/wikipedia/commons/9/9f/Zoom_logo.svg" 
                     alt="Zoom" 
                     className="w-8 h-8" />
              </div>
            </div>

            {/* Google Drive */}
            <div className="absolute top-1/3 left-1/4">
              <div className="bg-white p-3 rounded-full shadow-lg">
                <img src="https://upload.wikimedia.org/wikipedia/commons/1/12/Google_Drive_icon_%282020%29.svg" 
                     alt="Google Drive" 
                     className="w-8 h-8" />
              </div>
            </div>

            {/* Calendar */}
            <div className="absolute bottom-0 left-2/3">
              <div className="bg-white p-3 rounded-full shadow-lg">
                <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Add a placeholder div to maintain height */}
          <div className="h-96" /> {/* Adjust height as needed */}
        </div>
      </div>
    </section>
  );
};

export default Fav;
