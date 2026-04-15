import cv2
from fer import FER
import os

# -------- SYSTEM ACTIONS -------- #

def set_dark_mode():
    os.system("gsettings set org.gnome.desktop.interface color-scheme 'prefer-dark'")

def set_light_mode():
    os.system("gsettings set org.gnome.desktop.interface color-scheme 'default'")

def increase_text():
    os.system("gsettings set org.gnome.desktop.interface text-scaling-factor 1.3")

def reset_text():
    os.system("gsettings set org.gnome.desktop.interface text-scaling-factor 1.0")

def reduce_brightness():
    os.system("brightnessctl set 50%")

def normal_brightness():
    os.system("brightnessctl set 100%")

# -------- INIT -------- #

detector = FER(mtcnn=True)

cap = cv2.VideoCapture(0, cv2.CAP_V4L2)
cap.set(cv2.CAP_PROP_FPS, 15)

cv2.namedWindow("Emotion UI", cv2.WINDOW_NORMAL)
cv2.resizeWindow("Emotion UI", 900, 700)

last_emotion = None

# -------- LOOP -------- #

while True:
    ret, frame = cap.read()

    if not ret or frame is None:
        continue

    frame = cv2.resize(frame, (640, 480))

    # SAFE DETECTION
    result = []
    try:
        result = detector.detect_emotions(frame)
    except:
        result = []

    emotion_text = "Detecting..."
    confidence_text = ""
    color = (200, 200, 200)

    if result:
        emotions = result[0]["emotions"]
        dominant_emotion = max(emotions, key=emotions.get)
        confidence = emotions[dominant_emotion]

        emotion_text = dominant_emotion.upper()
        confidence_text = f"{confidence:.2f}"

        # COLOR
        if dominant_emotion == "angry":
            color = (0, 0, 255)
        elif dominant_emotion == "happy":
            color = (0, 255, 0)
        elif dominant_emotion == "sad":
            color = (255, 0, 0)
        elif dominant_emotion == "surprise":
            color = (0, 255, 255)
        elif dominant_emotion == "fear":
            color = (255, 0, 255)
        elif dominant_emotion == "disgust":
            color = (0, 128, 0)

        # DRAW FACE
        (x, y, w, h) = result[0]["box"]
        cv2.rectangle(frame, (x, y), (x+w, y+h), color, 3)

        # SYSTEM ACTION (only if changed)
        if dominant_emotion != last_emotion:

            if dominant_emotion == "angry":
                set_dark_mode()

            elif dominant_emotion == "happy":
                set_light_mode()

            elif dominant_emotion == "sad":
                reduce_brightness()

            elif dominant_emotion == "fear":
                increase_text()

            elif dominant_emotion == "neutral":
                reset_text()
                normal_brightness()

            last_emotion = dominant_emotion

    # -------- UI -------- #

    ui = cv2.copyMakeBorder(
        frame, 120, 0, 0, 0,
        cv2.BORDER_CONSTANT,
        value=(30, 30, 30)
    )

    cv2.putText(ui, "EMOTION AWARE SYSTEM",
                (90, 50), cv2.FONT_HERSHEY_SIMPLEX, 1,
                (255, 255, 255), 2)

    cv2.putText(ui, f"Emotion: {emotion_text}",
                (150, 90), cv2.FONT_HERSHEY_SIMPLEX, 1.2,
                color, 3)

    cv2.putText(ui, f"Confidence: {confidence_text}",
                (180, 120), cv2.FONT_HERSHEY_SIMPLEX, 0.9,
                (220, 220, 220), 2)

    cv2.imshow("Emotion UI", ui)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
