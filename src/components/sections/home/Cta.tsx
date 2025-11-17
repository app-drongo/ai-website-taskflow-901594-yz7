'use client';

import React, { useState } from 'react';
import { ArrowRight, Sparkles, Users, Zap } from 'lucide-react';

export default function Cta() {
  const [isHovered, setIsHovered] = useState(false);

  const config = {
    title: 'Ready to Transform Your Project Management?',
    subtitle:
      'Join thousands of teams already using TaskFlow to streamline their workflow and boost productivity.',
    primaryCta: 'Start Free Trial',
    primaryCtaHref: '/signup',
    secondaryCta: 'Talk to Sales',
    secondaryCtaHref: '/contact',
    features: [
      { icon: Zap, text: 'Setup in under 5 minutes' },
      { icon: Users, text: 'No credit card required' },
      { icon: Sparkles, text: '14-day free trial' },
    ],
    trustText: 'Trusted by 10,000+ teams worldwide',
    backgroundPattern: true,
  };

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-background to-accent/5 overflow-hidden">
      {/* Background Pattern */}
      {config.backgroundPattern && (
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_theme(colors.primary)_1px,_transparent_0)] bg-[size:24px_24px]" />
        </div>
      )}

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-secondary/10 rounded-full blur-xl animate-pulse delay-500" />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Main Content */}
        <div className="space-y-8">
          {/* Title */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
            <span data-editable="title">{config.title}</span>
          </h2>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 py-6">
            {config.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
              >
                <feature.icon className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">
                  <span data-editable={`feature${index + 1}Text`}>{feature.text}</span>
                </span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            {/* Primary CTA */}
            <button
              onClick={() => (window.location.href = config.primaryCtaHref)}
              data-editable-href="primaryCtaHref"
              data-href={config.primaryCtaHref}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="group relative px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:bg-primary/90 min-w-[200px]"
            >
              <div className="flex items-center justify-center gap-2">
                <span data-editable="primaryCta">{config.primaryCta}</span>
                <ArrowRight
                  className={`w-5 h-5 transition-transform duration-300 ${
                    isHovered ? 'translate-x-1' : ''
                  }`}
                />
              </div>

              {/* Shine effect */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </button>

            {/* Secondary CTA */}
            <button
              onClick={() => (window.location.href = config.secondaryCtaHref)}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
              className="px-8 py-4 bg-card text-foreground border-2 border-border rounded-lg font-semibold text-lg hover:bg-accent hover:border-accent-foreground/20 transition-all duration-300 hover:scale-105 min-w-[200px]"
            >
              <span data-editable="secondaryCta">{config.secondaryCta}</span>
            </button>
          </div>

          {/* Trust Indicator */}
          <div className="pt-12">
            <p className="text-sm text-muted-foreground font-medium">
              <span data-editable="trustText">{config.trustText}</span>
            </p>

            {/* Trust Badges */}
            <div className="flex justify-center items-center gap-8 mt-6 opacity-60">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs text-muted-foreground">99.9% Uptime</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-300" />
                <span className="text-xs text-muted-foreground">SOC 2 Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse delay-700" />
                <span className="text-xs text-muted-foreground">GDPR Ready</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Glow Effect */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-24 bg-gradient-to-t from-primary/20 to-transparent blur-3xl" />
      </div>
    </section>
  );
}
