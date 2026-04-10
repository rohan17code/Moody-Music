import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import axios from "axios";
import "./FacialExpression.css";
import MoodSongs from "./MoodSongs";

const FacialExpression = () => {
  const videoRef = useRef(null);

  const [songs, setSongs] = useState([]);
  const [currentMood, setCurrentMood] = useState("");
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    startVideo();
    loadModels();
  }, []);

  const startVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.log("Camera error:", error);
    }
  };

  const loadModels = async () => {
    try {
      await faceapi.nets.tinyFaceDetector.loadFromUri(
        "/models/tiny_face_detector"
      );
      await faceapi.nets.faceExpressionNet.loadFromUri(
        "/models/face_expression_model"
      );

      console.log("Models Loaded");
      setModelsLoaded(true);
    } catch (error) {
      console.log("Model loading error:", error);
    }
  };

  const detectMood = async () => {
    try {
      if (!modelsLoaded) {
        console.log("Models not loaded yet");
        return;
      }

      const detections = await faceapi
        .detectAllFaces(
          videoRef.current,
          new faceapi.TinyFaceDetectorOptions()
        )
        .withFaceExpressions();

      if (!detections || detections.length === 0) {
        console.log("No face detected");
        return;
      }

      const expressions = detections[0].expressions;
      let maxValue = 0;
      let detectedMood = "";

      for (let mood in expressions) {
        if (expressions[mood] > maxValue) {
          maxValue = expressions[mood];
          detectedMood = mood;
        }
      }

      console.log("Detected Mood:", detectedMood);

      setCurrentMood(detectedMood);

      const res = await axios.get(
        `http://localhost:3000/songs?mood=${detectedMood}`
      );

      setSongs(res.data.songs);
    } catch (error) {
      console.log("Error detecting mood or fetching songs:", error);
    }
  };

  return (
    <div className="facial-expression-container">
      <div className="top-section">
        <div className="video-box">
          <video ref={videoRef} autoPlay muted playsInline />
        </div>

        <div className="detect-btn-box">
        <button
        className={`detect-btn ${isPressed ? "pressed" : ""}`}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => setIsPressed(false)}
        onClick={detectMood}
        disabled={!modelsLoaded}
        >
        {modelsLoaded ? "Detect Mood" : "Loading Models..."}
        </button>
        </div>

        <div className="mood-display">
          <h2>Now Playing Mood</h2>
          <p>{currentMood ? currentMood.toUpperCase() : "NOT DETECTED YET"}</p>
        </div>

        <div className="title-box">
          <i className="ri-music-2-fill"></i>
          <h1>MOODY MUSIC</h1>
        </div>
      </div>

      <MoodSongs Songs={songs} currentMood={currentMood} />
    </div>
  );
};

export default FacialExpression;