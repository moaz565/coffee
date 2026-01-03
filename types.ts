
export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  category: 'Coffee' | 'Tea' | 'Pastry';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface ScrollStep {
  title: string;
  description: string;
  start: number; // Percent of scroll
  end: number;
}
