import { Check } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Starter",
    price: "$29",
    description: "Perfect for getting started on your fitness journey.",
    features: [
      "Access to all gym equipment",
      "Locker room access",
      "2 group classes per month",
      "Online progress tracking",
    ],
    cta: "Choose Starter",
    popular: false,
  },
  {
    name: "Pro",
    price: "$49",
    description: "For the dedicated gym-goer who wants more.",
    features: [
      "All features of Starter plan",
      "Unlimited group classes",
      "Access to sauna & steam room",
      "1 personal training session per month",
    ],
    cta: "Choose Pro",
    popular: true,
  },
  {
    name: "Ultimate",
    price: "$79",
    description: "The complete package for the ultimate fitness enthusiast.",
    features: [
      "All features of Pro plan",
      "Towel service",
      "Guest passes (2 per month)",
      "4 personal training sessions per month",
    ],
    cta: "Choose Ultimate",
    popular: false,
  },
];

export default function MembershipPage() {
  return (
    <div className="space-y-6">
        <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight">Membership Plans</h1>
            <p className="text-muted-foreground">Find the perfect plan to fuel your fitness journey.</p>
        </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name} className={`flex flex-col ${plan.popular ? "border-primary ring-2 ring-primary shadow-lg" : ""}`}>
            <CardHeader className="relative">
              {plan.popular && <div className="absolute top-0 right-4 -mt-4 rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground">Most Popular</div>}
              <CardTitle className="font-headline">{plan.name}</CardTitle>
              <div className="flex items-baseline">
                <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
                <span className="ml-1 text-xl font-semibold text-muted-foreground">/month</span>
              </div>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <Check className="mr-2 h-5 w-5 text-green-500" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                {plan.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
