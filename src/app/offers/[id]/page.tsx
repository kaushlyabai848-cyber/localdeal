'use client';

import { useParams } from 'next/navigation';
import { offers } from '@/lib/mock-data';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Loader2, MapPin, Tag } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useAuth } from '@/hooks/use-auth';
import BoostRecommendation from '@/components/offers/boost-recommendation';
import { Card } from '@/components/ui/card';

export default function OfferDetailPage() {
  const params = useParams();
  const { id } = params;
  const { user, loading } = useAuth();
  
  const offer = offers.find((o) => o.id === id);

  if (!offer) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold">Offer not found</h1>
        <p className="text-muted-foreground">The deal you're looking for might have expired or been removed.</p>
      </div>
    );
  }

  const isOwner = user?.role === 'shop owner' && user.id === offer.shopOwnerId;

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="overflow-hidden">
        <div className="relative w-full h-64 md:h-80">
          <Image
            src={offer.imageUrl}
            alt={offer.title}
            layout="fill"
            objectFit="cover"
            className="bg-muted"
            data-ai-hint={offer.imageHint}
          />
          {offer.boosted && (
             <Badge variant="default" className="absolute top-4 right-4 bg-primary text-primary-foreground animate-pulse">Boosted</Badge>
          )}
        </div>
        <div className="p-6 md:p-8">
            <Badge variant="destructive" className="text-lg mb-4">
                <Tag className="mr-2 h-5 w-5"/>
                {offer.discount}% OFF
            </Badge>

            <h1 className="text-3xl md:text-4xl font-bold font-headline mb-4">{offer.title}</h1>
            <p className="text-lg text-muted-foreground mb-6">{offer.description}</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>Posted {formatDistanceToNow(new Date(offer.createdAt))} ago</span>
                </div>
                <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>Status: {offer.boosted ? 'Boosted' : 'Active'}</span>
                </div>
            </div>

            <Button asChild size="lg">
                <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${offer.location.lat},${offer.location.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <MapPin className="mr-2"/>
                    Get Directions
                </a>
            </Button>
        </div>
      </Card>
      
      {loading ? (
        <div className="flex justify-center items-center mt-8 p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
      ) : isOwner ? (
        <BoostRecommendation offer={offer} />
      ) : null}
    </div>
  );
}
