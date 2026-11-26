import React from "react";
import { Card } from "@heroui/react";

export default function StatCard({ title, value, icon: Icon, className = "" }) {
  return (
    <Card 
      // HeroUI v3 utilizes Tailwind utility classes for configurations like borders, radiuses, and backgrounds
      className={`border border-neutral-800 bg-[#121212]/60 backdrop-blur-md rounded-2xl p-4 transition-all hover:border-neutral-700 hover:bg-[#121212]/90 shadow-none ${className}`}
    >
      {/* v3 Component Rename: CardBody is now Card.Content */}
      <Card.Content className="flex flex-col gap-4 p-2">
        {/* Icon Wrapper */}
        {Icon && (
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-neutral-800 text-neutral-400">
            <Icon size={20} strokeWidth={1.5} />
          </div>
        )}

        {/* Content Structure using v3 Typography/Labels */}
        <div className="space-y-1">
          <p className="text-sm font-medium text-neutral-400 tracking-wide">
            {title}
          </p>
          <h3 className="text-3xl font-bold text-white tracking-tight">
            {value}
          </h3>
        </div>
      </Card.Content>
    </Card>
  );
}