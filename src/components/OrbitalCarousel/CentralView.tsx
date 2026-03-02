import React from "react";
import type { CarouselItem } from "./types";

interface CentralViewProps {
  item: CarouselItem;
}

const CentralView: React.FC<CentralViewProps> = ({ item }) => {
  return (
    <div className="central-avatar-container">
      <img
        key={item.id}
        src={item.image}
        alt={item.name}
        className="central-avatar-img"
      />
    </div>
  );
};

export default CentralView;
