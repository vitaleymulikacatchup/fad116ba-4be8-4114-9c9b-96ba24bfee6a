"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from "@/components/navbar/NavbarStyleMinimal";
import HeroBillboardCarousel from "@/components/sections/hero/HeroBillboardCarousel";
import FeatureCardFour from "@/components/sections/feature/FeatureCardFour";
import PricingCardThree from "@/components/sections/pricing/PricingCardThree";
import MetricCardTwo from "@/components/sections/metrics/MetricCardTwo";
import TestimonialCardFour from "@/components/sections/testimonial/TestimonialCardFour";
import SocialProofTwo from "@/components/sections/socialProof/SocialProofTwo";
import FaqBase from "@/components/sections/faq/FaqBase";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { Zap, Users, BarChart3, Shield, Headphones, Workflow, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="large"
      sizing="medium"
      background="animatedAurora"
      cardStyle="gradient-bordered"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="minimal"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="SaasFlow"
          button={{
            text: "Get Started",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Streamline Your Workflow"
          description="Powerful SaaS platform built for modern teams. Automate, collaborate, and scale faster with intelligent automation."
          tag="Product"
          tagIcon={Zap}
          buttons={[
            {
              text: "Start Free Trial",
              href: "pricing"
            },
            {
              text: "View Demo",
              href: "about"
            }
          ]}
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35ggfqwTaDTPV7ncegJJc94SZmR/uploaded-1763830206460-jrw9fvd8.jpg",
              imageAlt: "SaaS dashboard showing analytics"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35ggfqwTaDTPV7ncegJJc94SZmR/uploaded-1763830207190-olo4l46y.jpg",
              imageAlt: "Business analytics interface"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35ggfqwTaDTPV7ncegJJc94SZmR/uploaded-1763830207910-iqb4jqrf.jpg",
              imageAlt: "Cloud platform overview"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35ggfqwTaDTPV7ncegJJc94SZmR/uploaded-1763830208634-qkxh0o5b.jpg",
              imageAlt: "Data management system"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35ggfqwTaDTPV7ncegJJc94SZmR/uploaded-1763830209318-r1d9fnd8.jpg",
              imageAlt: "Mobile application interface"
            }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardFour
          title="Powerful Features"
          description="Everything you need to succeed in one platform"
          tag="Why Choose Us"
          features={[
            {
              title: "Real-Time Collaboration",
              description: "Work together seamlessly with instant sync across all devices and team members",
              icon: Users
            },
            {
              title: "Advanced Analytics",
              description: "Deep insights with custom reports and predictive analytics to drive decisions",
              icon: BarChart3
            },
            {
              title: "Enterprise Security",
              description: "Bank-grade encryption, SSO, and compliance with SOC 2 Type II certification",
              icon: Shield
            },
            {
              title: "API Integration",
              description: "Connect with 500+ tools and build custom workflows with our powerful API",
              icon: Zap
            },
            {
              title: "24/7 Support",
              description: "Expert support team ready to help with priority responses and dedicated accounts",
              icon: Headphones
            },
            {
              title: "Automated Workflows",
              description: "Save hours with intelligent automation that learns and adapts to your team",
              icon: Workflow
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          buttons={[
            {
              text: "Learn More",
              href: "#features"
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardThree
          title="Simple, Transparent Pricing"
          description="Choose the plan that fits your team's needs. Always flexible to scale."
          tag="Pricing"
          animationType="slide-up"
          textboxLayout="default"
          plans={[
            {
              id: "starter",
              price: "$29/mo",
              name: "Starter",
              buttons: [
                {
                  text: "Get Started",
                  href: "contact"
                },
                {
                  text: "Learn More",
                  href: "#pricing"
                }
              ],
              features: [
                "Up to 3 team members",
                "5GB storage",
                "Basic analytics",
                "Email support",
                "Standard integrations"
              ]
            },
            {
              id: "professional",
              badge: "Most Popular",
              badgeIcon: Star,
              price: "$79/mo",
              name: "Professional",
              buttons: [
                {
                  text: "Start Free Trial",
                  href: "contact"
                },
                {
                  text: "Chat to Sales",
                  href: "#contact"
                }
              ],
              features: [
                "Up to 15 team members",
                "500GB storage",
                "Advanced analytics",
                "Priority support",
                "All integrations",
                "Custom workflows",
                "SSO authentication"
              ]
            },
            {
              id: "enterprise",
              price: "Custom",
              name: "Enterprise",
              buttons: [
                {
                  text: "Contact Sales",
                  href: "contact"
                },
                {
                  text: "Schedule Demo",
                  href: "#contact"
                }
              ],
              features: [
                "Unlimited team members",
                "Unlimited storage",
                "Custom analytics",
                "24/7 dedicated support",
                "Advanced security",
                "Custom integrations",
                "SLA guarantee"
              ]
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          title="Trusted by Industry Leaders"
          description="Join thousands of companies growing with SaasFlow"
          tag="Impact"
          metrics={[
            {
              id: "1",
              value: "10,000+",
              description: "Active Users Worldwide"
            },
            {
              id: "2",
              value: "99.9%",
              description: "Uptime Guarantee"
            },
            {
              id: "3",
              value: "2M+",
              description: "Workflows Automated"
            },
            {
              id: "4",
              value: "$500M+",
              description: "Value Generated for Users"
            }
          ]}
          animationType="scale-rotate"
          textboxLayout="default"
          gridVariant="four-items-2x2-equal-grid"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFour
          title="Loved by Teams Everywhere"
          description="See what our customers have to say about their experience"
          tag="Reviews"
          textboxLayout="default"
          testimonials={[
            {
              id: "1",
              name: "Sarah Chen",
              role: "Product Manager",
              company: "TechVenture",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35ggfqwTaDTPV7ncegJJc94SZmR/uploaded-1763830211486-822pma66.jpg",
              imageAlt: "Sarah Chen portrait"
            },
            {
              id: "2",
              name: "Marcus Johnson",
              role: "Engineering Lead",
              company: "DataFlow Systems",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35ggfqwTaDTPV7ncegJJc94SZmR/uploaded-1763830212005-ju8yvs73.jpg",
              imageAlt: "Marcus Johnson portrait"
            },
            {
              id: "3",
              name: "Elena Rodriguez",
              role: "CEO",
              company: "GrowthLabs",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35ggfqwTaDTPV7ncegJJc94SZmR/uploaded-1763830212549-7271boh3.jpg",
              imageAlt: "Elena Rodriguez portrait"
            },
            {
              id: "4",
              name: "David Kim",
              role: "Operations Director",
              company: "CloudFirst Inc",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35ggfqwTaDTPV7ncegJJc94SZmR/uploaded-1763830213354-mn10xcpu.jpg",
              imageAlt: "David Kim portrait"
            }
          ]}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofTwo
          title="Trusted by Leading Companies"
          description="Join thousands of innovative companies using SaasFlow"
          tag="Partners"
          textboxLayout="default"
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35ggfqwTaDTPV7ncegJJc94SZmR/uploaded-1763830214543-bzzfbsgm.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35ggfqwTaDTPV7ncegJJc94SZmR/uploaded-1763830215260-ug547wif.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35ggfqwTaDTPV7ncegJJc94SZmR/uploaded-1763830215808-ivohw9a2.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35ggfqwTaDTPV7ncegJJc94SZmR/uploaded-1763830216358-7m22mdu5.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35ggfqwTaDTPV7ncegJJc94SZmR/uploaded-1763830217179-grfaomu2.jpg"
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Everything you need to know about SaasFlow"
          tag="Support"
          textboxLayout="default"
          faqs={[
            {
              id: "1",
              title: "Is there a free trial?",
              content: "Yes, we offer a 14-day free trial with full access to all features. No credit card required to get started."
            },
            {
              id: "2",
              title: "Can I change my plan anytime?",
              content: "Absolutely. You can upgrade, downgrade, or cancel your plan at any time. Changes take effect immediately."
            },
            {
              id: "3",
              title: "What about data security?",
              content: "We use enterprise-grade encryption, regular security audits, and comply with GDPR, HIPAA, and SOC 2 Type II standards."
            },
            {
              id: "4",
              title: "How does billing work?",
              content: "We bill monthly or annually. Annual plans get 2 months free. You can manage your billing and payment methods anytime in your account."
            },
            {
              id: "5",
              title: "Do you have API access?",
              content: "Yes, all paid plans include API access. We provide detailed documentation and SDKs for popular languages."
            },
            {
              id: "6",
              title: "What kind of support do you offer?",
              content: "We offer email support for all plans, live chat for Professional and above, and 24/7 dedicated support for Enterprise customers."
            }
          ]}
          animationType="smooth"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Get in Touch"
          description="Have questions? Our team is here to help. Send us a message and we'll respond within 24 hours."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "your@email.com",
              required: true
            },
            {
              name: "company",
              type: "text",
              placeholder: "Company Name",
              required: false
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "+1 (555) 123-4567",
              required: false
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us how we can help...",
            rows: 5,
            required: true
          }}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35ggfqwTaDTPV7ncegJJc94SZmR/uploaded-1763830214017-ia7d8p8n.jpg"
          imageAlt="Team collaboration workspace"
          mediaPosition="right"
          buttonText="Send Message"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Product",
              items: [
                {
                  label: "Features",
                  href: "#features"
                },
                {
                  label: "Pricing",
                  href: "#pricing"
                },
                {
                  label: "Security",
                  href: "#"
                },
                {
                  label: "Roadmap",
                  href: "#"
                }
              ]
            },
            {
              title: "Company",
              items: [
                {
                  label: "About Us",
                  href: "#"
                },
                {
                  label: "Blog",
                  href: "#"
                },
                {
                  label: "Careers",
                  href: "#"
                },
                {
                  label: "Contact",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Resources",
              items: [
                {
                  label: "Documentation",
                  href: "#"
                },
                {
                  label: "API Reference",
                  href: "#"
                },
                {
                  label: "Support",
                  href: "#"
                },
                {
                  label: "Status Page",
                  href: "#"
                }
              ]
            }
          ]}
          copyrightText="© 2025 SaasFlow. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}