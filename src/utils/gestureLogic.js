









export const THRESHOLDS = {
  
  
  WRIST_ABOVE_SHOULDER: 0.04,

  
  
  LEAN_THRESHOLD: 0.04,

  
  SQUAT_THRESHOLD_Y: 0.22,

  
  MIN_VISIBILITY: 0.4,
};




export const GESTURES = {
  NONE: "none",
  LEFT: "lean_left",
  RIGHT: "lean_right",
  RIGHT_HAND_UP: "right_hand_up",
  LEFT_HAND_UP: "left_hand_up",
  BOTH_HANDS_UP: "both_hands_up",
  SQUAT: "squat",
};




export const GESTURE_LABELS = {
  [GESTURES.NONE]: "—",
  [GESTURES.LEFT]: "← Թեքում ձախ",
  [GESTURES.RIGHT]: "→ Թեքում աջ",
  [GESTURES.RIGHT_HAND_UP]: "✋ Աջ ձեռք վերև",
  [GESTURES.LEFT_HAND_UP]: "🤚 Ձախ ձեռք վերև",
  [GESTURES.BOTH_HANDS_UP]: "🙌 Երկու ձեռք վերև",
  [GESTURES.SQUAT]: "⬇️ Նստել",
};




export const GESTURE_ICONS = {
  [GESTURES.NONE]: "○",
  [GESTURES.LEFT]: "←",
  [GESTURES.RIGHT]: "→",
  [GESTURES.RIGHT_HAND_UP]: "↑R",
  [GESTURES.LEFT_HAND_UP]: "↑L",
  [GESTURES.BOTH_HANDS_UP]: "↑↑",
  [GESTURES.SQUAT]: "↓",
};




export const GESTURE_COLORS = {
  [GESTURES.NONE]: "#6b7280",
  [GESTURES.LEFT]: "#60a5fa",
  [GESTURES.RIGHT]: "#f87171",
  [GESTURES.RIGHT_HAND_UP]: "#34d399",
  [GESTURES.LEFT_HAND_UP]: "#a78bfa",
  [GESTURES.BOTH_HANDS_UP]: "#fbbf24",
  [GESTURES.SQUAT]: "#fb923c",
};





export const LANDMARKS = {
  NOSE: 0,
  LEFT_SHOULDER: 11,
  RIGHT_SHOULDER: 12,
  LEFT_ELBOW: 13,
  RIGHT_ELBOW: 14,
  LEFT_WRIST: 15,
  RIGHT_WRIST: 16,
  LEFT_HIP: 23,
  RIGHT_HIP: 24,
  LEFT_KNEE: 25,
  RIGHT_KNEE: 26,
  LEFT_ANKLE: 27,
  RIGHT_ANKLE: 28,
};




export const SKELETON_CONNECTIONS = [
  
  [LANDMARKS.LEFT_SHOULDER, LANDMARKS.RIGHT_SHOULDER],
  [LANDMARKS.LEFT_SHOULDER, LANDMARKS.LEFT_HIP],
  [LANDMARKS.RIGHT_SHOULDER, LANDMARKS.RIGHT_HIP],
  [LANDMARKS.LEFT_HIP, LANDMARKS.RIGHT_HIP],
  
  [LANDMARKS.LEFT_SHOULDER, LANDMARKS.LEFT_ELBOW],
  [LANDMARKS.LEFT_ELBOW, LANDMARKS.LEFT_WRIST],
  
  [LANDMARKS.RIGHT_SHOULDER, LANDMARKS.RIGHT_ELBOW],
  [LANDMARKS.RIGHT_ELBOW, LANDMARKS.RIGHT_WRIST],
  
  [LANDMARKS.LEFT_HIP, LANDMARKS.LEFT_KNEE],
  [LANDMARKS.LEFT_KNEE, LANDMARKS.LEFT_ANKLE],
  
  [LANDMARKS.RIGHT_HIP, LANDMARKS.RIGHT_KNEE],
  [LANDMARKS.RIGHT_KNEE, LANDMARKS.RIGHT_ANKLE],
  
  [LANDMARKS.NOSE, LANDMARKS.LEFT_SHOULDER],
  [LANDMARKS.NOSE, LANDMARKS.RIGHT_SHOULDER],
];






function isVisible(landmark) {
  return landmark && (landmark.visibility ?? 1) >= THRESHOLDS.MIN_VISIBILITY;
}







function getLandmark(landmarks, idx) {
  if (!landmarks || !landmarks[idx]) return null;
  const lm = landmarks[idx];
  return isVisible(lm) ? lm : null;
}









export function detectGesture(landmarks) {
  if (!landmarks || landmarks.length < 29) return GESTURES.NONE;

  const leftShoulder = getLandmark(landmarks, LANDMARKS.LEFT_SHOULDER);
  const rightShoulder = getLandmark(landmarks, LANDMARKS.RIGHT_SHOULDER);
  const leftWrist = getLandmark(landmarks, LANDMARKS.LEFT_WRIST);
  const rightWrist = getLandmark(landmarks, LANDMARKS.RIGHT_WRIST);
  const leftHip = getLandmark(landmarks, LANDMARKS.LEFT_HIP);
  const rightHip = getLandmark(landmarks, LANDMARKS.RIGHT_HIP);
  const leftKnee = getLandmark(landmarks, LANDMARKS.LEFT_KNEE);
  const rightKnee = getLandmark(landmarks, LANDMARKS.RIGHT_KNEE);
  const leftAnkle = getLandmark(landmarks, LANDMARKS.LEFT_ANKLE);

  
  if (!leftShoulder || !rightShoulder) return GESTURES.NONE;

  

  
  const shoulderCenterX = (leftShoulder.x + rightShoulder.x) / 2;
  const shoulderCenterY = (leftShoulder.y + rightShoulder.y) / 2;

  
  const hipCenterX =
    leftHip && rightHip ? (leftHip.x + rightHip.x) / 2 : shoulderCenterX;
  const hipCenterY =
    leftHip && rightHip ? (leftHip.y + rightHip.y) / 2 : shoulderCenterY + 0.3;

  
  const bodyHeight = Math.abs(hipCenterY - shoulderCenterY);

  

  
  const rightHandUp =
    rightWrist &&
    rightShoulder &&
    rightShoulder.y - rightWrist.y > THRESHOLDS.WRIST_ABOVE_SHOULDER;

  const leftHandUp =
    leftWrist &&
    leftShoulder &&
    leftShoulder.y - leftWrist.y > THRESHOLDS.WRIST_ABOVE_SHOULDER;

  
  
  const leanDelta = shoulderCenterX - hipCenterX;

  
  
  const isSquat =
    bodyHeight < THRESHOLDS.SQUAT_THRESHOLD_Y && bodyHeight > 0.05;

  

  if (rightHandUp && leftHandUp) return GESTURES.BOTH_HANDS_UP;
  if (isSquat) return GESTURES.SQUAT;
  if (rightHandUp) return GESTURES.RIGHT_HAND_UP;
  if (leftHandUp) return GESTURES.LEFT_HAND_UP;

  
  
  
  if (leanDelta > THRESHOLDS.LEAN_THRESHOLD) return GESTURES.LEFT;
  if (leanDelta < -THRESHOLDS.LEAN_THRESHOLD) return GESTURES.RIGHT;

  return GESTURES.NONE;
}









export function drawPoseSkeleton(
  ctx,
  landmarks,
  videoWidth,
  videoHeight,
  activeGesture,
) {
  if (!landmarks || !ctx) return;

  
  ctx.clearRect(0, 0, videoWidth, videoHeight);

  const color = GESTURE_COLORS[activeGesture] || "#6366f1";

  
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = color;
  ctx.globalAlpha = 0.85;

  for (const [startIdx, endIdx] of SKELETON_CONNECTIONS) {
    const start = landmarks[startIdx];
    const end = landmarks[endIdx];
    if (!start || !end) continue;
    if ((start.visibility ?? 1) < 0.3 || (end.visibility ?? 1) < 0.3) continue;

    
    const sx = (1 - start.x) * videoWidth;
    const sy = start.y * videoHeight;
    const ex = (1 - end.x) * videoWidth;
    const ey = end.y * videoHeight;

    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.stroke();
  }

  
  ctx.globalAlpha = 1;
  for (const [, idx] of Object.entries(LANDMARKS)) {
    const lm = landmarks[idx];
    if (!lm || (lm.visibility ?? 1) < 0.3) continue;

    const px = (1 - lm.x) * videoWidth;
    const py = lm.y * videoHeight;

    
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();

    
    ctx.beginPath();
    ctx.arc(px, py, 2, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
  }
}
