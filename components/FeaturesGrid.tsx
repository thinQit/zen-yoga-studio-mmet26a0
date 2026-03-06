import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { HeartPulse, Stethoscope, Shield, Calendar, Activity, Syringe, Lock, Trash, Clock } from 'lucide-react';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface FeaturesGridProps {
  badge?: string;
  headline: string;
  subheadline?: string;
  features: Feature[];
}

const iconMap: Record<string, React.ElementType> = { Lock, Trash, Clock, 
  HeartPulse,
  Stethoscope,
  Shield,
  Calendar,
  Activity,
  Syringe,
};

export default function FeaturesGrid({
  badge = "Services",
  headline = "Care designed around you",
  subheadline = "From preventive visits to chronic care, our team delivers personalized treatment in a calm, modern clinic.",
  features = [
    {
      icon: "Stethoscope",
      title: "Primary Care",
      description: "Annual physicals, wellness visits, and ongoing guidance to keep you healthy year-round.",
    },
    {
      icon: "HeartPulse",
      title: "Cardiac Screening",
      description: "On-site diagnostics and risk assessments with compassionate follow-up plans.",
    },
    {
      icon: "Calendar",
      title: "Same-Day Visits",
      description: "Reserved slots for urgent concerns so you are seen quickly and safely.",
    },
    {
      icon: "Shield",
      title: "Chronic Care",
      description: "Personalized care plans for diabetes, hypertension, and long-term conditions.",
    },
    {
      icon: "Activity",
      title: "Telehealth",
      description: "Secure virtual visits for check-ins, prescriptions, and follow-up care.",
    },
    {
      icon: "Syringe",
      title: "Immunizations",
      description: "Routine vaccines and travel immunizations with clear guidance.",
    },
  ],
}: Partial<FeaturesGridProps>) {
  return (
    <section className="py-20 md:py-28 bg-muted/50" id="services">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          {badge && <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">{badge}</span>}
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map(function (feature, index) {
            const Icon = iconMap[feature.icon] || Stethoscope;
            return (
              <Card key={index} className="border-0 bg-background shadow-md hover:shadow-lg transition-shadow rounded-2xl">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {React.createElement(Icon, { className: "h-6 w-6" })}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
