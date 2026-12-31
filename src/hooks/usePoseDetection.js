import { useEffect, useRef, useState, useCallback } from "react";

export const POSE_STATUS = {
  IDLE: "idle",
  LOADING: "loading",
  READY: "ready",
  ACTIVE: "active",
  NO_PERSON: "no_person",
  ERROR: "error",
  UNSUPPORTED: "unsupported",
};

export const STATUS_LABELS = {
  [POSE_STATUS.IDLE]: "Սպասում",
  [POSE_STATUS.LOADING]: "Մոդուլի ներբեռնում...",
  [POSE_STATUS.READY]: "Խցիկը աշխատում է",
  [POSE_STATUS.ACTIVE]: "Օգտագործողը հայտնաբերվել է",
  [POSE_STATUS.NO_PERSON]: "Օգտագործողը չի հայտնաբերվել",
  [POSE_STATUS.ERROR]: "Տեսախցիկի սխալ",
  [POSE_STATUS.UNSUPPORTED]: "Տեսախցիկը հասանելի չէ",
};

export function usePoseDetection({ videoRef, enabled = true }) {
  const [status, setStatus] = useState(POSE_STATUS.IDLE);
  const [landmarks, setLandmarks] = useState(null);
  const [fps, setFps] = useState(0);
  const [cameraError, setCameraError] = useState(null);

  const poseLandmarkerRef = useRef(null);
  const animFrameRef = useRef(null);
  const streamRef = useRef(null);
  const lastFrameTimeRef = useRef(0);
  const fpsCounterRef = useRef({ frames: 0, lastTime: performance.now() });
  const mountedRef = useRef(true);

  const init = useCallback(async () => {
    if (!enabled) return;
    setStatus(POSE_STATUS.LOADING);
    setCameraError(null);

    let stream;
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        setStatus(POSE_STATUS.UNSUPPORTED);
        setCameraError("Ձեր բրաուզերը չի աջակցում տեսախցիկի մուտքը.");
        return;
      }

      stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: "user",
        },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
    } catch (err) {
      if (!mountedRef.current) return;
      const msg =
        err.name === "NotAllowedError"
          ? "Թույլատրել վեբ-կայքին մուտք դեպի տեսախցիկը և փորձել կրկին."
          : err.name === "NotFoundError"
            ? "Տեսախցիկը չի գտնվել. միացրեք վեբ խցիկը և փորձեք կրկին."
            : `Տեսախցիկի սխալը՝ ${err.message}`;
      setCameraError(msg);
      setStatus(POSE_STATUS.ERROR);
      return;
    }

    try {
      const { PoseLandmarker, FilesetResolver } =
        await import("@mediapipe/tasks-vision");
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm",
      );
      const poseLandmarker = await PoseLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
          delegate: "GPU",
        },
        runningMode: "VIDEO",
        numPoses: 1,
        minPoseDetectionConfidence: 0.5,
        minPosePresenceConfidence: 0.5,
        minTrackingConfidence: 0.5,
      });
      if (!mountedRef.current) {
        poseLandmarker.close();
        return;
      }
      poseLandmarkerRef.current = poseLandmarker;
      setStatus(POSE_STATUS.READY);
      startDetectionLoop();
    } catch (err) {
      console.error("MediaPipe pose model failed to initialize:", err);
      if (mountedRef.current) {
        const message =
          err?.message ||
          "Не удалось загрузить модель распознавания. Проверьте подключение к интернету и попробуйте снова.";
        setCameraError(`Ошибка загрузки модели: ${message}`);
        setStatus(POSE_STATUS.ERROR);
        setLandmarks(null);
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => track.stop());
          streamRef.current = null;
        }
        if (videoRef.current) videoRef.current.srcObject = null;
      }
    }
  }, [enabled, videoRef]);

  function startDetectionLoop() {
    const detect = (timestamp) => {
      if (!mountedRef.current) return;
      const video = videoRef.current;
      const landmarker = poseLandmarkerRef.current;

      if (!video || video.readyState < 2 || !landmarker) {
        animFrameRef.current = requestAnimationFrame(detect);
        return;
      }

      if (timestamp - lastFrameTimeRef.current < 33) {
        animFrameRef.current = requestAnimationFrame(detect);
        return;
      }
      lastFrameTimeRef.current = timestamp;

      try {
        const results = landmarker.detectForVideo(video, timestamp);
        if (results?.landmarks?.length > 0) {
          setLandmarks(results.landmarks[0]);
          setStatus(POSE_STATUS.ACTIVE);
        } else {
          setLandmarks(null);
          setStatus(POSE_STATUS.NO_PERSON);
        }
      } catch {}

      const fc = fpsCounterRef.current;
      fc.frames++;
      const elapsed = timestamp - fc.lastTime;
      if (elapsed >= 1000) {
        setFps(Math.round((fc.frames * 1000) / elapsed));
        fc.frames = 0;
        fc.lastTime = timestamp;
      }

      animFrameRef.current = requestAnimationFrame(detect);
    };
    animFrameRef.current = requestAnimationFrame(detect);
  }

  const stop = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (poseLandmarkerRef.current) {
      try {
        poseLandmarkerRef.current.close();
      } catch {}
      poseLandmarkerRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    setLandmarks(null);
    setStatus(POSE_STATUS.IDLE);
  }, [videoRef]);

  useEffect(() => {
    mountedRef.current = true;
    if (enabled) init();
    return () => {
      mountedRef.current = false;
      stop();
    };
  }, [enabled]);

  return { status, landmarks, fps, cameraError, restart: init, stop };
}
