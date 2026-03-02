export interface CarouselItem {
  id: number;
  name: string;
  image: string;
  statement: string;
  quoteAuthor: string;
  x: number;
  y: number;
}

export interface OrbitalCarouselProps {
  items: CarouselItem[];
  autoPlayInterval?: number;
  progressStepMs?: number;
}
