import React, { useRef, useState } from "react";
import "./MoodSongs.css";

const MoodSongs = ({ Songs, currentMood }) => {
  const [isPlaying, setIsPlaying] = useState(null);
  const [isRepeat, setIsRepeat] = useState(null);
  const [progress, setProgress] = useState({});
  const [duration, setDuration] = useState({});
  const audioRefs = useRef([]);

  const handlePlayPause = (index) => {
    const currentAudio = audioRefs.current[index];

    if (!currentAudio) return;

    if (isPlaying === index) {
      currentAudio.pause();
      setIsPlaying(null);
    } else {
      audioRefs.current.forEach((audio, i) => {
        if (audio && i !== index) {
          audio.pause();
          audio.currentTime = 0;
        }
      });

      currentAudio.play();
      setIsPlaying(index);
    }
  };

  const handlePrev = (index) => {
    if (index > 0) {
      handlePlayPause(index - 1);
    }
  };

  const handleNext = (index) => {
    if (index < Songs.length - 1) {
      handlePlayPause(index + 1);
    }
  };

const handleRepeat = (index) => {
  const currentAudio = audioRefs.current[index];
  if (!currentAudio) return;

  const newLoopState = !currentAudio.loop;
  currentAudio.loop = newLoopState;

  if (newLoopState) {
    setIsRepeat(index);
  } else {
    setIsRepeat(null);
  }
};

  const handleTimeUpdate = (index) => {
    const currentAudio = audioRefs.current[index];
    if (!currentAudio) return;

    setProgress((prev) => ({
      ...prev,
      [index]: currentAudio.currentTime,
    }));
  };

  const handleLoadedMetadata = (index) => {
    const currentAudio = audioRefs.current[index];
    if (!currentAudio) return;

    setDuration((prev) => ({
      ...prev,
      [index]: currentAudio.duration,
    }));
  };

  const handleSeek = (e, index) => {
    const currentAudio = audioRefs.current[index];
    if (!currentAudio) return;

    currentAudio.currentTime = e.target.value;
    setProgress((prev) => ({
      ...prev,
      [index]: e.target.value,
    }));
  };

  const formatTime = (time) => {
    if (!time || isNaN(time)) return "00:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins < 10 ? "0" + mins : mins}:${secs < 10 ? "0" + secs : secs}`;
  };

  return (
    <div className="mood-songs">
      <div className="songs-header">
        <h2>Recommended Songs</h2>
        <div className="songs-mood-badge">
          {currentMood ? `${currentMood.toUpperCase()} SONGS` : "NO MOOD YET"}
        </div>
      </div>

      {Songs.length > 0 ? (
        Songs.map((song, index) => (
          <div className="song-row" key={song._id || index}>
            <div className="song-info">
              <h3>{song.title}</h3>
              <p>{song.artist}</p>
            </div>

            <div className="song-controls">
              <button onClick={() => handlePrev(index)}>
                <i className="ri-skip-back-fill"></i>
              </button>

              <button onClick={() => handlePlayPause(index)}>
                {isPlaying === index ? (
                  <i className="ri-pause-fill"></i>
                ) : (
                  <i className="ri-play-fill"></i>
                )}
              </button>

              <button onClick={() => handleNext(index)}>
                <i className="ri-skip-forward-fill"></i>
              </button>

              <button
                className={`repeat-btn ${isRepeat === index ? "active" : ""}`}
                onClick={() => handleRepeat(index)}
              >
              <i className="ri-repeat-line"></i>
              </button>
            </div>

            <div className="song-progress">
              <input
                type="range"
                min="0"
                max={duration[index] || 0}
                value={progress[index] || 0}
                onChange={(e) => handleSeek(e, index)}
              />
            </div>

            <div className="song-time">
              <span>{formatTime(progress[index])}</span> /{" "}
              <span>{formatTime(duration[index])}</span>
            </div>

            <audio
              ref={(el) => (audioRefs.current[index] = el)}
              src={song.audio}
              onTimeUpdate={() => handleTimeUpdate(index)}
              onLoadedMetadata={() => handleLoadedMetadata(index)}
              onEnded={() => setIsPlaying(null)}
            />
          </div>
        ))
      ) : (
        <p className="no-songs">No songs found for this mood.</p>
      )}
    </div>
  );
};

export default MoodSongs;