import React from 'react';
import { Star, Quote } from 'lucide-react';

interface TestimonialConfig {
  sectionTitle: string;
  sectionSubtitle: string;
  testimonials: {
    id: string;
    name: string;
    role: string;
    company: string;
    content: string;
    rating: number;
    avatar: string;
  }[];
}

const defaultConfig: TestimonialConfig = {
  sectionTitle: 'What Our Customers Say',
  sectionSubtitle:
    'Join thousands of teams who trust TaskFlow to manage their projects efficiently',
  testimonials: [
    {
      id: '1',
      name: 'Sarah Chen',
      role: 'Engineering Manager',
      company: 'TechCorp',
      content:
        "TaskFlow has revolutionized how our development team collaborates. The real-time updates and intuitive interface have increased our productivity by 40%. It's exactly what we needed for managing complex projects.",
      rating: 5,
      avatar:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: '2',
      name: 'Michael Rodriguez',
      role: 'Product Director',
      company: 'InnovateLabs',
      content:
        "The automation features in TaskFlow are game-changing. We've reduced manual task management by 60% and our team can focus on what really matters. The analytics dashboard provides incredible insights.",
      rating: 5,
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: '3',
      name: 'Emily Watson',
      role: 'Startup Founder',
      company: 'GrowthCo',
      content:
        "As a growing startup, TaskFlow scales perfectly with our needs. The mobile app keeps our remote team connected, and the integration capabilities are outstanding. Couldn't imagine working without it now.",
      rating: 5,
      avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    },
  ],
};

export default function Testimonials() {
  const config = defaultConfig;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'fill-primary text-primary' : 'fill-muted text-muted'
        }`}
      />
    ));
  };

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {config.testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="group relative bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              data-editable={`testimonial-${index}`}
            >
              {/* Quote Icon */}
              <div className="absolute -top-3 left-6">
                <div className="bg-primary rounded-full p-2">
                  <Quote className="w-4 h-4 text-primary-foreground" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4 pt-2">
                {renderStars(testimonial.rating)}
              </div>

              {/* Testimonial Content */}
              <blockquote className="text-foreground mb-6 leading-relaxed">
                <span data-editable={`testimonial-${index}-content`}>"{testimonial.content}"</span>
              </blockquote>

              {/* Author Info */}
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img
                    src={testimonial.avatar}
                    alt={`${testimonial.name} avatar`}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-border"
                    loading="lazy"
                  />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary rounded-full border-2 border-card"></div>
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    <span data-editable={`testimonial-${index}-name`}>{testimonial.name}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span data-editable={`testimonial-${index}-role`}>{testimonial.role}</span>
                    {' at '}
                    <span
                      data-editable={`testimonial-${index}-company`}
                      className="text-primary font-medium"
                    >
                      {testimonial.company}
                    </span>
                  </div>
                </div>
              </div>

              {/* Hover Effect Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground bg-muted px-4 py-2 rounded-full">
            <div className="flex -space-x-2">
              {config.testimonials.slice(0, 3).map((testimonial, index) => (
                <img
                  key={testimonial.id}
                  src={testimonial.avatar}
                  alt=""
                  className="w-6 h-6 rounded-full border-2 border-background object-cover"
                />
              ))}
            </div>
            <span data-editable="bottomText">Join 10,000+ happy customers</span>
          </div>
        </div>
      </div>
    </section>
  );
}
