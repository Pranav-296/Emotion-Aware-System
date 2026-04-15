import cv2
from fer import FER
import time

detector = FER()

cap = cv2.VideoCapture(1)
cap.set(cv2.CAP_PROP_FPS, 15)

frame_count = 0

SHOW_UI = True   # True for demo, False for background


def detect():
    global frame_count
    frame_count += 1

    ret, frame = cap.read()

    if not ret:
        return None

    # Resize for speed
    frame = cv2.resize(frame, (480, 360))

    # Show camera (demo mode only)
    if SHOW_UI:
        cv2.imshow("Emotion Detection", frame)

        if cv2.waitKey(1) & 0xFF == ord('q'):
            exit()

    # Skip frames (performance boost)
    if frame_count % 4 != 0:
        return None

    result = detector.detect_emotions(frame)

    if result:
        emotions = result[0]["emotions"]
        dominant = max(emotions, key=emotions.get)

        return {
            "emotion": dominant,
            "confidence": emotions[dominant],
            "timestamp": time.time()
        }

    return None
