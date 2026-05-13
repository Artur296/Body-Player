import { useEffect, useRef } from "react";
import { drawPoseSkeleton } from "../utils/gestureLogic";

export default function PoseOverlay({
  landmarks,
  gesture,
  videoWidth = 640,
  videoHeight = 480,
  visible = true,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    if (!visible || !landmarks) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    drawPoseSkeleton(ctx, landmarks, videoWidth, videoHeight, gesture);
  }, [landmarks, gesture, videoWidth, videoHeight, visible]);

  return (
    <canvas
      ref={canvasRef}
      width={videoWidth}
      height={videoHeight}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}
