import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="relative bg-slate-900 overflow-hidden border-b border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-slate-900 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
                <span className="block xl:inline">Play Next-Gen Games</span>{' '}
                <span className="block text-blue-500 xl:inline">Without Buying</span>
              </h1>
              <p className="mt-3 text-base text-slate-400 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                Instantly rent top-tier digital titles. Access the latest blockbusters for a fraction of the cost. No discs, no waiting, just gaming.
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <a href="#games" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg transition-all hover:scale-105">
                    Browse Library
                  </a>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <div className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-100 bg-slate-800 hover:bg-slate-700 md:py-4 md:text-lg transition-all cursor-pointer">
                    How it Works
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <img
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full opacity-60 hover:opacity-80 transition-opacity duration-700"
          src="https://picsum.photos/1200/800?random=100"
          alt="Gaming Setup"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-slate-900"></div>
      </div>
    </div>
  );
};
