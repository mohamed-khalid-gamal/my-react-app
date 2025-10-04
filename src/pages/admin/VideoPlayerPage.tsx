/**
 * Video Player Page
 * Displays videos with a proper video player interface
 */

import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AdminLayout } from '../../components/AdminLayout';

interface VideoPlayerPageProps {}

export const VideoPlayerPage: React.FC<VideoPlayerPageProps> = () => {
  const { videoUrl } = useParams<{ videoUrl: string }>();
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  // Decode the video URL from the URL parameter
  const decodedVideoUrl = videoUrl ? decodeURIComponent(videoUrl) : '';

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
      setIsLoading(false);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;

    const newTime = parseFloat(e.target.value);
    video.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;

    const newVolume = parseFloat(e.target.value);
    video.volume = newVolume;
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isMuted) {
      video.volume = volume;
      setIsMuted(false);
    } else {
      video.volume = 0;
      setIsMuted(true);
    }
  };

  const changePlaybackRate = (rate: number) => {
    const video = videoRef.current;
    if (!video) return;

    video.playbackRate = rate;
    setPlaybackRate(rate);
  };

  const toggleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;

    if (!isFullscreen) {
      if (video.requestFullscreen) {
        video.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
    setIsFullscreen(!isFullscreen);
  };

  const formatTime = (time: number): string => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleMouseMove = () => {
    setShowControls(true);
    // Hide controls after 3 seconds of no mouse movement
    setTimeout(() => setShowControls(false), 3000);
  };

  if (!decodedVideoUrl) {
    return (
      <AdminLayout title="Video Player" subtitle="Video not found">
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '400px',
          color: '#ffffff',
          textAlign: 'center'
        }}>
          <div>
            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>❌</div>
            <h2 style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.5rem',
              fontWeight: '600',
              marginBottom: '10px',
              color: '#ef4444'
            }}>
              Video Not Found
            </h2>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '1rem',
              color: '#cccccc',
              marginBottom: '20px'
            }}>
              The requested video could not be found or loaded.
            </p>
            <button
              onClick={() => navigate('/admin/media')}
              style={{
                background: 'var(--gradient-primary)',
                color: '#000000',
                border: 'none',
                borderRadius: '8px',
                padding: '12px 24px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontFamily: "'Inter', sans-serif"
              }}
            >
              Back to Media
            </button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Video Player" subtitle="Watch your uploaded video">
      <div style={{ color: '#ffffff' }}>
        {/* Header */}
        <div style={{
          marginBottom: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h2 style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.5rem',
              fontWeight: '600',
              margin: '0 0 5px 0'
            }}>
              Video Player
            </h2>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.9rem',
              color: '#cccccc',
              margin: '0',
              wordBreak: 'break-all'
            }}>
              {decodedVideoUrl.split('/').pop()}
            </p>
          </div>
          <button
            onClick={() => navigate('/admin/media')}
            style={{
              background: 'var(--black-600)',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '8px',
              padding: '10px 20px',
              fontSize: '0.9rem',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              fontFamily: "'Inter', sans-serif"
            }}
          >
            ← Back to Media
          </button>
        </div>

        {/* Video Player */}
        <div style={{
          background: '#000000',
          borderRadius: '12px',
          overflow: 'hidden',
          position: 'relative',
          aspectRatio: '16/9',
          maxHeight: '70vh'
        }}>
          {isLoading && (
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              color: '#ffffff',
              textAlign: 'center',
              zIndex: 10
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                border: '3px solid rgba(255, 255, 255, 0.3)',
                borderTop: '3px solid #ffffff',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 20px'
              }}></div>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '1rem',
                color: '#cccccc'
              }}>
                Loading video...
              </p>
            </div>
          )}

          <video
            ref={videoRef}
            src={decodedVideoUrl}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              cursor: 'pointer'
            }}
            onClick={togglePlay}
            onMouseMove={handleMouseMove}
            onLoadStart={() => setIsLoading(true)}
            onCanPlay={() => setIsLoading(false)}
            onError={() => setIsLoading(false)}
          />

          {/* Custom Controls */}
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.8))',
            padding: '20px',
            opacity: showControls ? 1 : 0,
            transition: 'opacity 0.3s ease',
            pointerEvents: showControls ? 'auto' : 'none'
          }}>
            {/* Progress Bar */}
            <div style={{ marginBottom: '15px' }}>
              <input
                type="range"
                min="0"
                max={duration || 0}
                value={currentTime}
                onChange={handleSeek}
                style={{
                  width: '100%',
                  height: '6px',
                  background: 'rgba(255, 255, 255, 0.3)',
                  borderRadius: '3px',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              />
            </div>

            {/* Control Buttons */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '15px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                {/* Play/Pause */}
                <button
                  onClick={togglePlay}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#ffffff',
                    fontSize: '1.5rem',
                    cursor: 'pointer',
                    padding: '5px'
                  }}
                >
                  {isPlaying ? '⏸️' : '▶️'}
                </button>

                {/* Time Display */}
                <span style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.9rem',
                  color: '#ffffff',
                  minWidth: '80px'
                }}>
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>

                {/* Volume */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    onClick={toggleMute}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#ffffff',
                      fontSize: '1.2rem',
                      cursor: 'pointer',
                      padding: '5px'
                    }}
                  >
                    {isMuted ? '🔇' : '🔊'}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    style={{
                      width: '80px',
                      height: '4px',
                      background: 'rgba(255, 255, 255, 0.3)',
                      borderRadius: '2px',
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                {/* Playback Speed */}
                <select
                  value={playbackRate}
                  onChange={(e) => changePlaybackRate(parseFloat(e.target.value))}
                  style={{
                    background: 'rgba(0, 0, 0, 0.7)',
                    color: '#ffffff',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '4px',
                    padding: '5px 10px',
                    fontSize: '0.8rem',
                    fontFamily: "'Inter', sans-serif",
                    cursor: 'pointer'
                  }}
                >
                  <option value={0.5}>0.5x</option>
                  <option value={0.75}>0.75x</option>
                  <option value={1}>1x</option>
                  <option value={1.25}>1.25x</option>
                  <option value={1.5}>1.5x</option>
                  <option value={2}>2x</option>
                </select>

                {/* Fullscreen */}
                <button
                  onClick={toggleFullscreen}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#ffffff',
                    fontSize: '1.2rem',
                    cursor: 'pointer',
                    padding: '5px'
                  }}
                >
                  {isFullscreen ? '⤓' : '⤢'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Video Info */}
        <div style={{
          marginTop: '20px',
          background: 'var(--black-800)',
          borderRadius: '12px',
          padding: '20px',
          border: '1px solid rgba(255, 255, 255, 0.15)'
        }}>
          <h3 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '1.1rem',
            fontWeight: '600',
            margin: '0 0 15px 0',
            color: '#ffffff'
          }}>
            Video Information
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '15px'
          }}>
            <div>
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem',
                color: '#cccccc'
              }}>
                File Name:
              </span>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem',
                color: '#ffffff',
                fontWeight: '500',
                wordBreak: 'break-all'
              }}>
                {decodedVideoUrl.split('/').pop()}
              </div>
            </div>
            <div>
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem',
                color: '#cccccc'
              }}>
                Duration:
              </span>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem',
                color: '#ffffff',
                fontWeight: '500'
              }}>
                {formatTime(duration)}
              </div>
            </div>
            <div>
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem',
                color: '#cccccc'
              }}>
                Current Time:
              </span>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem',
                color: '#ffffff',
                fontWeight: '500'
              }}>
                {formatTime(currentTime)}
              </div>
            </div>
            <div>
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem',
                color: '#cccccc'
              }}>
                Playback Rate:
              </span>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem',
                color: '#ffffff',
                fontWeight: '500'
              }}>
                {playbackRate}x
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        input[type="range"]::-webkit-slider-thumb {
          appearance: none;
          width: 16px;
          height: 16px;
          background: #ffffff;
          border-radius: 50%;
          cursor: pointer;
        }
        
        input[type="range"]::-moz-range-thumb {
          width: 16px;
          height: 16px;
          background: #ffffff;
          border-radius: 50%;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </AdminLayout>
  );
};
