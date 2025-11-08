import React from 'react';

const Sponsors = () => {
  return (
    <section className="w-full py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-16">Our sponsors</h2>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
          {/* Apple Logo */}
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" 
            alt="Apple"
            className="h-12 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
          />
          
          {/* Microsoft Logo */}
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg" 
            alt="Microsoft"
            className="h-12 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
          />
          
          {/* Slack Logo */}
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/b/b9/Slack_Technologies_Logo.svg" 
            alt="Slack"
            className="h-12 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
          />
          
          {/* Google Logo */}
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" 
            alt="Google"
            className="h-12 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
          />
        </div>
      </div>
    </section>
  );
};

export default Sponsors;