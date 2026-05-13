import { useRef, useState, useEffect } from "react";
import { usePoseDetection, POSE_STATUS } from "../hooks/usePoseDetection";
import { useGestureRecognition } from "../hooks/useGestureRecognition";
import PoseOverlay from "./PoseOverlay";
import GestureStatus from "./GestureStatus";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function CameraView({
  onGestureChange,
  showSkeleton = true,
  compact = false,
}) {
  const videoRef = useRef(null);
  const [skeletonOn, setSkeletonOn] = useState(showSkeleton);

  const { status, landmarks, fps, cameraError, restart } = usePoseDetection({
    videoRef,
    enabled: true,
  });
  const { gesture, confidence } = useGestureRecognition(landmarks);

  const onGestureChangeRef = useRef(onGestureChange);
  onGestureChangeRef.current = onGestureChange;

  useEffect(() => {
    if (onGestureChangeRef.current) {
      onGestureChangeRef.current(gesture, confidence);
    }
  }, [gesture, confidence]);

  const isError =
    status === POSE_STATUS.ERROR || status === POSE_STATUS.UNSUPPORTED;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <div
        style={{
          position: "relative",
          borderRadius: 16,
          overflow: "hidden",
          background: "#0a0a0f",
          border: `1px solid rgba(99,102,241,${isError ? 0 : 0.2})`,
          aspectRatio: "4/3",
          width: "100%",
          maxWidth: compact ? 360 : 640,
        }}
      >
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: "scaleX(-1)",
            display: isError ? "none" : "block",
          }}
        />

        {!isError && (
          <PoseOverlay
            landmarks={landmarks}
            gesture={gesture}
            videoWidth={640}
            videoHeight={480}
            visible={skeletonOn}
          />
        )}

        {isError && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "16px",
              padding: "24px",
              textAlign: "center",
            }}
          >
            <AlertCircle size={48} color="#ef4444" />
            <div
              style={{ color: "#e2e8f0", fontSize: "0.95rem", maxWidth: 320 }}
            >
              {cameraError || "Չհաջողվեց միանալ տեսախցիկին"}
            </div>
            <button
              className="btn-primary"
              onClick={restart}
              style={{ gap: "8px", fontSize: "0.875rem" }}
            >
              <RefreshCw size={16} /> Փնտրել կրկին
            </button>
          </div>
        )}

        {status === POSE_STATUS.LOADING && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(10,10,15,0.7)",
            }}
          >
            <div style={{ textAlign: "center", color: "#94a3b8" }}>
              <div style={{ fontSize: "2rem", marginBottom: "12px" }}>🤖</div>
              <div>AI մոդելի բեռնում...</div>
              <div
                style={{
                  fontSize: "0.8rem",
                  color: "#6b7280",
                  marginTop: "4px",
                }}
              >
                Առաջին միացումը կարող է տևել երկար, խնդրում եմ սպասեք
              </div>
            </div>
          </div>
        )}

        <div style={{ position: "absolute", top: 10, left: 10, right: 10 }}>
          <GestureStatus
            status={status}
            gesture={gesture}
            confidence={confidence}
            fps={fps}
            compact
          />
        </div>

        {!isError && (
          <button
            onClick={() => setSkeletonOn((v) => !v)}
            style={{
              position: "absolute",
              bottom: 10,
              right: 10,
              background: skeletonOn
                ? "rgba(99,102,241,0.8)"
                : "rgba(0,0,0,0.6)",
              border: "1px solid rgba(99,102,241,0.4)",
              borderRadius: 8,
              color: "white",
              padding: "5px 10px",
              fontSize: "0.75rem",
              cursor: "pointer",
            }}
          >
            {skeletonOn ? "Կմախք: Միացված" : "Կմախք: Անջատված"}
          </button>
        )}
      </div>

      {!compact && (
        <GestureStatus
          status={status}
          gesture={gesture}
          confidence={confidence}
          fps={fps}
        />
      )}
    </div>
  );
}
