import Link from 'next/link';
import Image from 'next/image';
import type { Offer } from '@/lib/types';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin } from 'lucide-react';

interface OfferCardProps {
  offer: Offer;
}

export default function OfferCard({ offer }: OfferCardProps) {
  return (
    <Link href={`/offers/${offer.id}`} className="group block">
       <Card className="h-full flex flex-col transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:shadow-primary/20 group-hover:border-primary/50 overflow-hidden">
        <div className="relative">
          <Image
            src={offer.imageUrl}
            alt={offer.title}
            width={600}
            height={400}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={offer.imageHint}
          />
          {offer.boosted && (
             <Badge variant="default" className="absolute top-2 right-2 bg-primary text-primary-foreground animate-pulse">Boosted</Badge>
          )}
           <div className="absolute top-2 left-2">
            <Badge variant="destructive" className="text-lg">
                {offer.discount}% OFF
            </Badge>
          </div>
        </div>
        <CardHeader>
          <CardTitle className="font-headline tracking-tight group-hover:text-primary transition-colors">{offer.title}</CardTitle>
          <CardDescription className="line-clamp-2">{offer.description}</CardDescription>
        </CardHeader>
        <CardFooter className="mt-auto flex items-center justify-between gap-4">
            <Button variant="link" className="p-0 h-auto text-accent-foreground hover:text-accent" asChild>
                <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${offer.location.lat},${offer.location.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                >
                    <MapPin className="mr-2"/>
                    Get Directions
                </a>
            </Button>
            {offer.distance !== undefined && (
                <div className="text-sm text-muted-foreground flex items-center gap-1 shrink-0">
                    <MapPin className="h-4 w-4" />
                    <span>{offer.distance.toFixed(1)} km</span>
                </div>
            )}
        </CardFooter>
       </Card>
    </Link>
  );
}
