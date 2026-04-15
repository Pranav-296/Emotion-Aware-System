from system.notifier import notify
from system.desktop import *

SERVICE_MODE = False   # False for demo, True for background

last_state = None


def act(state):
    global last_state

    if state == last_state:
        return

    last_state = state

    # SAFE BACKGROUND MODE
    if SERVICE_MODE:
        notify(f"State detected: {state}")
        return

    # DEMO MODE
    if state == "frustrated":
        set_dark_mode()
        notify("Frustrated → Dark mode")

    elif state == "engaged":
        set_light_mode()
        notify("Focused → Normal mode")

    elif state == "tired":
        notify("You look tired. Take a break.")

    elif state == "confused":
        notify("Need help? Try reviewing.")

    elif state == "neutral":
        notify("All good")
