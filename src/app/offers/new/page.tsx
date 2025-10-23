'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import OfferForm from '@/components/offers/offer-form';
import { Loader2 } from 'lucide-react';

export default function NewOfferPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== 'shop owner')) {
      router.push('/auth/login');
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== 'shop owner') {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
       <div className="text-center mb-8">
          <h1 className="text-3xl font-bold font-headline">Create a New Offer</h1>
          <p className="text-balance text-muted-foreground">
            Fill out the form below to publish a new deal for your customers.
          </p>
        </div>
      <OfferForm />
    </div>
  );
}
