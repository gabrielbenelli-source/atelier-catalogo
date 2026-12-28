export interface ServiceItem {
  id: string;
  name: string;
  price: number;
  category: string;
  tag: string;
  description?: string;
}

export interface CartEntry {
  item: ServiceItem;
  qty: number;
}

export interface FaqItem {
  question: string;
  answer: string;
  isOpen: boolean;
}