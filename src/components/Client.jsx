import React from 'react';

const Client = () => {
  const testimonials = [
    {
      id: 1,
      name: "Daniel Shaw",
      role: "Product Manager, Slack",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      text: "Whitepace is designed as a collaborative tool for businesses that is a full project management solution."
    },
    {
      id: 2,
      name: "Robert Fox",
      role: "Senior Developer, Google",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      text: "Whitepace is designed as a collaborative tool for businesses that is a full project management solution."
    },
    {
      id: 3,
      name: "Michael Smith",
      role: "Tech Lead, Microsoft",
      image: "https://randomuser.me/api/portraits/men/67.jpg",
      text: "Whitepace is designed as a collaborative tool for businesses that is a full project management solution."
    }
  ];

  return (
    <section className="w-full py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-16 text-center">
          What Our Clients <span className="relative">
            Says
            <span className="absolute inset-x-0 bottom-0 h-3 bg-yellow-300 -z-10"></span>
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-blue-500 p-6 rounded-lg text-white"
            >
              <div className="flex items-start mb-4">
                <div className="flex-shrink-0 mr-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full border-2 border-white"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{testimonial.name}</h3>
                  <p className="text-blue-100">{testimonial.role}</p>
                </div>
              </div>
              
              <blockquote>
                <span className="text-5xl font-serif leading-none">"</span>
                <p className="text-blue-50">
                  {testimonial.text}
                </p>
              </blockquote>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Client;