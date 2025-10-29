'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { FaBirthdayCake, FaGlassCheers, FaBuilding, FaMask } from 'react-icons/fa';

const services = [
  {
    Icon: FaBirthdayCake,
    title: 'Birthday Parties',
    description: 'Unforgettable celebrations tailored to make your special day extraordinary.',
  },
  {
    Icon: FaGlassCheers,
    title: 'Weddings',
    description: 'Dream weddings brought to life with elegance and precision.',
  },
  {
    Icon: FaBuilding,
    title: 'Corporate Events',
    description: 'Professional and impactful events that leave a lasting impression.',
  },
  {
    Icon: FaMask,
    title: 'Themed Parties',
    description: 'Creative and immersive themed experiences for any occasion.',
  },
];

const About = () => {
  return (
    <section id="about" className="relative py-20 bg-light-gray overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('/images/pattern.png')] bg-repeat" />
      </div>

      {/* Decorative elements */}
      <div className="absolute -right-20 -top-20 w-64 h-64 bg-gold/5 rounded-full mix-blend-multiply filter blur-xl opacity-70" />
      <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-navy/5 rounded-full mix-blend-multiply filter blur-xl opacity-70" />

      <div className="container relative mx-auto px-4 z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="relative">
            <h2 className="text-5xl font-bold text-navy mb-6 relative inline-block">
              <span className="relative z-10">
                About <span className="text-gold">MJ Decor</span>
              </span>
              <span className="absolute -bottom-2 left-0 w-full h-3 bg-gold/10 z-0" />
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-bold text-navy mb-6 relative">
              <span className="relative z-10">
                <span className="text-gold">MJ Decor:</span> Pune's Premier Event Specialists
              </span>
              <span className="absolute -bottom-1 left-0 w-20 h-1 bg-gold/30" />
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Transforming Pune's event scene with innovative designs and flawless execution. From intimate gatherings to grand celebrations,
              we create breathtaking spaces that reflect your unique vision.
            </p>

            <div className="mt-8 space-y-5">
              <div className="relative pl-8 group">
                <div className="absolute left-0 top-1 w-5 h-5 rounded-full border-2 border-gold flex items-center justify-center">
                  <div className="w-2 h-2 bg-gold rounded-full group-hover:scale-150 transition-transform" />
                </div>
                <p className="text-lg text-gray-700 group-hover:text-navy transition-colors">
                  <span className="font-semibold text-gold">500+</span> Successful Events and Counting
                </p>
              </div>
              <div className="relative pl-8 group">
                <div className="absolute left-0 top-1 w-5 h-5 rounded-full border-2 border-gold flex items-center justify-center">
                  <div className="w-2 h-2 bg-gold rounded-full group-hover:scale-150 transition-transform" />
                </div>
                <p className="text-lg text-gray-700 group-hover:text-navy transition-colors">
                  <span className="font-semibold text-gold">Bespoke Designs:</span> Tailored to Your Unique Style
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-96 lg:h-[500px] group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-navy/5 rounded-2xl -rotate-1 group-hover:rotate-0 transition-transform duration-500" />
            <div className="relative h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform group-hover:-translate-y-2 transition-all duration-500">
              <img
                src="/images/about2.png"
                alt="MJ Decor Event Setup"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <span className="text-sm font-medium text-gold block mb-1">Since 2020</span>
                <span className="text-2xl font-bold block">Creating Unforgettable Moments</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Services Section */}
        <div className="relative mt-24 text-center">
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-16 h-16 border-2 border-gold/20 rounded-full" />
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-10 h-10 border border-gold/30 rounded-full" />

          <div className="relative z-10">
            <div className="text-sm uppercase tracking-widest text-gold mb-2 font-semibold">What We Excel At</div>
            <h2 className="text-4xl font-bold text-navy mb-4 relative inline-block">
              <span className="relative z-10">
                Our <span className="text-gold">Specialties</span>
              </span>
              <span className="absolute -bottom-2 left-0 w-full h-2 bg-gold/10 z-0" />
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-12" />
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map(({ Icon, title, description }, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow"
            >
              <div className="flex justify-center">
                <Icon className="text-4xl text-gold mb-4" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">{title}</h3>
              <p className="text-gray-600">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
