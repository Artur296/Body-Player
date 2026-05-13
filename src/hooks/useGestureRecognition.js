import { useState, useRef, useEffect, useCallback } from "react";
import { detectGesture, GESTURES } from "../utils/gestureLogic";

const GESTURE_STABILITY_FRAMES = 3;

export function useGestureRecognition(landmarks) {
  const [gesture, setGesture] = useState(GESTURES.NONE);
  const [confidence, setConfidence] = useState(0);

  const bufferRef = useRef([]);
  const prevGestureRef = useRef(GESTURES.NONE);

  useEffect(() => {
    const raw = detectGesture(landmarks);

    bufferRef.current.push(raw);
    if (bufferRef.current.length > GESTURE_STABILITY_FRAMES) {
      bufferRef.current.shift();
    }

    const counts = {};
    for (const g of bufferRef.current) {
      counts[g] = (counts[g] || 0) + 1;
    }
    const dominant = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    const dominantGesture = dominant ? dominant[0] : GESTURES.NONE;
    const conf = dominant
      ? Math.round((dominant[1] / GESTURE_STABILITY_FRAMES) * 100)
      : 0;

    if (dominantGesture !== prevGestureRef.current) {
      prevGestureRef.current = dominantGesture;
      setGesture(dominantGesture);
      setConfidence(conf);
    } else {
      setConfidence(conf);
    }
  }, [landmarks]);

  return { gesture, confidence };
}
