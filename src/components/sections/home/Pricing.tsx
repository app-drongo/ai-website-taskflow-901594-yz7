'use client';

import React, { useState } from 'react';
import { Check, X } from 'lucide-react';

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  excludedFeatures?: string[];
  popular?: boolean;
  ctaText: string;
  ctaHref: string;
}

interface PricingConfig {
  title: string;
  subtitle: string;
  billingToggle: {
    monthly: string;
    yearly: string;
  };
  tiers: PricingTier[];
}

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  const config: PricingConfig = {
    title: 'Choose Your Plan',
    subtitle: 'Start free and scale as you grow. No hidden fees, cancel anytime.',
    billingToggle: {
      monthly: 'Monthly',
      yearly: 'Yearly',
    },
    tiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'forever',
        description: 'Perfect for small teams getting started',
        features: [
          'Up to 5 team members',
          '3 projects',
          'Basic task management',
          'File sharing (1GB)',
          'Email support',
        ],
        excludedFeatures: ['Advanced analytics', 'Custom integrations', 'Priority support'],
        ctaText: 'Start Free Trial',
        ctaHref: '/signup',
      },
      {
        name: 'Professional',
        price: isYearly ? '$24' : '$29',
        period: 'per month',
        description: 'Best for growing teams and businesses',
        features: [
          'Up to 25 team members',
          'Unlimited projects',
          'Advanced task automation',
          'Team analytics & reporting',
          'File sharing (100GB)',
          'Mobile apps',
          'Priority email support',
          'Custom workflows',
        ],
        popular: true,
        ctaText: 'Start Professional',
        ctaHref: '/signup?plan=professional',
      },
      {
        name: 'Enterprise',
        price: isYearly ? '$79' : '$99',
        period: 'per month',
        description: 'For large organizations with advanced needs',
        features: [
          'Unlimited team members',
          'Unlimited projects',
          'Advanced automation & AI',
          'Custom integrations',
          'Advanced security & compliance',
          'Unlimited file storage',
          '24/7 phone & chat support',
          'Custom onboarding',
          'SLA guarantee',
        ],
        ctaText: 'Contact Sales',
        ctaHref: '/contact-sales',
      },
    ],
  };

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span
              className={`text-sm font-medium transition-colors ${!isYearly ? 'text-foreground' : 'text-muted-foreground'}`}
            >
              <span data-editable="monthlyLabel">{config.billingToggle.monthly}</span>
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
              role="switch"
              aria-checked={isYearly}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-primary transition-transform ${
                  isYearly ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span
              className={`text-sm font-medium transition-colors ${isYearly ? 'text-foreground' : 'text-muted-foreground'}`}
            >
              <span data-editable="yearlyLabel">{config.billingToggle.yearly}</span>
            </span>
            {isYearly && (
              <span className="ml-2 inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                Save 20%
              </span>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {config.tiers.map((tier, index) => (
            <div
              key={tier.name}
              className={`relative rounded-lg border bg-card p-8 shadow-sm transition-all duration-300 hover:shadow-lg ${
                tier.popular
                  ? 'border-primary ring-1 ring-primary scale-105'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  <span data-editable={`tier${index}Name`}>{tier.name}</span>
                </h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-foreground">
                    <span data-editable={`tier${index}Price`}>{tier.price}</span>
                  </span>
                  <span className="text-muted-foreground ml-1">
                    /<span data-editable={`tier${index}Period`}>{tier.period}</span>
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  <span data-editable={`tier${index}Description`}>{tier.description}</span>
                </p>
              </div>

              {/* Features List */}
              <div className="mb-8">
                <ul className="space-y-3">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">
                        <span data-editable={`tier${index}Feature${featureIndex}`}>{feature}</span>
                      </span>
                    </li>
                  ))}
                  {tier.excludedFeatures?.map((feature, featureIndex) => (
                    <li key={`excluded-${featureIndex}`} className="flex items-start gap-3">
                      <X className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">
                        <span data-editable={`tier${index}ExcludedFeature${featureIndex}`}>
                          {feature}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => (window.location.href = tier.ctaHref)}
                data-editable-href={`tier${index}CtaHref`}
                data-href={tier.ctaHref}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                  tier.popular
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border hover:border-primary/50'
                }`}
              >
                <span data-editable={`tier${index}CtaText`}>{tier.ctaText}</span>
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            <span data-editable="bottomText">Need a custom solution?</span>
          </p>
          <button
            onClick={() => (window.location.href = '/contact')}
            data-editable-href="contactHref"
            data-href="/contact"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
          >
            <span data-editable="contactText">Contact our sales team</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
