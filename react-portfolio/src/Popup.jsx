import React, { useEffect } from 'react';

const Popup = ({ content, onClose }) => {
  // Close popup when clicking outside content
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (event.target.classList.contains('popup-overlay')) {
        onClose();
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [onClose]);

  // Close popup with Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <button className="close-btn" onClick={onClose}>&times;</button>
        {content.type === 'video' ? (
          <video controls className="popup-media">
            <source src={content.src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <img src={content.src} alt="Project" className="popup-media" />
        )}
        <p className="popup-description">{content.description}</p>
      </div>
    </div>
  );
};

export default Popup;
