import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import {
  featuresData,
  howItWorksData,
  statsData,
  testimonialsData,
} from "@/data/landing";
import Link from "next/link";
import { ArrowRight, CheckCircle2, PlayCircle, Zap, Shield, Globe } from "lucide-react";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden selection:bg-blue-500 selection:text-white font-sans">
      {/* Noise Overlay */}
      <div className="fixed inset-0 z-50 pointer-events-none bg-noise mix-blend-overlay opacity-20" />

      {/* Animated Background Gradients */}
      <div className="fixed inset-0 -z-10 bg-black">
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[150px] animate-aurora mix-blend-screen" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[800px] h-[800px] bg-purple-600/20 rounded-full blur-[150px] animate-aurora mix-blend-screen animation-delay-2000" />
        <div className="absolute top-[40%] left-[30%] w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[150px] animate-pulse" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 xs:pt-24 overflow-hidden px-4">
        <div className="container mx-auto px-2 xs:px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 xs:px-6 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6 xs:mb-8 animate-float hover:bg-white/10 transition-colors cursor-pointer group">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-xs xs:text-sm font-medium text-gray-300 group-hover:text-white transition-colors">Welcome to Paisa+</span>
          </div>

          <h1 className="text-5xl xs:text-6xl sm2:text-7xl md:text-9xl font-black tracking-normal mb-6 xs:mb-8 leading-[0.9] px-2">
            <span className="landing-gradient-text-slow">Track</span> <span className="text-gray-300">&</span> <span className="landing-gradient-text-slow">Invest</span> <br />
            <span className="landing-gradient-text opacity-100 mix-blend-normal">with Paisa+</span>
          </h1>

          <div className="flex flex-col sm:flex-row gap-4 xs:gap-6 justify-center items-center mb-12 xs:mb-16 sm2:mb-20 px-4">
            <Link href="/onboarding">
              <Button size="lg" className="h-14 xs:h-16 px-8 xs:px-12 text-lg xs:text-xl w-full sm:w-auto rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-[0_0_50px_-10px_rgba(37,99,235,0.5)] hover:shadow-[0_0_70px_-10px_rgba(37,99,235,0.7)] hover:scale-105 transition-all border border-blue-400/50">
                Start Investing <ArrowRight className="ml-2 h-5 w-5 xs:h-6 xs:w-6" />
              </Button>
            </Link>
            <Link href="#demo">
              <Button size="lg" variant="ghost" className="h-14 xs:h-16 px-8 xs:px-12 text-lg xs:text-xl w-full sm:w-auto rounded-full text-white hover:bg-white/5 border border-white/10 backdrop-blur-md hover:border-white/30 transition-all">
                <PlayCircle className="mr-2 h-5 w-5 xs:h-6 xs:w-6" /> Live Demo
              </Button>
            </Link>
          </div>

          {/* 3D Dashboard Preview */}
          <div className="relative mx-auto max-w-6xl perspective-[2000px] group px-2 xs:px-4">
            <div className="relative rounded-xl bg-gray-900/50 border border-white/10 p-1 xs:p-2 shadow-2xl transform rotate-x-[20deg] group-hover:rotate-x-[5deg] transition-transform duration-1000 ease-out">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-20 pointer-events-none" />
              <div className="rounded-lg overflow-hidden bg-black aspect-[16/9] relative">
                <Image
                  src="/banner.jpg"
                  alt="Dashboard Preview"
                  fill
                  className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                  priority
                />
              </div>
            </div>
            {/* Reflection */}
            <div className="absolute -bottom-[40%] left-0 right-0 h-[40%] bg-gradient-to-b from-blue-600/20 to-transparent blur-[50px] transform scale-y-[-1] opacity-50" />
          </div>
        </div>
      </section>

      {/* Stats Section with Glowing Counters */}
      <section className="py-16 xs:py-20 sm2:py-24 md:py-32 relative z-10">
        <div className="container mx-auto px-4 xs:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 xs:gap-6 md:gap-8">
            {statsData.map((stat, index) => (
              <div key={index} className="text-center group cursor-default">
                <div className="text-4xl xs:text-5xl sm2:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 mb-2 group-hover:from-blue-400 group-hover:to-purple-500 transition-all duration-500">
                  {stat.value}
                </div>
                <div className="text-xs xs:text-sm text-gray-500 uppercase tracking-[0.2em] font-semibold group-hover:text-white transition-colors">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Spotlight Features Grid */}
      <section className="py-16 xs:py-20 sm2:py-24 md:py-32 relative z-10">
        <div className="container mx-auto px-4 xs:px-6">
          <div className="mb-12 xs:mb-16 sm2:mb-20 md:mb-24 text-center px-2">
            <h2 className="text-3xl xs:text-4xl sm2:text-5xl md:text-7xl font-bold mb-4 xs:mb-6 tracking-tight">
              Powerful <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">Features.</span>
            </h2>
            <p className="text-base xs:text-lg sm2:text-xl text-gray-400 max-w-2xl mx-auto px-4">
              Everything you need to manage your finances and investments in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 xs:gap-8">
            {featuresData.map((feature, index) => (
              <div key={index} className="spotlight-card rounded-2xl xs:rounded-3xl p-6 xs:p-8 sm2:p-10 group hover:-translate-y-2">
                <div className="w-12 h-12 xs:w-14 xs:h-14 sm2:w-16 sm2:h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-6 xs:mb-8 text-blue-400 group-hover:scale-110 transition-transform duration-500 border border-white/5">
                  {feature.icon}
                </div>
                <h3 className="text-xl xs:text-2xl font-bold mb-3 xs:mb-4 text-white group-hover:text-blue-400 transition-colors">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed text-base xs:text-lg">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infinite Marquee Testimonials */}
      <section className="py-16 xs:py-20 sm2:py-24 md:py-32 overflow-hidden relative z-10">
        <div className="mb-12 xs:mb-16 sm2:mb-20 text-center px-4">
          <h2 className="text-2xl xs:text-3xl font-bold tracking-widest uppercase text-gray-500">What Users Say</h2>
        </div>

        {/* Row 1 - Left */}
        <div className="relative w-full mb-6 xs:mb-8">
          <div className="absolute left-0 top-0 bottom-0 w-32 xs:w-48 sm2:w-64 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 xs:w-48 sm2:w-64 bg-gradient-to-l from-black to-transparent z-10" />

          <div className="flex gap-4 xs:gap-6 animate-marquee whitespace-nowrap w-max hover:[animation-play-state:paused]">
            {[...testimonialsData, ...testimonialsData, ...testimonialsData].map((testimonial, index) => (
              <div key={index} className="w-[320px] xs:w-[380px] sm2:w-[450px] p-6 xs:p-8 rounded-xl xs:rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm shrink-0 hover:bg-white/10 transition-colors cursor-pointer">
                <div className="flex items-center gap-3 xs:gap-4 mb-3 xs:mb-4">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full border border-white/10 w-10 h-10 xs:w-12 xs:h-12"
                  />
                  <div>
                    <div className="font-bold text-white text-sm xs:text-base">{testimonial.name}</div>
                    <div className="text-blue-400 text-xs xs:text-sm">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-gray-300 text-base xs:text-lg whitespace-normal">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 - Right (Reverse) */}
        <div className="relative w-full">
          <div className="absolute left-0 top-0 bottom-0 w-32 xs:w-48 sm2:w-64 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 xs:w-48 sm2:w-64 bg-gradient-to-l from-black to-transparent z-10" />

          <div className="flex gap-4 xs:gap-6 animate-marquee-reverse whitespace-nowrap w-max hover:[animation-play-state:paused]">
            {[...testimonialsData, ...testimonialsData, ...testimonialsData].map((testimonial, index) => (
              <div key={index} className="w-[320px] xs:w-[380px] sm2:w-[450px] p-6 xs:p-8 rounded-xl xs:rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm shrink-0 hover:bg-white/10 transition-colors cursor-pointer">
                <div className="flex items-center gap-3 xs:gap-4 mb-3 xs:mb-4">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full border border-white/10 w-10 h-10 xs:w-12 xs:h-12"
                  />
                  <div>
                    <div className="font-bold text-white text-sm xs:text-base">{testimonial.name}</div>
                    <div className="text-purple-400 text-xs xs:text-sm">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-gray-300 text-base xs:text-lg whitespace-normal">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Massive CTA Footer */}
      <section className="py-20 xs:py-28 sm2:py-32 md:py-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-900/20" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 animate-pulse" />

        <div className="container mx-auto px-4 xs:px-6 text-center relative z-10">
          <h2 className="text-5xl xs:text-6xl sm2:text-7xl md:text-9xl font-black mb-8 xs:mb-10 sm2:mb-12 tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10 px-2">
            READY?
          </h2>
          <p className="text-lg xs:text-xl sm2:text-2xl text-gray-400 mb-10 xs:mb-12 sm2:mb-16 max-w-2xl mx-auto px-4">
            Join the financial revolution. Your future self will thank you.
          </p>
          <Link href="/onboarding">
            <Button size="lg" className="h-16 xs:h-20 sm2:h-24 px-12 xs:px-16 sm2:px-20 text-lg xs:text-xl sm2:text-2xl w-full sm:w-auto rounded-full bg-white text-black hover:bg-blue-50 font-black shadow-[0_0_100px_-20px_rgba(255,255,255,0.5)] hover:scale-105 transition-all">
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
