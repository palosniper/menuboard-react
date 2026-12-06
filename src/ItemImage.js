import React from 'react';

// Shows the item photo, or the first letter of the name when there is no image.
const ItemImage = ({ imageUrl, name, small }) => {
  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={name}
        referrerPolicy="no-referrer"
        className="item-image"
      />
    );
  }

  const letter = name ? name.charAt(0).toUpperCase() : '?';
  return (
    <div
      className={'item-placeholder' + (small ? ' item-placeholder-small' : '')}
      aria-label={name}
    >
      {letter}
    </div>
  );
};

export default ItemImage;
