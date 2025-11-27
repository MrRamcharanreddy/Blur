import React, { createContext, useContext, useState } from 'react';

const RadiusContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useRadius = () => useContext(RadiusContext);

export const RadiusProvider = ({ children }) => {
  // Radius in meters: 500, 1000, 3000, 5000, 10000 (premium), 'global'
  const [radius, setRadius] = useState(() => {
    return parseInt(localStorage.getItem('echo_radius')) || 1000;
  });

  const updateRadius = newRadius => {
    setRadius(newRadius);
    localStorage.setItem('echo_radius', newRadius);
  };

  return (
    <RadiusContext.Provider value={{ radius, setRadius: updateRadius }}>
      {children}
    </RadiusContext.Provider>
  );
};
