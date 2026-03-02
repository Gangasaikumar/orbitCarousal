import React from "react";
import type { CarouselItem } from "./types";

interface OrbitAvatarProps {
  item: CarouselItem;
  isActive: boolean;
  progress: number;
  onClick: () => void;
}

const OrbitAvatar: React.FC<OrbitAvatarProps> = ({
  item,
  isActive,
  progress,
  onClick,
}) => {
  const radius = 22.5;
  const circumference = 2 * Math.PI * radius;

  return (
    <div
      className={`avatar-orbit-item ${isActive ? "active" : ""}`}
      style={{
        left: `calc(50% + ${item.x}px)`,
        top: `calc(50% + ${item.y}px)`,
      }}
      onClick={onClick}
    >
      {isActive && (
        <svg className="progress-svg" viewBox="0 0 48 48">
          <circle
            cx="24"
            cy="24"
            r={radius}
            className="progress-circle"
            style={{
              strokeDasharray: circumference,
              strokeDashoffset:
                circumference - (circumference * progress) / 100,
            }}
          />
        </svg>
      )}
      <div className="avatar-inner">
        <img
          src={item.image}
          alt={item.name}
          className={`avatar-img ${!isActive ? "grayscale" : ""}`}
        />
      </div>
    </div>
  );
};

export default OrbitAvatar;
