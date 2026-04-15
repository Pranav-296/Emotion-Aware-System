const video = document.getElementById("video");
const emotionText = document.getElementById("emotionText");
const message = document.getElementById("message");
const emotionBox = document.getElementById("emotionBox");
const emoji = document.getElementById("emoji");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const countSpan = document.getElementById("count");

let isDetecting = false;
let detectionInterval = null;
let emotionHistory = [];
let lastRecordedEmotion = null;
let lastRecordedTime = 0;
const SAME_EMOTION_INTERVAL = 10000; // 10 seconds for same emotion

const emotionData = {
    happy: ["😊", "#27ae60", "You're doing great!"],
    sad: ["😢", "#2980b9", "Take a short break."],
    angry: ["😠", "#c0392b", "Try deep breathing."],
    fearful: ["😨", "#8e44ad", "Stay calm."],
    surprised: ["😲", "#f39c12", "That was unexpected!"],
    disgusted: ["🤢", "#16a085", "Maybe switch tasks."],
    neutral: ["😐", "#7f8c8d", "Stay focused."]
};

// Start camera
async function startVideo() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { width: 640, height: 480 },
            audio: false
        });
        video.srcObject = stream;
        
        return new Promise((resolve) => {
            video.onloadedmetadata = () => {
                video.play();
                console.log("Camera started");
                resolve();
            };
        });
    } catch (err) {
        console.error("Camera error:", err);
        alert("Camera access failed: " + err.message);
    }
}

// Load models
async function loadModels() {
    try {
        message.innerText = "Loading AI models...";
        console.log("Loading models...");
        await faceapi.nets.tinyFaceDetector.loadFromUri("/models/tiny_face_detector");
        console.log("Tiny face detector loaded");
        await faceapi.nets.faceExpressionNet.loadFromUri("/models/face_expression");
        console.log("Face expression model loaded");
        message.innerText = "Ready! Click Start to begin.";
        console.log("All models loaded successfully!");
    } catch (err) {
        console.error("Model loading error:", err);
        message.innerText = "Failed to load models!";
        alert("Failed to load models: " + err.message);
    }
}

function getDominantEmotion(expressions) {
    let max = 0;
    let dominant = "neutral";

    // Log all expression values for debugging
    console.log("Expressions:", JSON.stringify(expressions, null, 2));

    for (let emotion in expressions) {
        if (expressions[emotion] > max) {
            max = expressions[emotion];
            dominant = emotion;
        }
    }
    
    console.log("Dominant:", dominant, "Confidence:", max.toFixed(3));
    return dominant;
}

async function detectEmotion() {
    if (!video.srcObject || video.readyState < 2 || !isDetecting) return;

    try {
        const detections = await faceapi
            .detectSingleFace(video, new faceapi.TinyFaceDetectorOptions({ inputSize: 416, scoreThreshold: 0.3 }))
            .withFaceExpressions();

        if (detections && detections.expressions) {
            const emotion = getDominantEmotion(detections.expressions);
            const data = emotionData[emotion] || emotionData["neutral"];
            const now = Date.now();

            emotionText.innerText = "Emotion: " + emotion;
            message.innerText = data[2];
            emotionBox.style.background = data[1];
            emoji.innerText = data[0];
            
            // Save to history only if:
            // 1. Emotion changed from last recorded, OR
            // 2. Same emotion but 10 seconds have passed
            const shouldRecord = (emotion !== lastRecordedEmotion) || 
                                 (now - lastRecordedTime >= SAME_EMOTION_INTERVAL);
            
            if (shouldRecord) {
                emotionHistory.push({
                    emotion: emotion,
                    timestamp: new Date().toISOString(),
                    confidence: detections.expressions[emotion]
                });
                
                lastRecordedEmotion = emotion;
                lastRecordedTime = now;
                countSpan.textContent = emotionHistory.length;
                console.log("Recorded:", emotion, "| Total:", emotionHistory.length);
            }
        }
    } catch (err) {
        console.error("Detection error:", err);
    }
}

// Start detection
function startDetection() {
    isDetecting = true;
    startBtn.disabled = true;
    stopBtn.disabled = false;
    message.innerText = "Detecting emotions...";
    
    detectionInterval = setInterval(detectEmotion, 500);
    console.log("Detection started");
}

// Stop detection and go to results
function stopDetection() {
    isDetecting = false;
    clearInterval(detectionInterval);
    
    // Save to localStorage
    const existingHistory = JSON.parse(localStorage.getItem('emotionHistory') || '[]');
    const newHistory = [...existingHistory, ...emotionHistory];
    localStorage.setItem('emotionHistory', JSON.stringify(newHistory));
    
    console.log("Detection stopped. Saved", emotionHistory.length, "emotions");
    
    // Redirect to results page
    window.location.href = '/results.html';
}

// Initialize everything
async function init() {
    if (typeof faceapi === 'undefined') {
        console.log("Waiting for face-api.js to load...");
        setTimeout(init, 100);
        return;
    }
    
    console.log("face-api.js loaded, initializing...");
    await startVideo();
    await loadModels();
    
    // Button event listeners
    startBtn.addEventListener('click', startDetection);
    stopBtn.addEventListener('click', stopDetection);
    
    console.log("Ready for emotion detection!");
}

// Start when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
