'use server';

import { nutritionAssistant } from '@/ai/flows/ai-nutrition-assistant';
import { z } from 'zod';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { getApps, initializeApp } from 'firebase/app';
import { firebaseConfig } from '@/firebase/config';

// Initialize Firebase if not already initialized
if (getApps().length === 0) {
  try {
    initializeApp(firebaseConfig);
  } catch (error) {
    console.error("Firebase initialization error:", error);
  }
}
const db = getFirestore();

export async function chatAction(input: { message: string }) {
  const { message } = input;
  if (!message) {
    throw new Error('Message is required');
  }
  
  try {
    const response = await nutritionAssistant({ message });
    return response;
  } catch (error) {
    console.error("AI action failed:", error);
    return "Désolé, une erreur s'est produite. Veuillez réessayer.";
  }
}

const feedbackSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().min(10, "Le commentaire doit contenir au moins 10 caractères."),
  userId: z.string(),
  userName: z.string(),
});

export async function submitFeedbackAction(formData: FormData) {
  const rawData = {
    rating: Number(formData.get('rating')),
    comment: formData.get('comment'),
    userId: formData.get('userId'),
    userName: formData.get('userName'),
  };

  const validatedFields = feedbackSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    await addDoc(collection(db, 'feedbacks'), {
      ...validatedFields.data,
      createdAt: serverTimestamp(),
    });
    return { success: true };
  } catch (error) {
    console.error('Error submitting feedback:', error);
    return {
      success: false,
      errors: {
        _form: ["Une erreur est survenue lors de l'envoi de votre avis. Veuillez réessayer."],
      },
    };
  }
}
