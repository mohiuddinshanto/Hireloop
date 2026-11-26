import React from "react";
import StatCard from "./StatCard";

export default function DashboardStats({ data = [] }) {
  if (!data || data.length === 0) {
    return (
      <div className="w-full text-center py-6 text-neutral-500 text-sm">
        No stats available.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
      {data.map((item, index) => (
        <StatCard
          key={item.id || index}
          title={item.label}
          value={item.value}
          icon={item.icon}
        />
      ))}
    </div>
  );
}