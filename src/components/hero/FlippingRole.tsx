"use client";

import { useEffect, useState } from "react";

// Edit this list to change the portfolio specialties and their display order.
const roles = [
  "Visual Designer",
  "Video Editor",
  "Motion Designer",
  "Graphic Designer",
];

/** Changing the key restarts the CSS flip each time a new role appears. */
export default function FlippingRole() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((currentIndex) => (currentIndex + 1) % roles.length);
    }, 3000);

    // Clear the timer when this component unmounts, including during hot reload.
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="role-space">
      {/* Measure every label in the same grid cell without displaying duplicates. */}
      {roles.map((role) => (
        <span key={role} className="role-sizer" aria-hidden="true">
          {role}
        </span>
      ))}
      <span key={roleIndex} className="role">
        {roles[roleIndex]}
      </span>
    </span>
  );
}
