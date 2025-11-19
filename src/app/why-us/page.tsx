import Navbar from "@/components/navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Shield,
  Zap,
  Globe,
  DollarSign,
  Users,
  Award,
  Clock,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

export default function WhyUs() {
  const benefits = [
    {
      icon: Shield,
      title: "Secure & Trusted",
      description:
        "All freelancers are verified. Your payments are protected with our secure escrow system.",
    },
    {
      icon: Zap,
      title: "Fast Hiring",
      description:
        "Post your project and receive proposals within hours. Start working in days, not weeks.",
    },
    {
      icon: Globe,
      title: "Global Talent Pool",
      description:
        "Access thousands of skilled professionals from around the world, available 24/7.",
    },
    {
      icon: DollarSign,
      title: "Competitive Pricing",
      description:
        "No hidden fees. Pay only for the work you approve. Get quality service at fair rates.",
    },
    {
      icon: Users,
      title: "Dedicated Support",
      description:
        "Our customer success team is here to help you every step of the way.",
    },
    {
      icon: Award,
      title: "Quality Guaranteed",
      description:
        "Review portfolios, ratings, and feedback before hiring. Request revisions until satisfied.",
    },
  ];

  const stats = [
    { number: "50K+", label: "Active Freelancers" },
    { number: "100K+", label: "Projects Completed" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "150+", label: "Countries Worldwide" },
  ];

  const process = [
    {
      step: "1",
      title: "Post Your Project",
      description: "Describe your needs and budget in minutes",
    },
    {
      step: "2",
      title: "Review Proposals",
      description: "Compare profiles, portfolios, and rates",
    },
    {
      step: "3",
      title: "Hire & Collaborate",
      description: "Work together using our platform tools",
    },
    {
      step: "4",
      title: "Pay Securely",
      description: "Release payment only when satisfied",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Startup Founder",
      quote:
        "Freely helped me find the perfect developer for my MVP. The process was smooth and the quality exceeded my expectations.",
    },
    {
      name: "Michael Chen",
      role: "Marketing Director",
      quote:
        "We've hired multiple designers through Freely. The talent pool is incredible and the platform makes collaboration easy.",
    },
    {
      name: "Emma Davis",
      role: "Small Business Owner",
      quote:
        "The secure payment system gave me peace of mind. I only paid when I was 100% satisfied with the work.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background to-muted">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Why Choose <span className="text-green-700">Freely</span>?
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            The smarter way to find, hire, and work with talented freelancers.
            Join thousands of businesses growing with Freely.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <h3 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">
                  {stat.number}
                </h3>
                <p className="text-primary-foreground/90">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Benefits That Matter
            </h2>
            <p className="text-muted-foreground text-lg">
              Everything you need to succeed with freelancers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-all duration-300 border-border hover:border-primary/50"
              >
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg mb-4 bg-primary/10">
                    <benefit.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground text-xl mb-3">
                    {benefit.title}
                  </h4>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg">
              Get started in 4 simple steps
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-4">
                  {item.step}
                </div>
                <h4 className="font-semibold text-foreground text-lg mb-2">
                  {item.title}
                </h4>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-border">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <CheckCircle2
                        key={i}
                        className="h-5 w-5 text-green-700 fill-green-700"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    &quot;{testimonial.quote}&quot;
                  </p>
                  <div>
                    <p className="font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary to-green-800">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-4xl font-bold text-primary-foreground mb-4">
            Ready to Get Started?
          </h3>
          <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
            Join Freely today and discover why thousands of businesses choose us
            for their freelance needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                Sign Up Free
              </Button>
            </Link>
            <Link href="/freelancer">
              <Button
                size="lg"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              >
                Browse Freelancers
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
