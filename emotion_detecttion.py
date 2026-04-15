import cv2
from fer import FER
import tkinter as tk
from tkinter import ttk
from PIL import Image, ImageTk

# Initialize emotion detector
detector = FER()
cap = cv2.VideoCapture(0)

# Create main window
root = tk.Tk()
root.title("Emotion-Aware Interface")
root.geometry("800x650")
root.configure(bg="#1e1e2f")

running = False


# Emotion messages
def get_message(emotion):
    messages = {
        "happy": "You're doing great!",
        "sad": "Need some help?",
        "angry": "Take a deep breath.",
        "fear": "It's okay. Stay calm.",
        "surprise": "That was unexpected!",
        "disgust": "Something feels off?",
        "neutral": "Stay focused."
    }
    return messages.get(emotion, "Stay focused.")


# Emotion colors (for square only)
def get_color(emotion):
    colors = {
        "happy": "#27ae60",
        "sad": "#2980b9",
        "angry": "#c0392b",
        "fear": "#8e44ad",
        "surprise": "#f39c12",
        "disgust": "#16a085",
        "neutral": "#7f8c8d"
    }
    return colors.get(emotion, "#7f8c8d")


# Emoji for emotions
def get_emoji(emotion):
    emojis = {
        "happy": "😊",
        "sad": "😢",
        "angry": "😠",
        "fear": "😨",
        "surprise": "😲",
        "disgust": "🤢",
        "neutral": "😐"
    }
    return emojis.get(emotion, "😐")


# Main centered frame
main_frame = tk.Frame(root, bg="#1e1e2f")
main_frame.place(relx=0.5, rely=0.5, anchor="center")

# Camera display
video_label = tk.Label(main_frame, bg="#1e1e2f")
video_label.pack(pady=15)

# Emotion square
emotion_box = tk.Frame(
    main_frame,
    width=200,
    height=200,
    bg="#7f8c8d"
)
emotion_box.pack(pady=15)
emotion_box.pack_propagate(False)

emoji_label = tk.Label(
    emotion_box,
    text="😐",
    font=("Arial", 60),
    bg="#7f8c8d"
)
emoji_label.pack(expand=True)

# Emotion text
emotion_label = tk.Label(
    main_frame,
    text="Emotion: ---",
    font=("Arial", 20),
    fg="white",
    bg="#1e1e2f"
)
emotion_label.pack(pady=5)

# Message text
message_label = tk.Label(
    main_frame,
    text="Press Start",
    font=("Arial", 16),
    fg="white",
    bg="#1e1e2f"
)
message_label.pack(pady=5)

# Confidence bar
confidence_bar = ttk.Progressbar(
    main_frame,
    orient="horizontal",
    length=300,
    mode="determinate"
)
confidence_bar.pack(pady=10)


# Update camera frame
def update_frame():
    if not running:
        return

    ret, frame = cap.read()
    if not ret:
        return

    result = detector.detect_emotions(frame)

    if result:
        emotions = result[0]["emotions"]
        dominant = max(emotions, key=emotions.get)
        confidence = emotions[dominant]

        color = get_color(dominant)

        # Update UI elements
        emotion_box.config(bg=color)
        emoji_label.config(
            text=get_emoji(dominant),
            bg=color
        )

        emotion_label.config(
            text=f"Emotion: {dominant}"
        )

        message_label.config(
            text=get_message(dominant)
        )

        confidence_bar["value"] = confidence * 100

    # Convert frame for display
    frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    img = Image.fromarray(frame)
    img = img.resize((400, 300))
    imgtk = ImageTk.PhotoImage(image=img)

    video_label.imgtk = imgtk
    video_label.configure(image=imgtk)

    root.after(30, update_frame)


# Start detection
def start():
    global running
    running = True
    update_frame()


# Stop detection
def stop():
    global running
    running = False
    emotion_label.config(text="Emotion: ---")
    message_label.config(text="Stopped")
    confidence_bar["value"] = 0
    emotion_box.config(bg="#7f8c8d")
    emoji_label.config(text="😐", bg="#7f8c8d")


# Buttons
button_frame = tk.Frame(root, bg="#1e1e2f")
button_frame.pack(side="bottom", pady=20)

start_btn = tk.Button(
    button_frame,
    text="Start",
    font=("Arial", 14),
    command=start,
    bg="#27ae60",
    fg="white",
    width=10
)
start_btn.pack(side="left", padx=10)

stop_btn = tk.Button(
    button_frame,
    text="Stop",
    font=("Arial", 14),
    command=stop,
    bg="#c0392b",
    fg="white",
    width=10
)
stop_btn.pack(side="left", padx=10)


def on_closing():
    cap.release()
    root.destroy()


root.protocol("WM_DELETE_WINDOW", on_closing)
root.mainloop()

