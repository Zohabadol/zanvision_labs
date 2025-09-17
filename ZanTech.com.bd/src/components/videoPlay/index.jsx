// components/VideoModal.js
import React from 'react';
import YouTube from 'react-youtube';

const VideoModal = ({ isOpen, onClose, videoId }) => {
  if (!isOpen) return null;

  return (
    <div  onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75">
      <div className="relative w-full max-w-2xl p-4  rounded-md">
        <button aria-label='submit'
          className="absolute top-2 right-2 text-xl font-bold text-primary"
          onClick={onClose}
        >
          &times;
        </button>
        <YouTube videoId={videoId} opts={{ width: '100%', height: '360px', playerVars: {
              autoplay: 1, // Enable autoplay
            }, } } />
      </div>

    </div>
  );
};

export default VideoModal;
