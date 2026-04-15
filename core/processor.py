EMOTION_MAP = {
    "angry": "frustrated",
    "sad": "tired",
    "fear": "confused",
    "happy": "engaged",
    "neutral": "neutral",
    "surprise": "alert",
    "disgust": "uncomfortable"
}

BUFFER_SIZE = 5
emotion_buffer = []


def process(data):
    if not data:
        return "neutral"

    emotion = data["emotion"]

    emotion_buffer.append(emotion)

    if len(emotion_buffer) > BUFFER_SIZE:
        emotion_buffer.pop(0)

    stable = max(set(emotion_buffer), key=emotion_buffer.count)

    return EMOTION_MAP.get(stable, "neutral")
