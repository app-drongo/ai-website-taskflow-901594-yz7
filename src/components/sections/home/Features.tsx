import React from 'react';
import { Users, Zap, BarChart3, Share2, Smartphone, Puzzle } from 'lucide-react';

interface Feature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Users,
    title: 'Real-time Collaboration',
    description:
      'Work together seamlessly with your team in real-time. See changes instantly and collaborate without conflicts.',
  },
  {
    icon: Zap,
    title: 'Task Automation',
    description:
      'Automate repetitive tasks and workflows. Set up rules and triggers to streamline your project management process.',
  },
  {
    icon: BarChart3,
    title: 'Team Analytics',
    description:
      'Get detailed insights into team performance, project progress, and productivity metrics with comprehensive analytics.',
  },
  {
    icon: Share2,
    title: 'File Sharing',
    description:
      'Share files, documents, and resources effortlessly. Keep everything organized and accessible to your team.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description:
      'Stay productive on the go with our native mobile apps. Access your projects anywhere, anytime.',
  },
  {
    icon: Puzzle,
    title: 'Integrations',
    description:
      'Connect with your favorite tools and services. Seamlessly integrate with popular platforms and workflows.',
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            <span data-editable="featuresTitle">Powerful Features for Modern Teams</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="featuresSubtitle">
              Everything you need to manage projects efficiently and keep your team productive
            </span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="group relative p-8 bg-card border border-border rounded-lg hover:shadow-lg transition-all duration-300 hover:border-primary/20 hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    <span data-editable={`feature${index + 1}Title`}>{feature.title}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`feature${index + 1}Description`}>
                      {feature.description}
                    </span>
                  </p>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg pointer-events-none" />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            <span data-editable="featuresBottomText">
              Ready to experience these features yourself?
            </span>
          </p>
          <button className="inline-flex items-center px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
            <span data-editable="featuresCtaText">Start Free Trial</span>
          </button>
        </div>
      </div>
    </section>
  );
}
