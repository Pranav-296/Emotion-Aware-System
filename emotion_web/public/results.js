// Emotion data with colors and solutions
const emotionInfo = {
    happy: {
        emoji: "😊",
        color: "#27ae60",
        solutions: [
            { icon: "🎉", title: "Celebrate!", desc: "Share your happiness with someone you care about" },
            { icon: "📸", title: "Capture the Moment", desc: "Take a photo or write about what made you happy" },
            { icon: "🎯", title: "Set Goals", desc: "Use this positive energy to tackle challenging tasks" },
            { icon: "🤝", title: "Spread Joy", desc: "Do something kind for someone else" }
        ]
    },
    sad: {
        emoji: "😢",
        color: "#2980b9",
        solutions: [
            { icon: "🫂", title: "Reach Out", desc: "Talk to a friend, family member, or counselor" },
            { icon: "🎵", title: "Listen to Music", desc: "Put on your favorite uplifting songs" },
            { icon: "🚶", title: "Take a Walk", desc: "A short walk outside can boost your mood" },
            { icon: "📝", title: "Journal", desc: "Write down your feelings to process them" }
        ]
    },
    angry: {
        emoji: "😠",
        color: "#c0392b",
        solutions: [
            { icon: "🧘", title: "Deep Breathing", desc: "Try the 4-7-8 breathing technique to calm down" },
            { icon: "🏃", title: "Physical Exercise", desc: "Release tension through movement" },
            { icon: "⏸️", title: "Take a Break", desc: "Step away from the situation for 10 minutes" },
            { icon: "💭", title: "Reframe", desc: "Try to see the situation from a different perspective" }
        ]
    },
    fearful: {
        emoji: "😨",
        color: "#8e44ad",
        solutions: [
            { icon: "🌟", title: "Ground Yourself", desc: "Name 5 things you can see, 4 you can touch..." },
            { icon: "🗣️", title: "Talk It Out", desc: "Share your fears with someone you trust" },
            { icon: "📋", title: "Make a Plan", desc: "Break down what's worrying you into smaller steps" },
            { icon: "🧘", title: "Meditation", desc: "Try a guided meditation for anxiety" }
        ]
    },
    surprised: {
        emoji: "😲",
        color: "#f39c12",
        solutions: [
            { icon: "⏳", title: "Process It", desc: "Give yourself time to understand what happened" },
            { icon: "📖", title: "Reflect", desc: "Think about what this surprise means for you" },
            { icon: "💬", title: "Discuss", desc: "Share the experience with someone" },
            { icon: "🎯", title: "Adapt", desc: "Consider how to respond positively" }
        ]
    },
    disgusted: {
        emoji: "🤢",
        color: "#16a085",
        solutions: [
            { icon: "🚿", title: "Fresh Start", desc: "Take a break and refresh yourself" },
            { icon: "🌿", title: "Change Environment", desc: "Move to a different space" },
            { icon: "🎯", title: "Identify the Cause", desc: "Understanding what triggered this can help" },
            { icon: "💭", title: "Reframe", desc: "Find something positive to focus on" }
        ]
    },
    neutral: {
        emoji: "😐",
        color: "#7f8c8d",
        solutions: [
            { icon: "🎯", title: "Set a Goal", desc: "Give yourself something to work towards" },
            { icon: "🎨", title: "Try Something New", desc: "Explore a new hobby or activity" },
            { icon: "👥", title: "Connect", desc: "Reach out to a friend for a chat" },
            { icon: "📚", title: "Learn", desc: "Watch something educational or inspiring" }
        ]
    }
};

// Motivational quotes
const quotes = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
    { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
    { text: "The greatest glory in living lies not in never falling, but in rising every time we fall.", author: "Nelson Mandela" },
    { text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" },
    { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
    { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" }
];

// Get emotion history from localStorage
function getEmotionHistory() {
    return JSON.parse(localStorage.getItem('emotionHistory') || '[]');
}

// Get dominant emotion
function getDominantEmotion(history) {
    if (history.length === 0) return 'neutral';
    
    const counts = {};
    history.forEach(item => {
        counts[item.emotion] = (counts[item.emotion] || 0) + 1;
    });
    
    let maxCount = 0;
    let dominant = 'neutral';
    for (let emotion in counts) {
        if (counts[emotion] > maxCount) {
            maxCount = counts[emotion];
            dominant = emotion;
        }
    }
    return dominant;
}

// Initialize the page
function init() {
    const history = getEmotionHistory();
    const dominantEmotion = getDominantEmotion(history);
    const info = emotionInfo[dominantEmotion] || emotionInfo.neutral;
    
    // Set date
    document.getElementById('sessionDate').textContent = new Date().toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
    
    // Set main emotion display
    document.getElementById('mainEmoji').textContent = info.emoji;
    document.getElementById('mainEmotion').textContent = dominantEmotion.charAt(0).toUpperCase() + dominantEmotion.slice(1);
    document.getElementById('mainEmotionBox').style.background = `linear-gradient(135deg, ${info.color}, ${info.color}dd)`;
    
    // Render solutions
    renderSolutions(info.solutions);
    
    // Render charts
    renderEmotionChart(history);
    renderPieChart(history);
}

// Render solution cards
function renderSolutions(solutions) {
    const container = document.getElementById('solutionsContainer');
    container.innerHTML = solutions.map(sol => `
        <div class="solution-card">
            <span class="solution-icon">${sol.icon}</span>
            <h3>${sol.title}</h3>
            <p>${sol.desc}</p>
        </div>
    `).join('');
}

// Render emotion timeline chart
function renderEmotionChart(history) {
    const ctx = document.getElementById('emotionChart').getContext('2d');
    
    const emotionValues = {
        happy: 5, surprised: 4, neutral: 3, sad: 2, fearful: 1, angry: 0, disgusted: 0
    };
    
    const labels = history.map((item, index) => `#${index + 1}`);
    const data = history.map(item => emotionValues[item.emotion] || 3);
    const colors = history.map(item => (emotionInfo[item.emotion] || emotionInfo.neutral).color);
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Emotion Level',
                data: data,
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: colors,
                pointBorderColor: colors,
                pointRadius: 8,
                pointHoverRadius: 12
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    min: 0,
                    max: 5,
                    ticks: {
                        callback: function(value) {
                            const labels = ['😠', '😨', '😢', '😐', '😲', '😊'];
                            return labels[value] || '';
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Render pie chart for emotion distribution
function renderPieChart(history) {
    const ctx = document.getElementById('pieChart').getContext('2d');
    
    const counts = {};
    history.forEach(item => {
        counts[item.emotion] = (counts[item.emotion] || 0) + 1;
    });
    
    const labels = Object.keys(counts);
    const data = Object.values(counts);
    const colors = labels.map(emotion => (emotionInfo[emotion] || emotionInfo.neutral).color);
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels.map(l => l.charAt(0).toUpperCase() + l.slice(1)),
            datasets: [{
                data: data,
                backgroundColor: colors,
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Breathing exercise
function startBreathing() {
    document.getElementById('breathingModal').style.display = 'flex';
}

function closeBreathing() {
    document.getElementById('breathingModal').style.display = 'none';
}

function beginBreathing() {
    const circle = document.getElementById('breathCircle');
    const text = document.getElementById('breathText');
    const btn = document.getElementById('startBreathBtn');
    btn.disabled = true;
    
    let phase = 0;
    const phases = [
        { text: 'Breathe In', duration: 4000, scale: 1.5 },
        { text: 'Hold', duration: 7000, scale: 1.5 },
        { text: 'Breathe Out', duration: 8000, scale: 1 }
    ];
    
    function nextPhase() {
        if (phase >= phases.length * 3) {
            text.textContent = 'Done! 🎉';
            circle.style.transform = 'scale(1)';
            btn.disabled = false;
            return;
        }
        
        const current = phases[phase % 3];
        text.textContent = current.text;
        circle.style.transform = `scale(${current.scale})`;
        
        phase++;
        setTimeout(nextPhase, current.duration);
    }
    
    nextPhase();
}

// Music player
function playMusic() {
    const history = getEmotionHistory();
    const dominant = getDominantEmotion(history);
    
    const playlists = {
        happy: 'https://open.spotify.com/playlist/37i9dQZF1DXdPec7aLTmlC',
        sad: 'https://open.spotify.com/playlist/37i9dQZF1DX7qK8ma5wgG1',
        angry: 'https://open.spotify.com/playlist/37i9dQZF1DWXe9gFZP0gtP',
        fearful: 'https://open.spotify.com/playlist/37i9dQZF1DWZqd5JICZI0u',
        neutral: 'https://open.spotify.com/playlist/37i9dQZF1DX4WYpdgoIcn6',
        surprised: 'https://open.spotify.com/playlist/37i9dQZF1DX0UrRvztWcAU',
        disgusted: 'https://open.spotify.com/playlist/37i9dQZF1DX4WYpdgoIcn6'
    };
    
    window.open(playlists[dominant] || playlists.neutral, '_blank');
}

// Quote display
function showQuote() {
    const quote = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById('quoteText').textContent = `"${quote.text}"`;
    document.getElementById('quoteAuthor').textContent = `- ${quote.author}`;
    document.getElementById('quoteModal').style.display = 'flex';
}

function closeQuote() {
    document.getElementById('quoteModal').style.display = 'none';
}

// Journal
function startJournal() {
    document.getElementById('journalModal').style.display = 'flex';
}

function closeJournal() {
    document.getElementById('journalModal').style.display = 'none';
}

function saveJournal() {
    const text = document.getElementById('journalText').value;
    if (text.trim()) {
        const journals = JSON.parse(localStorage.getItem('journals') || '[]');
        journals.push({
            text: text,
            date: new Date().toISOString(),
            emotion: getDominantEmotion(getEmotionHistory())
        });
        localStorage.setItem('journals', JSON.stringify(journals));
        alert('Journal entry saved! 📝');
        closeJournal();
    }
}

// Clear history
function clearHistory() {
    if (confirm('Are you sure you want to clear all emotion history?')) {
        localStorage.removeItem('emotionHistory');
        window.location.reload();
    }
}

// Close modals on outside click
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Initialize
init();
