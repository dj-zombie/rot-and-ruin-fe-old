'use client';

import { Image } from '~/components/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Import all images
import bloodSplatter1 from './blood-splatter-1.svg';
import bloodSplatter2 from './blood-splatter-2.svg';
import product17 from './product-17.png';
import product15 from './product-15.png';
import djzombie from './djzombie.jpg';
import sydney from './sydney.jpg';
import pentagram from './pentagram.svg';

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#0a0000] to-[#130005]">
      {/* Blood splatter decorations */}
      <div className="pointer-events-none absolute right-10 top-40 h-40 w-40 opacity-20">
        <Image
          src={bloodSplatter1}
          alt=""
          width={160}
          height={160}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="pointer-events-none absolute bottom-60 left-10 h-40 w-40 opacity-20">
        <Image
          src={bloodSplatter2}
          alt=""
          width={160}
          height={160}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Floating blood drops */}
      <div className="animate-float absolute right-20 top-1/4 h-2 w-2 rounded-full bg-[#8a0303]"></div>
      <div className="animate-float-delayed absolute bottom-1/3 left-1/4 h-3 w-3 rounded-full bg-[#8a0303]"></div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="gothic-title sinister-text animate-flicker horror-shadow mb-2 text-3xl sm:text-5xl">
            Our Dark Vision
          </h1>
          <div className="relative">
            <p className="ghost-text text-gray-400">The cursed tale behind Rot and Ruin</p>

            {/* Blood drip effect */}
            <div className="absolute left-1/2 top-full -ml-0.5 w-0.5 overflow-hidden">
              <motion.div
                className="w-full bg-[#8a0303]"
                initial={{ height: 0 }}
                animate={{ height: '3rem' }}
                transition={{ duration: 4, ease: [0.43, 0.13, 0.23, 0.96] }}
              />
            </div>
          </div>
        </motion.div>

        <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="blood-border animate-pulse-glow relative mb-6 aspect-square overflow-hidden">
              <Image
                src={product17}
                alt="Rot and Ruin Origins"
                fill
                className="object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>

            <div className="blood-border animate-pulse-glow relative aspect-square overflow-hidden">
              <Image
                src={product15}
                alt="Rot and Ruin Studio"
                fill
                className="object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col justify-center"
          >
            <h2 className="gothic-title sinister-text animate-flicker mb-4 text-2xl">
              Origins <span className="text-sm text-gray-500">(Est. 1866)</span>
            </h2>
            <p className="mb-6 text-gray-300">
              Born from the shadows in 2019, Rot and Ruin emerged as a response to the sanitized,
              mass-produced fashion landscape. Our founder, drawn to the macabre and gothic
              aesthetic, sought to create apparel that embraces darkness rather than shying away
              from it.
            </p>

            <h2 className="gothic-title sinister-text animate-flicker mb-4 text-2xl">
              Our Dark Covenant
            </h2>
            <p className="ghost-text mb-6 text-gray-300">
              We worship the beauty of eternal darkness. Each cursed piece in our collection is a
              celebration of the mysterious, the occult, and the sinister undercurrents that have
              always haunted humanity's nightmares. Our garments aren't merely clothing—they're
              pacts sealed in blood for those who dare to walk between the realms.
            </p>

            <h2 className="gothic-title sinister-text animate-flicker mb-4 text-2xl">
              Dark Craftsmanship
            </h2>
            <p className="ghost-text mb-6 text-gray-300">
              Every design begins with a nightmare, a whispered legend, or a forbidden ritual. Our
              coven of artisans conjures these dark visions into reality through blood sacrifices,
              ancient techniques, and sustainable practices from beyond the veil. We collaborate
              with craftspeople who have signed our unholy pact, ensuring the authenticity and power
              of each creation.
            </p>

            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
              <Link
                href="/shop-all"
                className="glowing-btn animate-pulse-glow self-start border border-[#8a0303] bg-[#8a0303] px-6 py-3 uppercase tracking-wider text-white"
              >
                Enter The Void
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <div className="mb-16">
          <h2 className="gothic-title sinister-text animate-flicker mb-6 text-2xl">
            The Harbingers of Darkness
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            {[
              {
                name: 'DJ Zombie',
                role: 'Founder & Creative Director',
                image: djzombie,
              },
              {
                name: 'Batty von Bat',
                role: 'Lead Designer',
                image: sydney,
              },
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="blood-border animate-pulse-glow group relative overflow-hidden bg-black/40 p-4"
                whileHover={{ scale: 1.03 }}
              >
                {/* Blood drip on hover */}
                <div className="absolute left-1/2 top-0 -ml-0.5 h-0 w-0.5 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="animate-blood-drip w-full bg-[#8a0303]"></div>
                </div>

                <div className="relative mb-4 aspect-square overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:grayscale-[30%]"
                  />

                  {/* Dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>

                  {/* Pentagram overlay on hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-700 group-hover:opacity-30">
                    <Image
                      src={pentagram}
                      alt=""
                      width={80}
                      height={80}
                      className="animate-rotate-slow"
                    />
                  </div>
                </div>
                <h3 className="horror-shadow mb-1 text-lg font-semibold transition-colors duration-500 group-hover:text-[#8a0303]">
                  {member.name}
                </h3>
                <p className="ghost-text text-sm text-gray-400">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
