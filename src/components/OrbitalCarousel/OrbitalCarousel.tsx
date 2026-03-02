import React from "react";
import "./OrbitalCarousel.css";
import type { OrbitalCarouselProps } from "./types";
import { useCarousel } from "./useCarousel";
import OrbitAvatar from "./OrbitAvatar";
import CentralView from "./CentralView";
import TestimonialSection from "./TestimonialSection";

const OrbitalCarousel: React.FC<OrbitalCarouselProps> = ({
  items,
  autoPlayInterval = 5000,
  progressStepMs = 50,
}) => {
  const { activeIndex, progress, goToIndex } = useCarousel({
    itemCount: items.length,
    interval: autoPlayInterval,
    stepMs: progressStepMs,
  });

  const activeProfile = items[activeIndex];

  if (!items.length) return null;

  return (
    <div className="orbital-container">
      <div className="carousel-layout">
        <div className="carousel-visual">
          {/* Orbits Background */}
          <div className="orbit-arc orbit-arc-1"></div>
          <div className="orbit-arc orbit-arc-2"></div>
          <div className="orbit-arc orbit-arc-3"></div>
          <div className="orbit-arc orbit-arc-4"></div>

          {/* Central Decoration Circle */}
          <div className="central-circle-bg"></div>

          {/* Central Content (Image) */}
          <CentralView item={activeProfile} />

          {/* Avatars on Orbits */}
          {items.map((profile, index) => (
            <OrbitAvatar
              key={profile.id}
              item={profile}
              isActive={index === activeIndex}
              progress={progress}
              onClick={() => goToIndex(index)}
            />
          ))}
        </div>

        {/* Statement Section */}
        <TestimonialSection item={activeProfile} />
      </div>
    </div>
  );
};

export default OrbitalCarousel;
