import Image from 'next/image';
import { Check } from 'lucide-react';
import placeholderData from '@/lib/placeholder-images.json';
import type { Metadata } from 'next';

const { placeholderImages: PlaceHolderImages } = placeholderData;

export const metadata: Metadata = {
  title: 'Our Farm',
  description: 'Discover the story of Alharby Dates Farm, a family-run business in Madinah dedicated to growing and exporting the finest Saudi dates using traditional methods and modern quality standards.',
};

export default function OurFarmPage() {
    const storyImage1 = PlaceHolderImages.find(p => p.id === 'farm-story-1');
    const storyImage2 = PlaceHolderImages.find(p => p.id === 'farm-story-2');
    const heroImage = PlaceHolderImages.find(p => p.id === 'hero-farm');

  return (
    <div>
      <section className="relative h-72 bg-secondary">
        {heroImage && (
            <Image
                src={heroImage.imageUrl}
                alt="Alharby Dates Farm"
                fill
                className="object-cover opacity-20"
                data-ai-hint={heroImage.imageHint}
                priority
            />
        )}
        <div className="relative h-full flex flex-col items-center justify-center text-center text-secondary-foreground p-4">
            <h1 className="text-4xl md:text-5xl font-headline font-bold">Our Farm Story</h1>
            <p className="mt-2 text-lg max-w-2xl">From Our Family in Madinah, To Yours</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
            <div className="prose lg:prose-lg max-w-none text-foreground prose-headings:font-headline prose-headings:text-secondary">
                <p className="lead">
                    Nestled in the blessed city of Madinah, Saudi Arabia, Alharby Dates Farm is more than just a business—it's a family legacy. For generations, we have cultivated premium dates, combining time-honored traditions with a commitment to modern quality standards.
                </p>

                <div className="my-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    {storyImage1 && (
                        <Image
                            src={storyImage1.imageUrl}
                            alt={storyImage1.description}
                            width={800}
                            height={600}
                            className="rounded-lg shadow-lg object-cover"
                             data-ai-hint={storyImage1.imageHint}
                        />
                    )}
                    <div>
                        <h2 className="!mt-0">Hand-Picked with Care</h2>
                        <p>
                            Our process begins in the shade of our lush palm groves. Every date is hand-picked at its peak ripeness to ensure the perfect balance of flavor and texture. This meticulous attention to detail is the first step in guaranteeing the export-grade quality we are known for.
                        </p>
                    </div>
                </div>

                <div className="my-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                     <div className="md:order-2">
                         {storyImage2 && (
                            <Image
                                src={storyImage2.imageUrl}
                                alt={storyImage2.description}
                                width={800}
                                height={600}
                                className="rounded-lg shadow-lg object-cover"
                                data-ai-hint={storyImage2.imageHint}
                            />
                        )}
                    </div>
                    <div className="md:order-1">
                        <h2 className="!mt-0">Commitment to Quality & Traceability</h2>
                        <p>
                            After harvesting, our dates undergo a rigorous sorting and grading process in our state-of-the-art facility. We adhere to strict international export standards, ensuring that every batch is clean, safe, and fully traceable from the palm to the package.
                        </p>
                    </div>
                </div>

                <h3>Our Promise</h3>
                <p>
                    As a family-run farm, our name is our bond. We are proud to share a piece of our heritage with the world and are dedicated to building lasting partnerships with our clients. We promise to deliver:
                </p>
                <ul>
                    <li><Check className="inline-block text-primary mr-2" /> Uncompromising Quality</li>
                    <li><Check className="inline-block text-primary mr-2" /> Reliable, Farm-Direct Supply</li>
                    <li><Check className="inline-block text-primary mr-2" /> Professional and Transparent Service</li>
                </ul>
            </div>
        </div>
      </div>
    </div>
  );
}
