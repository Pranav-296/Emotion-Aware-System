from core.detector import detect
from core.processor import process
from core.engine import act
from data.logger import log
import time

print("🔥 SYSTEM STARTED")

while True:
    data = detect()

    state = process(data)

    print("STATE:", state)

    act(state)

    log(data, state)

    time.sleep(2)
