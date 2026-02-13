import React from 'react';
import './BackgroundVideo.css';

const BackgroundVideo = () => {
    return (
        <div className="background-container">
            {/* 
         Placeholder for actual video.
         Uncomment and replace src with your video file.
       */}
            {/* 
      <video autoPlay loop muted className="bg-video">
        <source src="/assets/futuristic-bg.mp4" type="video/mp4" />
      </video> 
      */}

            {/* CSS-based animated background for immediate visual impact */}
            <div className="bg-animation">
                <div className="gradient-sphere one"></div>
                <div className="gradient-sphere two"></div>
                <div className="grid-overlay"></div>
            </div>

            {/* Dark overlay for readability */}
            <div className="video-overlay"></div>
        </div>
    );
};

export default BackgroundVideo;
