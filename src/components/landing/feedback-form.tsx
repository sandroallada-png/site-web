'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Star, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { submitFeedbackAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import type { User } from '@/firebase';

const feedbackSchema = z.object({
  rating: z.number().min(1, { message: "Veuillez sélectionner une note." }),
  comment: z.string().min(10, "Le commentaire doit faire au moins 10 caractères."),
});

type FeedbackFormValues = z.infer<typeof feedbackSchema>;

type FeedbackFormProps = {
  user: User;
  onSubmitted: () => void;
};

export function FeedbackForm({ user, onSubmitted }: FeedbackFormProps) {
  const [hoverRating, setHoverRating] = useState(0);
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      rating: 0,
      comment: '',
    },
  });

  const rating = form.watch('rating');

  const onSubmit = async (values: FeedbackFormValues) => {
    setIsSubmitting(true);
    const formData = new FormData();
    formData.append('rating', values.rating.toString());
    formData.append('comment', values.comment);
    formData.append('userId', user.uid);
    formData.append('userName', user.displayName || 'Utilisateur anonyme');

    const result = await submitFeedbackAction(formData);

    if (result.success) {
      toast({
        title: "Merci pour votre avis !",
        description: "Votre contribution nous est précieuse.",
      });
      onSubmitted();
    } else {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: result.errors?._form?.[0] || "Une erreur est survenue.",
      });
    }
    setIsSubmitting(false);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="rating"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Note</FormLabel>
              <FormControl>
                <div 
                    className="flex items-center gap-1"
                    onMouseLeave={() => setHoverRating(0)}
                >
                  {[...Array(5)].map((_, index) => {
                    const starValue = index + 1;
                    return (
                        <Star
                            key={starValue}
                            className={cn(
                                'h-8 w-8 cursor-pointer transition-colors',
                                (hoverRating || rating) >= starValue
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-muted-foreground/30'
                            )}
                            onClick={() => form.setValue('rating', starValue, { shouldValidate: true })}
                            onMouseEnter={() => setHoverRating(starValue)}
                        />
                    );
                  })}
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="comment"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Commentaire</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Dites-nous ce que vous pensez..."
                  {...field}
                  rows={4}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Envoi en cours...
            </>
          ) : (
            'Envoyer mon avis'
          )}
        </Button>
      </form>
    </Form>
  );
}
