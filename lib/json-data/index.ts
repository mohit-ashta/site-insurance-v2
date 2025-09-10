import {
    Calculator,
    FileText,
    Umbrella,
    Award, Clock, DollarSign
  } from "lucide-react"

export 
const cardData = [
  {
    id: 1,
    title: "Understanding Auto Insurance",
    description:
      "Learn about different types of auto coverage and how to choose the right policy for your needs.",
    buttonText: "Read Guide",
    icon: FileText,
  },
  {
    id: 2,
    title: "Home Insurance Calculator",
    description:
      "Calculate how much home insurance coverage you need to protect your property and belongings.",
    buttonText: "Use Calculator",
    icon: Calculator,
  },
  {
    id: 3,
    title: "Claims Process Guide",
    description:
      "Step-by-step guide on how to file a claim and what to expect during the process.",
    buttonText: "Learn More",
    icon: Umbrella,
  },
];


export const featureCards = [
  {
    id: 1,
    title: "A+ Rated Company",
    description:
      "Consistently rated A+ by AM Best for financial strength and stability. Your claims will be paid.",
    icon: Award,
  },
  {
    id: 2,
    title: "24/7 Claims Support",
    description:
      "File claims anytime, anywhere. Our dedicated claims team is available around the clock.",
    icon: Clock,
  },
  {
    id: 3,
    title: "Competitive Rates",
    description:
      "Get comprehensive coverage at competitive prices with discounts for bundling policies.",
    icon: DollarSign,
  },
];