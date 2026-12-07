import React from 'react';

export default function TechTag({ name, className = '' }) {
  return (
    <span className={`tag-badge cursor-default ${className}`}>
      {name}
    </span>
  );
}
