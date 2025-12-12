import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const trainers = [
  {
    id: "trainer1",
    name: "Jessica Miles",
    specialty: "Yoga & Flexibility",
    description: "Jessica brings a decade of yoga practice to help you find balance and peace.",
  },
  {
    id: "trainer2",
    name: "Mark Hammer",
    specialty: "HIIT & Cardio",
    description: "Mark's high-energy classes will push your limits and boost your endurance.",
  },
  {
    id: "trainer3",
    name: "Diana Wells",
    specialty: "Pilates & Core",
    description: "With a focus on core strength, Diana helps build a strong foundation for all fitness levels.",
  },
  {
    id: "trainer4",
    name: "Alex Costa",
    specialty: "Strength & Conditioning",
    description: "Alex is a certified strength coach dedicated to helping you achieve your power goals.",
  },
];

export default function TrainersPage() {
    const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);
  return (
    <div className="space-y-6">
       <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight">Meet Our Trainers</h1>
            <p className="text-muted-foreground">Expert guidance to help you reach your fitness goals.</p>
        </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {trainers.map((trainer) => {
          const trainerImage = getImage(trainer.id);
          return (
            <Card key={trainer.name} className="overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="p-0">
                {trainerImage && (
                    <Image
                        src={trainerImage.imageUrl}
                        alt={`Photo of ${trainer.name}`}
                        width={400}
                        height={400}
                        className="h-60 w-full object-cover"
                        data-ai-hint={trainerImage.imageHint}
                    />
                )}
              </CardHeader>
              <CardContent className="p-4">
                <Badge variant="secondary" className="mb-2 bg-accent/20 text-accent-foreground">{trainer.specialty}</Badge>
                <h3 className="text-xl font-bold font-headline">{trainer.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{trainer.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
