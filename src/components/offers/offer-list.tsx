import type { Offer } from '@/lib/types';
import OfferCard from './offer-card';

interface OfferListProps {
  offers: Offer[];
}

export default function OfferList({ offers }: OfferListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {offers.map((offer) => (
        <OfferCard key={offer.id} offer={offer} />
      ))}
    </div>
  );
}
