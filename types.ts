import React from 'react';

export interface Project {
  id: string;
  title: string;
  location: string;
  image: string;
  status: 'Planned' | 'Under Construction' | 'Completed';
  category: string;
}

export interface Amenity {
  title: string;
  description: string;
  image: string;
}

export interface InvestmentStat {
  label: string;
  value: string;
  icon: React.ElementType;
}