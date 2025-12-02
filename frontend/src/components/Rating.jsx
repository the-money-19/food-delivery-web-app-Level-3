// frontend/src/components/Rating.jsx

import React from 'react';

const Rating = ({ value, text, color = '#f8e825' }) => {
  return (
    <div className='rating'>
      {/* Loop 5 times for 5 stars */}
      {[1, 2, 3, 4, 5].map((index) => (
        <span key={index}>
          <i
            style={{ color }}
            className={
              value >= index
                ? 'fas fa-star' // Full star
                : value >= index - 0.5
                ? 'fas fa-star-half-alt' // Half star
                : 'far fa-star' // Empty star
            }
          ></i>
        </span>
      ))}
      {/* Optional: Display review text */}
      <span className='rating-text'>{text && text}</span>
    </div>
  );
};

export default Rating;