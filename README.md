# 🎭 Emotion-Aware System

An intelligent system that detects user emotions in real-time through facial recognition and responds dynamically by adjusting system settings and providing contextual feedback.

## 📋 Features

- **Real-time Emotion Detection**: Uses FER (Facial Emotion Recognition) to detect 7 emotions:
  - Happy 😊
  - Sad 😢
  - Angry 😠
  - Fear 😨
  - Surprise 😮
  - Disgust 🤮
  - Neutral 😐

- **Dynamic System Response**: 
  - Automatically adjusts desktop theme (light/dark mode)
  - Sends system notifications based on detected emotion
  - Logs emotion data with timestamps
  - Processes emotional states into actionable insights

- **Multiple Interfaces**:
  - Command-line emotion detection
  - GUI-based emotion awareness (Tkinter)
  - Web-based dashboard (Express.js + React)

- **Face Detection Models**: Includes pre-trained face-api.js models for:
  - Face detection (SSD MobileNet, Tiny YOLO)
  - Face landmarks
  - Age/gender estimation
  - Face recognition

---

## 🔧 Prerequisites

Before running this project, ensure you have:

- **Python 3.8+**
- **pip** (Python package manager)
- **Webcam** (for real-time emotion detection)
- **Linux/Ubuntu desktop** (for system notifications and desktop mode control)
- **Node.js 14+** (optional, for web dashboard)

---

## 📦 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Pranav-296/Emotion-Aware-System.git
cd Emotion-Aware-System
```

### 2. Create a Python Virtual Environment

```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 3. Install Python Dependencies

```bash
pip install -r requirements.txt
```

**Key Dependencies:**
- `opencv-python` - Computer vision library
- `fer` - Facial Emotion Recognition
- `pillow` - Image processing
- `tensorflow` / `keras` - Deep learning (if required by FER)
- `flask` or `express` - Web server (optional)

If no `requirements.txt` exists, install manually:

```bash
pip install opencv-python fer pillow tensorflow
```

### 4. Install System Notifications (Linux)

The project uses `notify-send` for desktop notifications. Install it:

```bash
# Ubuntu/Debian
sudo apt-get install libnotify-bin

# Fedora
sudo dnf install libnotify

# Arch
sudo pacman -S libnotify
```

### 5. Set Up Web Dashboard (Optional)

```bash
cd emotion_web
npm install
npm start
```

---

## 🚀 Running the Project

### Option 1: Main Detection Loop (Recommended for Demo)

```bash
source venv/bin/activate
python main.py
```

**What it does:**
- Starts continuous emotion detection from webcam
- Processes detected emotions
- Triggers system actions (theme changes, notifications)
- Logs all data to file

### Option 2: GUI-Based Interface

```bash
source venv/bin/activate
python hci_final.py
```

**Features:**
- Real-time webcam feed with emotion display
- Visual emotion indicators with colors
- Emoji representation of detected emotions
- Interactive Tkinter window

### Option 3: Lightweight Detection

```bash
source venv/bin/activate
python emotion_detecttion.py
```

### Option 4: System Daemon (Background Service)

```bash
source venv/bin/activate
python service/daemon.py
```

### Option 5: Web Dashboard

```bash
cd emotion_web
npm start
```

Then visit: `http://localhost:3000`

---

## 📁 Project Structure

```
Emotion-Aware-System/
├── main.py                  # Main entry point (core loop)
├── hci_final.py            # GUI-based emotion detector
├── emotion_detecttion.py    # Alternative GUI interface
├── emotion_ui.py           # UI utilities
├── system_actions.py       # System action handlers
│
├── core/                   # Core functionality
│   ├── detector.py         # Webcam & emotion detection
│   ├── processor.py        # Emotion state processing
│   ├── engine.py           # Action execution engine
│   └── __pycache__/
│
├── data/                   # Data management
│   ├── logger.py           # Logging system
│   └── __pycache__/
│
├── system/                 # System integration
│   ├── notifier.py         # Desktop notifications
│   ├── desktop.py          # Desktop theme control
│   └── __pycache__/
│
├── service/                # Background services
│   └── daemon.py           # Daemon mode
│
├── emotion_web/            # Web dashboard
│   ├── server.js           # Express server
│   ├── package.json        # Node dependencies
│   └── public/             # Frontend files
│       ├── dashboard.html
│       ├── results.html
│       ├── script.js
│       └── style.css
│
├── face-api.js-models/     # Pre-trained ML models (Git LFS)
│   ├── age_gender_model/
│   ├── face_landmark_68/
│   ├── face_recognition/
│   ├── mtcnn/
│   ├── ssd_mobilenetv1/
│   ├── tiny_yolov2/
│   └── uncompressed/       # Raw model weights
│
└── README.md               # This file
```

---

## ⚙️ Configuration

### Camera Selection

Edit `core/detector.py`:
```python
cap = cv2.VideoCapture(1)  # Change 1 to your camera index (0 for default)
```

### Display Mode

In `core/detector.py`:
```python
SHOW_UI = True   # Set to False to disable camera window
```

In `core/engine.py`:
```python
SERVICE_MODE = False   # Set to True for background-only mode
```

### Webcam Index

If using multiple cameras:
- `0` = Default camera
- `1` = External USB camera
- etc.

---

## 🎯 Usage Example

### Basic Run

```bash
# Activate environment
source venv/bin/activate

# Run the system
python main.py

# System will:
# 1. Detect your emotions from webcam
# 2. Adjust desktop theme based on emotion
# 3. Send notifications
# 4. Log all data
```

### Stop the System

Press `q` in the camera window or use `Ctrl+C`

---

## 🔍 Troubleshooting

### Issue: "ModuleNotFoundError: No module named 'fer'"

**Solution:**
```bash
pip install fer
```

### Issue: Webcam not detected

**Solution:**
- Ensure webcam permissions are granted
- Try changing camera index in `core/detector.py` (0, 1, 2, etc.)
- Test webcam: `python -c "import cv2; cap = cv2.VideoCapture(0); print(cap.isOpened())"`

### Issue: Notifications not working

**Solution:**
```bash
# Install libnotify (Linux)
sudo apt-get install libnotify-bin

# Test notify-send
notify-send "Test" "This is a test notification"
```

### Issue: "Permission denied" for venv

**Solution:**
```bash
chmod +x venv/bin/activate
source venv/bin/activate
```

### Issue: Large model files not downloading

**Solution:**
The project uses Git LFS for large model files. Install Git LFS:
```bash
# Install Git LFS
sudo apt-get install git-lfs

# Initialize in repo
cd /path/to/repo
git lfs install
git lfs pull
```

---

## 📊 Output & Logging

Detected emotions and system states are logged to files in the `data/` directory with:
- Emotion type
- Confidence score
- Timestamp
- System action taken

---

## 🤝 System Actions

When an emotion is detected, the system can:

1. **Change Desktop Theme**
   - Frustrated → Dark mode
   - Engaged → Light mode

2. **Send Notifications**
   - Display detected emotion
   - Suggest actions or encouragement

3. **Log Data**
   - Store emotion history
   - Track confidence levels
   - Record timestamps

---

## 📚 Technologies Used

- **Python 3.8+**
- **OpenCV** - Computer vision
- **FER (Facial Emotion Recognition)** - Emotion detection
- **TensorFlow/Keras** - Deep learning
- **Tkinter** - GUI framework
- **Express.js** - Web server
- **Git LFS** - Large file management

---

## 🎓 For Your Professor

To run the complete demo:

1. **Setup** (5 minutes):
   ```bash
   git clone <repo-url>
   cd Emotion-Aware-System
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   sudo apt-get install libnotify-bin  # If on Linux
   ```

2. **Run** (Command line):
   ```bash
   python main.py
   ```
   
   **Or for GUI**:
   ```bash
   python hci_final.py
   ```

3. **What You'll See:**
   - Real-time emotion detection from webcam
   - System notifications when emotions change
   - Desktop theme adjustments
   - Logged emotion data

4. **Stop**: Press `q` or `Ctrl+C`

---

## 📝 Notes

- First run may take time due to model loading
- Ensure good lighting for accurate emotion detection
- System works best with clear facial visibility
- All data is stored locally (no cloud integration)

---

## 📧 Support

For issues or questions, refer to the code comments or check individual module docstrings.

---

## 📄 License

This project is for educational purposes. All rights reserved.

**Last Updated:** April 15, 2026
