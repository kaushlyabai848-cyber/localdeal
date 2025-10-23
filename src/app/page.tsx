'use client';

import { offers as allOffers } from '@/lib/mock-data';
import OfferList from '@/components/offers/offer-list';
import { useEffect, useState } from 'react';
import type { Offer } from '@/lib/types';
import { getDistance } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { MapPin } from 'lucide-react';
import { Card, CardFooter, CardHeader } from '@/components/ui/card';

export default function Home() {
  const [sortedOffers, setSortedOffers] = useState<Offer[]>([]);
  const [location, setLocation] = useState<{ lat: number, lng: number } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Guard against running on the server
    if (typeof window === 'undefined' || !('geolocation' in navigator)) {
      setSortedOffers(allOffers);
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setLocation(userLocation);

        const offersWithDistance = allOffers.map(offer => {
          const distance = getDistance(
            userLocation.lat,
            userLocation.lng,
            offer.location.lat,
            offer.location.lng
          );
          return { ...offer, distance };
        });

        offersWithDistance.sort((a, b) => (a.distance || 0) - (b.distance || 0));
        setSortedOffers(offersWithDistance);
        setLoading(false);
      },
      (error) => {
        console.error("Error getting location:", error.message);
        // If location is denied or fails, show offers in default order
        setSortedOffers(allOffers);
        setLoading(false);
      }
    );
  }, []);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-headline font-bold tracking-tight sm:text-5xl md:text-6xl text-primary">
          Deals Near You
        </h1>
        <p className="mt-3 max-w-md mx-auto text-base text-muted-foreground sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
          Discover exclusive offers from local shops and restaurants.
        </p>
        <div className="mt-4 flex justify-center">
            {loading ? (
                <Skeleton className="h-8 w-64" />
            ) : location ? (
                <div className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary px-3 py-1.5 rounded-full">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Showing deals closest to you</span>
                </div>
            ) : (
                <div className="flex items-center gap-2 text-sm text-accent-foreground bg-accent/20 px-3 py-1.5 rounded-full">
                <MapPin className="h-4 w-4" />
                <span>Allow location access to see deals closest to you</span>
                </div>
            )}
        </div>
      </div>
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[...Array(6)].map((_, i) => (
                <Card key={i} className="overflow-hidden">
                    <Skeleton className="h-48 w-full" />
                    <CardHeader>
                        <Skeleton className="h-6 w-3/4 mb-2" />
                        <Skeleton className="h-10 w-full" />
                    </CardHeader>
                    <CardFooter className="justify-between">
                        <Skeleton className="h-6 w-1/3" />
                        <Skeleton className="h-6 w-1/4" />
                    </CardFooter>
                </Card>
            ))}
        </div>
      ) : (
          <OfferList offers={sortedOffers} />
      )}
    </div>
  );
}
