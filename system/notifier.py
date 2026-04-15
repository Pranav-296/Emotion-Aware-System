import subprocess

def notify(message):
    subprocess.run([
        "notify-send",
        "Emotion System",
        message
    ])
