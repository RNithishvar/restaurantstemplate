import React from 'react';

export default function Reserve() {
  return (
    <main className="pt-32 px-margin-mobile flex flex-col gap-12 max-w-lg mx-auto">
      {/* Hero Section */}
      <section className="flex flex-col gap-4 text-center">
        <h2 className="font-display-lg-mobile text-display-lg-mobile text-on-background">Reserve Your Table</h2>
        <p className="font-body-md text-body-md text-on-surface-variant">Plan your next unforgettable dining experience.</p>
      </section>

      {/* Reservation Form */}
      <section className="bg-surface-container-high rounded-xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.4)] border border-white/5">
        <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
          {/* Personal Info */}
          <div className="flex flex-col gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Full Name</span>
              <input className="bg-surface-bright/50 border-b border-surface-bright focus:border-primary-container text-on-surface p-3 font-body-md focus:outline-none transition-colors rounded-t-md" placeholder="John Doe" type="text" />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Phone Number</span>
              <input className="bg-surface-bright/50 border-b border-surface-bright focus:border-primary-container text-on-surface p-3 font-body-md focus:outline-none transition-colors rounded-t-md" placeholder="+1 (555) 000-0000" type="tel" />
            </label>
          </div>

          {/* Date, Time, Guests */}
          <div className="grid grid-cols-2 gap-4">
            <label className="flex flex-col gap-1 col-span-2 sm:col-span-1">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Date</span>
              <div className="relative">
                <input className="w-full bg-surface-bright/50 border-b border-surface-bright focus:border-primary-container text-on-surface p-3 font-body-md focus:outline-none transition-colors rounded-t-md appearance-none" type="date" />
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">calendar_today</span>
              </div>
            </label>
            <label className="flex flex-col gap-1 col-span-2 sm:col-span-1">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Time</span>
              <div className="relative">
                <input className="w-full bg-surface-bright/50 border-b border-surface-bright focus:border-primary-container text-on-surface p-3 font-body-md focus:outline-none transition-colors rounded-t-md appearance-none" type="time" />
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">schedule</span>
              </div>
            </label>
            <label className="flex flex-col gap-1 col-span-2">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Guests</span>
              <div className="relative">
                <select className="w-full bg-surface-bright/50 border-b border-surface-bright focus:border-primary-container text-on-surface p-3 font-body-md focus:outline-none transition-colors rounded-t-md appearance-none" defaultValue="2">
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5 Guests</option>
                  <option value="6">6+ Guests</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">expand_more</span>
              </div>
            </label>
          </div>

          {/* Special Requests */}
          <label className="flex flex-col gap-1">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Special Requests</span>
            <textarea className="bg-surface-bright/50 border-b border-surface-bright focus:border-primary-container text-on-surface p-3 font-body-md focus:outline-none transition-colors rounded-t-md resize-none" placeholder="Dietary restrictions, celebrations, etc." rows="3"></textarea>
          </label>

          {/* CTA */}
          <button className="w-full bg-primary-container text-on-primary-container font-label-caps text-label-caps py-4 rounded-full uppercase tracking-widest hover:opacity-90 transition-opacity mt-4 flex items-center justify-center gap-2" type="submit">
            Request Reservation
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </form>
      </section>

      {/* Info Section */}
      <section className="flex flex-col gap-6 text-center pb-8 border-b border-white/5">
        <p className="font-body-md text-body-md text-on-surface-variant italic">We'll confirm your reservation shortly.</p>
        <div className="flex flex-col gap-2">
          <h3 className="font-headline-sm text-headline-sm text-on-background">Opening Hours</h3>
          <ul className="font-body-md text-body-md text-on-surface-variant space-y-1">
            <li>Mon - Thu: 5:00 PM - 10:00 PM</li>
            <li>Fri - Sat: 5:00 PM - 11:00 PM</li>
            <li>Sunday: Closed</li>
          </ul>
        </div>
      </section>

      {/* Atmosphere Image */}
      <div className="w-full h-48 rounded-xl overflow-hidden relative mb-8">
        <div
          className="absolute inset-0 bg-cover bg-center w-full h-full opacity-60"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAZf0leefXQXo-Dni3MSuWtrDAGWJtvHcaGveuhktJn59lCzG0PLKfQucWX5bcP0AlLF_zn9A6hm6-On2VEkBPqh3lfxuHdKWEJ7Bagao4erXFgPFV1RDB9b7Ct4wMz88OHBuPC5ilRWE85HxFtkx2zrvcYaPW3S76_5zZT2ZQgxsO4JGgOgi7LXQwY0AYzj_-SBlW_bPPMmUHk9WVJc6a5iKXnH8oXlLT4vbOx2BSLClfH2clS06w')" }}
        ></div>
      </div>
    </main>
  );
}
