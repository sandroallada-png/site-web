import type { Timestamp } from 'firebase/firestore';

export type CarouselItem = {
    id: string;
    imageUrl: string;
    title?: string;
    link?: string;
    imageHint?: string;
};
  
export type Feedback = {
    id: string;
    userName: string;
    rating: number;
    comment: string;
    createdAt: Timestamp;
};

export type Message = {
  id: number;
  sender: 'user' | 'ai';
  text: string;
};

export type Promotion = {
    id: string;
    title: string;
    imageUrl: string;
    link: string;
    isActive: boolean;
};

export type Publication = {
    id: string;
    title: string;
    description: string;
    imageUrl: string;
    price?: string;
    category: 'recipe' | 'guide';
    status: 'pending' | 'approved' | 'rejected';
    userId: string;
    createdAt: Timestamp;
};
    
