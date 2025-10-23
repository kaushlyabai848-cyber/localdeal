'use client';

import { useState } from 'react';
import { getBoostRecommendation } from '@/ai/flows/boost-recommendation-tool';
import type { BoostRecommendationInput, BoostRecommendationOutput } from '@/ai/flows/boost-recommendation-tool';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';
import type { Offer } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Separator } from '../ui/separator';

interface BoostRecommendationProps {
  offer: Offer;
}

export default function BoostRecommendation({ offer }: BoostRecommendationProps) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BoostRecommendationOutput | null>(null);
  const { toast } = useToast();

  const handleGetRecommendation = async () => {
    setLoading(true);
    setResult(null);
    try {
      const input: BoostRecommendationInput = {
        title: offer.title,
        description: offer.description,
        discount: offer.discount,
        imageUrl: offer.imageUrl,
        locationLat: offer.location.lat,
        locationLng: offer.location.lng,
        createdAt: offer.createdAt,
        boosted: offer.boosted,
      };
      const recommendation = await getBoostRecommendation(input);
      setResult(recommendation);
    } catch (error) {
      console.error('Error getting boost recommendation:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to get boost recommendation. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mt-8 border-accent/50 bg-secondary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-accent-foreground">
          <Wand2 className="text-accent" />
          AI Boost Recommendation Tool
        </CardTitle>
        <CardDescription>
          As the owner of this deal, you can use our AI to get a suggested boost strategy to maximize reach.
        </CardDescription>
      </CardHeader>
      <CardContent>
          <Button onClick={handleGetRecommendation} disabled={loading} variant="outline" className="border-accent text-accent-foreground hover:bg-accent/80 hover:text-accent-foreground">
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            {loading ? 'Analyzing...' : 'Generate Recommendation'}
          </Button>
          {result && (
            <Alert variant="default" className="mt-6 bg-background/70 border-accent/30 text-left">
              <AlertTitle className="font-headline font-bold text-lg flex items-center gap-2">
                <Wand2 className="text-accent" />
                AI Suggestion
              </AlertTitle>
              <AlertDescription className="mt-4 space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground">Recommendation</h4>
                  <p>{result.recommendation}</p>
                </div>
                <Separator className="bg-border/50" />
                <div>
                  <h4 className="font-semibold text-foreground">Reasoning</h4>
                  <p>{result.reasoning}</p>
                </div>
              </AlertDescription>
            </Alert>
          )}
      </CardContent>
       <CardFooter>
        <p className="text-xs text-muted-foreground">AI recommendations are suggestions and do not guarantee results.</p>
      </CardFooter>
    </Card>
  );
}
