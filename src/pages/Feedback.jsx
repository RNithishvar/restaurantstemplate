import React, { useState } from 'react';

export default function Feedback() {
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="flex-grow flex flex-col items-center justify-center px-margin-mobile md:px-margin-desktop py-section-gap w-full max-w-[800px] mx-auto pt-[88px]">
      <div className="text-center mb-12">
        <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-4">How Was Your Experience?</h2>
        <p className="font-body-md md:font-body-lg text-body-md md:text-body-lg text-on-surface-variant">We'd love to hear about your time at Cuisine Wave.</p>
      </div>

      {!submitted ? (
        <form className="w-full bg-surface-container-low p-8 rounded-lg shadow-[0_4px_30px_rgba(0,0,0,0.1)] border border-white/5" onSubmit={handleSubmit}>
          {/* Rating */}
          <div className="mb-10 flex flex-col items-center">
            <p className="font-headline-sm text-headline-sm text-on-surface mb-6">Overall Rating</p>
            <div className="flex gap-4 text-surface-variant text-5xl">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className="material-symbols-outlined cursor-pointer transition-all duration-300"
                  style={{ fontVariationSettings: star <= rating ? "'FILL' 1" : "'FILL' 0", color: star <= rating ? '#d4af37' : undefined }}
                  onClick={() => setRating(star)}
                >
                  star
                </span>
              ))}
            </div>
          </div>

          {/* Multi-select Chips */}
          <div className="mb-10">
            <p className="font-headline-sm text-headline-sm text-on-surface mb-4">What stood out?</p>
            <div className="flex flex-wrap gap-3">
              {['Food', 'Service', 'Ambience', 'Hospitality', 'Value'].map((chip) => (
                <label key={chip} className="cursor-pointer">
                  <input type="checkbox" className="hidden peer" />
                  <span className="inline-flex items-center justify-center px-6 py-2 rounded-full border border-surface-variant bg-surface-container text-on-surface-variant font-body-md text-body-md transition-all hover:bg-surface-container-high peer-checked:bg-primary-container peer-checked:text-[#131313] peer-checked:border-primary-container">
                    {chip}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Text Area */}
          <div className="mb-10">
            <label className="block font-headline-sm text-headline-sm text-on-surface mb-4" htmlFor="details">More Details (Optional)</label>
            <textarea className="w-full bg-surface-container border-0 rounded-lg p-4 font-body-md text-body-md text-on-surface focus:ring-1 focus:ring-primary-container focus:border-primary-container resize-none" id="details" placeholder="Tell us more about your experience..." rows="4"></textarea>
          </div>

          {/* CTA */}
          <div className="flex justify-end">
            <button className="bg-primary-container text-[#131313] font-body-md font-semibold text-body-md px-8 py-3 rounded-full hover:bg-primary transition-colors w-full md:w-auto" type="submit">
              Share Feedback
            </button>
          </div>
        </form>
      ) : (
        <div className="flex flex-col items-center justify-center text-center p-12 bg-surface-container-low rounded-lg shadow-lg border border-white/5 w-full mt-8">
          <span className="material-symbols-outlined text-primary-container text-6xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Thank You</h3>
          <p className="font-body-md text-body-md text-on-surface-variant">Your feedback helps us perfect the culinary journey.</p>
        </div>
      )}
    </main>
  );
}
