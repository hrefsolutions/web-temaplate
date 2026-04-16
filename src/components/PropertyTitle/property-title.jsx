import React from 'react';

const PropertyTitle = ({ property }) => (
  <div className="mt-10 text-left">
    <h3>{property.name}</h3>
    <p>{property.extras.capacity} huéspedes - {property.extras.bedrooms} habitaciones - {property.extras.bathroom} baños </p>
  </div>
);

export default PropertyTitle;
