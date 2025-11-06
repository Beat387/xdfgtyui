import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { nutritionInfo } from '@/lib/data';
import placeholderData from '@/lib/placeholder-images.json';
import { Leaf, Zap, HeartPulse } from 'lucide-react';
import type { Metadata } from 'next';

const { placeholderImages: PlaceHolderImages } = placeholderData;

export const metadata: Metadata = {
  title: 'Nutrition & Benefits',
  description: 'Learn about the nutritional value of dates. They are a natural source of energy, fiber, and essential minerals like potassium, magnesium, and iron.',
};

export default function NutritionPage() {
    const bannerImage = PlaceHolderImages.find(p => p.id === 'nutrition-banner');

  return (
    <div>
        <section className="relative h-64 bg-secondary">
            {bannerImage && (
                <Image
                    src={bannerImage.imageUrl}
                    alt={bannerImage.description}
                    fill
                    className="object-cover opacity-20"
                    data-ai-hint={bannerImage.imageHint}
                />
            )}
            <div className="relative h-full flex flex-col items-center justify-center text-center text-secondary-foreground p-4">
                <h1 className="text-4xl md:text-5xl font-headline font-bold">Nutrition & Benefits of Dates</h1>
                <p className="mt-2 text-lg max-w-2xl">Nature's Sweet and Healthy Treat</p>
            </div>
        </section>

      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
            <div>
                <h2 className="text-3xl font-headline font-bold text-secondary mb-6">A Powerhouse of Goodness</h2>
                <div className="space-y-6">
                    <Card>
                        <CardHeader className="flex-row items-center gap-4">
                            <Zap className="w-8 h-8 text-primary" />
                            <CardTitle className="font-headline">Natural Energy Source</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">Dates are rich in natural sugars like glucose, fructose, and sucrose, providing a quick and lasting energy boost. They are an excellent pre-workout snack or a healthy way to beat an afternoon slump.</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex-row items-center gap-4">
                            <Leaf className="w-8 h-8 text-primary" />
                            <CardTitle className="font-headline">High in Fiber</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">With nearly 7 grams of fiber in a 100g serving, dates can help support digestive health by promoting regular bowel movements and contributing to a healthy gut microbiome.</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader className="flex-row items-center gap-4">
                            <HeartPulse className="w-8 h-8 text-primary" />
                            <CardTitle className="font-headline">Rich in Minerals & Vitamins</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">Dates are packed with essential minerals like potassium, magnesium, and iron, plus vitamins such as the B-complex group. These nutrients support various bodily functions, including heart health and red blood cell formation.</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
            <Card className="sticky top-24">
                <CardHeader>
                    <CardTitle className="font-headline text-xl">{nutritionInfo.title} (Approx.)</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3">
                        {nutritionInfo.panel.map(item => (
                            <li key={item.nutrient} className="flex justify-between border-b pb-2">
                                <span className="font-medium">{item.nutrient}</span>
                                <span className="text-muted-foreground">{item.value}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-4 space-y-2 text-sm">
                        <p><strong>Minerals:</strong> <span className="text-muted-foreground">{nutritionInfo.minerals}</span></p>
                        <p><strong>Vitamins:</strong> <span className="text-muted-foreground">{nutritionInfo.vitamins}</span></p>
                        <p><strong>Antioxidants:</strong> <span className="text-muted-foreground">{nutritionInfo.antioxidants}</span></p>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="mt-12 text-center text-sm text-muted-foreground">
            <p>Disclaimer: The information provided is for general knowledge and not intended as medical advice. Please consult a healthcare professional for specific dietary needs.</p>
        </div>
      </div>
    </div>
  );
}
