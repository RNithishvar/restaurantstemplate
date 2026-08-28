import React from 'react';
import Footer from '../components/Footer';

export default function OurStory() {
  return (
    <>
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop overflow-hidden pt-24">
        {/* Hero Section */}
        <section className="py-16 md:py-32 flex flex-col items-center text-center">
          <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-background mb-8 max-w-4xl">
            Every Restaurant Has a Story.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Ours begins with a relentless pursuit of flavor, an obsession with the perfect ingredient, and a desire to create a sanctuary where food is elevated to an art form. Welcome to the world of Cuisine Wave.
          </p>
        </section>

        {/* Story Block 1: The Founder */}
        <section className="mb-section-gap flex flex-col md:flex-row items-center gap-gutter group">
          <div className="w-full md:w-1/2 overflow-hidden rounded-lg bg-surface-container-high relative">
            <div className="absolute inset-0 rounded-lg border border-white/10 pointer-events-none z-10"></div>
            <img alt="The Founder" className="w-full aspect-[4/5] object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_HG63-aLqpsoAF4gyZmRCaVz3Hq8pvuy2nwFLtMw0N-MwducJUHGre9oo3ZDF42vc4ymgXXTflD56VVt1tutCFuwbvM7rU6xR_kna4iEW5wiSJcxEHEtKRYIKj6b9WYNnwUW7SGL6SX934a8ulwk5P-6Rymvc7bHmOKkx-PwHqKb8e7jniMcyfA2IuS-3uruPC-v5tQpnoz_zlJKaNHhZ9zFzSBb2rZNCIbf1inUORDmZPdnDdkU" />
          </div>
          <div className="w-full md:w-1/2 pt-8 md:pt-0 md:pl-12 flex flex-col justify-center">
            <h2 className="font-headline-md text-headline-md text-primary mb-6">The Genesis</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">
              It started with a single, unforgettable meal. A symphony of textures and tastes that sparked a lifelong dedication to the culinary arts. Our founder, driven by a passion for the extraordinary, set out to build an establishment that didn't just serve food, but curated experiences.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Every dish on our menu is a testament to that original vision—a careful balance of tradition and innovation, designed to challenge expectations and delight the senses.
            </p>
          </div>
        </section>

        {/* Quote Section */}
        <section className="py-section-gap flex justify-center items-center relative">
          <div className="absolute inset-0 bg-surface-container/30 skew-y-3 -z-10"></div>
          <blockquote className="text-center max-w-3xl">
            <span className="material-symbols-outlined text-primary text-6xl mb-4 opacity-50 block" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
            <p className="font-display-lg-mobile text-headline-sm md:font-display-lg md:text-display-lg text-on-background italic leading-tight">
              "Great food is not simply prepared.<br /><span className="text-primary">It is remembered.</span>"
            </p>
          </blockquote>
        </section>

        {/* Story Block 2: Philosophy */}
        <section className="mb-section-gap flex flex-col md:flex-row-reverse items-center gap-gutter group">
          <div className="w-full md:w-1/2 overflow-hidden rounded-lg bg-surface-container-high relative">
            <div className="absolute inset-0 rounded-lg border border-white/10 pointer-events-none z-10"></div>
            <img alt="Culinary Philosophy" className="w-full aspect-[4/5] md:aspect-square object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQM6EMrTbpK4m-cwm5_j4b80TNroZFhbq_ciYoDig9cI9RHEoE_kh2xJSXYmpwbcdxNfVKKziCR6ya03HiDbKOqW1R87hbL1kPcgDPpnDAJAYGRthDQZtBkZ_sFlNErgfGPPFXQPPwZfvWbNb-OASfVk7PTHHl9EXGNGIZ17rLfmNIytiHXwaOvKOmlKmE8HafiqVdEMOlqEnLBbRzPfVPAfQNDa0PKjTYtiWL8kCWLJoro0e7QV8" />
          </div>
          <div className="w-full md:w-1/2 pt-8 md:pt-0 md:pr-12 flex flex-col justify-center">
            <h2 className="font-headline-md text-headline-md text-primary mb-6">Our Philosophy</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">
              We believe in the power of the "darkspace"—the intentional restraint that allows the true brilliance of our ingredients to shine. Our approach is characterized by atmospheric depth and a tactile connection to the earth's offerings.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              We reject the chaotic noise of modern dining, opting instead for a slow-paced, luxury experience where every moment is savored, and every flavor tells a complex narrative of origin and craft.
            </p>
          </div>
        </section>

        {/* Story Block 3: Interior/Atmosphere */}
        <section className="mb-section-gap flex flex-col md:flex-row items-center gap-gutter group">
          <div className="w-full md:w-1/2 overflow-hidden rounded-lg bg-surface-container-high relative">
            <div className="absolute inset-0 rounded-lg border border-white/10 pointer-events-none z-10"></div>
            <img alt="The Atmosphere" className="w-full aspect-[4/5] object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCYMJww_Kc6WhlnWv3s5VrlgUVsA2NmB_pw2QkyOntY58S1W_YXx8iDMchlc7zzPWuZdFPKOb37A02FNOJ94R6RkflRNjJ_IwKS7DeZ24oZWfWD54czlnZdSFUpa_k4hjDg5mZ2zecWz8hYhd2lEW9bsADNMAky1RLpd55afN9BPoOmmABMIZRhOvR1spZ3BrLtvL1n4oppc4JrFxIAFWjm2QTcprKSwjpYnvcmH5_fC_zq2HtCtY" />
          </div>
          <div className="w-full md:w-1/2 pt-8 md:pt-0 md:pl-12 flex flex-col justify-center">
            <h2 className="font-headline-md text-headline-md text-primary mb-6">The Atmosphere</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">
              The environment we've created is as crucial as the cuisine itself. Designed with a 'Lights Out' approach, our dining room strips away distractions, focusing your attention entirely on the table before you.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              It is a space of sophisticated calm, where shadows and subtle illumination play together to frame an evening of unparalleled indulgence and quiet prestige.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
