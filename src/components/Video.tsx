import React from 'react';
import PropTypes from 'prop-types';

interface VideoProps {
  src: string;
  poster?: string;
  className?: string;
}

const Video: React.FC<VideoProps> = ({ src, poster, className }) => {
  return (
    <video
      className={`responsive ${className}`}
      controls
      poster={poster}
      aria-label="Video player"
    >
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
};

Video.propTypes = {
  src: PropTypes.string.isRequired,
  poster: PropTypes.string,
  className: PropTypes.string,
};

export default Video;
