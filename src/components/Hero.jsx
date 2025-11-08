import React from 'react'
import HeroImage from '../assets/cdf.gif'

export default function Hero() {
  return (
    <section className="bg-[#043873] text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28 lg:py-32 flex flex-col md:flex-row items-center md:items-start gap-12 md:gap-16">
        {/* Text block */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
            Get More Done with
            <br />
            whitepace
          </h1>

          <p className="mt-8 text-gray-200 max-w-lg mx-auto md:mx-0 text-base md:text-lg">
            Project management software that enables your teams to collaborate, plan, analyze and manage everyday tasks.
          </p>

          <div className="mt-10 flex justify-center md:justify-start">
            <button
              className="bg-[#4F9CF9] text-white px-8 py-4 rounded-md hover:bg-[#3B82F6] transition-colors"
              aria-label="Try Whitepace free"
            >
              Try Whitepace free →
            </button>
          </div>
        </div>

        {/* Image block */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <img
            src={HeroImage}
            alt="Illustration"
            loading="lazy"
            className="w-full max-w-[440px] sm:max-w-[520px] object-contain"
          />
        </div>
      </div>
    </section>
  )
}