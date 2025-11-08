import React from 'react'
import ProjectImage from '../assets/dfi.gif'

export default function ProjectSection(){
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center gap-10">
        {/* Left content */}
        <div className="md:w-1/2">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            Project 
            <br />
            Management
          </h2>
          <p className="text-gray-600 mb-8 max-w-md text-lg">
            Images, videos, PDFs and audio files are supported. Create math expressions and diagrams directly from the app.
            Take photos with the mobile app and save them to a note.
          </p>
          <div className="flex gap-4">
            <button className="bg-[#4F9CF9] text-white px-8 py-4 rounded-md hover:bg-[#3B82F6] transition-colors text-lg">
              Get Started →
            </button>
          </div>
        </div>

        {/* Right image - Increased size */}
        <div className="md:w-1/2 flex justify-end md:translate-x-8 lg:translate-x-12">
          <img 
            src={ProjectImage} 
            alt="Team collaboration illustration" 
            className="w-full max-w-[750px] lg:max-w-[800px] xl:max-w-[850px] object-contain transform scale-110"
          />
        </div>
      </div>
    </section>
  )
}