import React from "react";
import type { CarouselItem } from "./types";

interface TestimonialSectionProps {
  item: CarouselItem;
}

const TestimonialSection: React.FC<TestimonialSectionProps> = ({ item }) => {
  return (
    <div className="statement-section" key={`text-${item.id}`}>
      <div className="quote-icon-wrapper">
        <svg
          width="40"
          height="40"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            className="quote-icon-path"
            d="M12 36H16L19 30V22H11V30H15L12 36ZM27 36H31L34 30V22H26V30H30L27 36Z"
          />
        </svg>
      </div>
      <p className="statement-text">{item.statement}</p>
      <div className="author-meta">
        <span className="author-name">{item.name}</span>
        <span className="author-title">{item.quoteAuthor}</span>
      </div>
    </div>
  );
};

export default TestimonialSection;
