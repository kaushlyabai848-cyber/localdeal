'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ImagePlus, Loader2 } from 'lucide-react';

const formSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  discount: z.coerce.number().int().min(1, 'Discount must be at least 1%').max(100, 'Discount cannot exceed 100%'),
  image: z.any().refine(file => file instanceof File, 'Image is required.'),
});

export default function OfferForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [location, setLocation] = useState<{ lat: number, lng: number } | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        () => {
          toast({ variant: 'destructive', title: 'Location Error', description: 'Could not get your location. Please enable location services.' });
        }
      );
    }
  }, [toast]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      discount: undefined,
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      form.setValue('image', file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    if (!location) {
        toast({ variant: 'destructive', title: 'Location Missing', description: 'Cannot submit offer without your location.' });
        setIsSubmitting(false);
        return;
    }
    // Mock submission
    console.log({ ...values, location });

    // In a real app, you would upload the image to Firebase Storage and then save the offer to Firestore.
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: 'Offer Submitted!',
      description: 'Your new deal has been successfully created.',
    });
    router.push('/');
    setIsSubmitting(false);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card>
          <CardHeader>
            <CardTitle>Offer Details</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 50% Off All Espresso Drinks" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Tell customers about this amazing deal..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="discount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Discount Percentage</FormLabel>
                  <FormControl>
                    <div className="relative">
                       <Input type="number" placeholder="50" {...field} />
                       <span className="absolute inset-y-0 right-4 flex items-center text-muted-foreground">%</span>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Offer Image</FormLabel>
                   <FormControl>
                    <Input type="file" accept="image/*" className="hidden" id="image-upload" onChange={handleImageChange} />
                  </FormControl>
                  <label htmlFor="image-upload" className="cursor-pointer">
                    <Card className={`border-dashed border-2 hover:border-primary/80 transition-colors ${imagePreview ? '' : 'p-8'}`}>
                        {imagePreview ? (
                            <div className="relative w-full h-48">
                                <Image src={imagePreview} alt="Preview" layout="fill" objectFit="contain" />
                            </div>
                        ) : (
                            <div className="text-center text-muted-foreground">
                                <ImagePlus className="mx-auto h-12 w-12" />
                                <p className="mt-2">Click to upload an image</p>
                            </div>
                        )}
                    </Card>
                   </label>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmitting ? 'Submitting...' : 'Submit Offer'}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
}
