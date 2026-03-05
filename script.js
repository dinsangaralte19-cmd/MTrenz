// Navigation
const navLinks = document.querySelectorAll('nav a');
const sections = document.querySelectorAll('.page-section');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Update Active Link
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        // Show corresponding section
        const targetId = link.getAttribute('href').substring(1);
        sections.forEach(sec => {
            sec.classList.remove('active');
            if(sec.id === targetId) {
                sec.classList.add('active');
            }
        });
    });
});

// Theme Mood dynamics
const root = document.documentElement;
const moodIndicator = document.getElementById('current-mood');

const moods = {
    growth: { color: '#00fa9a', text: 'Sustainable Growth' },
    volatile: { color: '#ff2a5f', text: 'High Volatility' },
    innovation: { color: '#00e5ff', text: 'Innovation Surge' },
    neutral: { color: '#9d4edd', text: 'Neutral Stability' }
};

document.querySelectorAll('.bento-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        const mood = card.getAttribute('data-mood');
        if(mood && moods[mood]) {
            root.style.setProperty('--theme-color', moods[mood].color);
            moodIndicator.textContent = moods[mood].text;
            moodIndicator.style.color = moods[mood].color;
        }
    });
    
    card.addEventListener('mouseleave', () => {
        root.style.setProperty('--theme-color', moods['neutral'].color);
        moodIndicator.textContent = moods['neutral'].text;
        moodIndicator.style.color = moods['neutral'].color;
    });
});

// Chart.js Setup
Chart.defaults.color = '#9494a8';
Chart.defaults.font.family = "'Inter', sans-serif";

const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { mode: 'index', intersect: false } },
    scales: { 
        x: { display: false }, 
        y: { display: false, beginAtZero: false } 
    },
    elements: {
        point: { radius: 0, hitRadius: 10, hoverRadius: 4 }
    },
    animation: {
        duration: 2000,
        easing: 'easeOutQuart'
    }
};

// Rising Chart
new Chart(document.getElementById('chart-rising'), {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            data: [10, 25, 30, 45, 60, 85],
            borderColor: '#00fa9a',
            borderWidth: 3,
            tension: 0.4,
            fill: true,
            backgroundColor: 'rgba(0, 250, 154, 0.1)'
        }]
    },
    options: commonOptions
});

// Fading Chart
new Chart(document.getElementById('chart-fading'), {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            data: [90, 80, 50, 40, 20, 15],
            borderColor: '#ff2a5f',
            borderWidth: 3,
            tension: 0.4,
            fill: true,
            backgroundColor: 'rgba(255, 42, 95, 0.1)'
        }]
    },
    options: commonOptions
});

// Stealth Chart
new Chart(document.getElementById('chart-stealth'), {
    type: 'bar',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            data: [5, 8, 12, 19, 25, 35],
            backgroundColor: '#00e5ff',
            borderRadius: 4
        }]
    },
    options: {
        ...commonOptions,
        scales: { x: { display: false }, y: { display: false } }
    }
});

// Shift Chart
new Chart(document.getElementById('chart-shift'), {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            data: [80, 75, 60, 45, 30, 20],
            borderColor: '#ff2a5f',
            borderWidth: 2,
            tension: 0.4,
            borderDash: [5, 5]
        }, {
            data: [20, 25, 40, 55, 70, 80],
            borderColor: '#00fa9a',
            borderWidth: 3,
            tension: 0.4,
            fill: true,
            backgroundColor: 'rgba(0, 250, 154, 0.05)'
        }]
    },
    options: commonOptions
});

// Lab Drag & Drop
const draggables = document.querySelectorAll('.draggable-trend');
const dropZones = document.querySelectorAll('.drop-zone');
const synthBtn = document.getElementById('synthesize-btn');
const labResult = document.getElementById('lab-result');
const labInsight = document.getElementById('lab-insight');

let droppedTrends = { 1: null, 2: null };

draggables.forEach(draggable => {
    draggable.addEventListener('dragstart', () => {
        draggable.classList.add('dragging');
        draggable.style.opacity = '0.5';
    });
    draggable.addEventListener('dragend', () => {
        draggable.classList.remove('dragging');
        draggable.style.opacity = '1';
    });
});

dropZones.forEach((zone, index) => {
    zone.addEventListener('dragover', e => {
        e.preventDefault();
        zone.classList.add('drag-over');
    });
    
    zone.addEventListener('dragleave', () => {
        zone.classList.remove('drag-over');
    });
    
    zone.addEventListener('drop', e => {
        e.preventDefault();
        zone.classList.remove('drag-over');
        
        const dragging = document.querySelector('.dragging');
        if(dragging) {
            const trendName = dragging.getAttribute('data-trend');
            const IconText = dragging.innerText;
            zone.innerHTML = `<span style="color:var(--neon-cyan); font-weight:600; font-size: 1.1rem;">${IconText}</span>`;
            zone.style.borderStyle = 'solid';
            zone.style.background = 'rgba(0, 229, 255, 0.05)';
            zone.style.boxShadow = '0 0 20px rgba(0, 229, 255, 0.2)';
            
            droppedTrends[index + 1] = trendName;
            
            if(droppedTrends[1] && droppedTrends[2]) {
                synthBtn.removeAttribute('disabled');
            }
        }
    });
});

synthBtn.addEventListener('click', () => {
    labResult.classList.remove('hidden');
    labResult.style.animation = 'slowFadeIn 0.5s ease forwards';
    
    // Simulate AI Generation
    labInsight.innerHTML = `<div style="text-align: center; padding: 1rem;"><div class="pulse-ring" style="width: 30px; height: 30px; border: 2px solid var(--neon-cyan); border-radius: 50%; animation: pulse 1s infinite; margin: 0 auto 1rem;"></div><em style="color: var(--text-muted)">Synthesizing vectors: ${droppedTrends[1]} + ${droppedTrends[2]}...</em></div>`;
    synthBtn.disabled = true;
    
    setTimeout(() => {
        let idea = "";
        if (droppedTrends[1] === "Remote Work" && droppedTrends[2] === "Gourmet Coffee" || droppedTrends[2] === "Remote Work" && droppedTrends[1] === "Gourmet Coffee") {
            idea = `<strong>Business Idea:</strong> Subscription-based mobile barista vans for residential suburbs with high remote worker density.<br><br><strong>Target Audience:</strong> High-income digital nomads missing the serendipity of office coffee culture.`;
        } else if (droppedTrends[1] === "Van Life" && droppedTrends[2] === "Micro-Mobility" || droppedTrends[2] === "Van Life" && droppedTrends[1] === "Micro-Mobility") {
            idea = `<strong>Business Idea:</strong> Foldable, solar-charging e-scooters designed specifically for RVs and camper vans.<br><br><strong>Target Audience:</strong> Nomadic travelers needing robust last-mile transport from remote campsites to towns.`;
        } else if (droppedTrends[1] === "Pet Humanization" && droppedTrends[2] === "AI Companions" || droppedTrends[2] === "Pet Humanization" && droppedTrends[1] === "AI Companions") {
             idea = `<strong>Business Idea:</strong> AI collars that analyze your dog's barks and movements to text you translated "thoughts" and mood updates.<br><br><strong>Target Audience:</strong> Anxious pet parents working hybrid models.`;
        } else {
             idea = `<strong>Business Idea:</strong> AI-curated subscription boxes combining the best elements of ${droppedTrends[1]} and ${droppedTrends[2]}.<br><br><strong>Target Audience:</strong> Early adopters looking for novel lifestyle integrations.`;
        }
        
        labInsight.innerHTML = idea;
        synthBtn.textContent = 'Re-Synthesize';
        synthBtn.disabled = false;
    }, 1800);
});

// Natural Language Search Modal
const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('nl-search');
const modal = document.getElementById('search-result-modal');
const closeModal = document.getElementById('close-modal');
const searchContent = document.getElementById('search-result-content');

searchBtn.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') performSearch();
});

function performSearch() {
    const query = searchInput.value.trim();
    if(!query) return;
    
    modal.classList.remove('hidden');
    searchContent.innerHTML = `
        <div style="text-align:center; padding: 3rem;">
            <div style="width: 40px; height: 40px; border: 3px solid rgba(0,229,255,0.2); border-top-color: var(--neon-cyan); border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 1rem;"></div>
            <p style="color: var(--text-muted);">Analyzing 12M+ global vectors for "${query}"...</p>
        </div>
        <style>@keyframes spin { 100% { transform: rotate(360deg); } }</style>
    `;
    
    setTimeout(() => {
        searchContent.innerHTML = `
            <div style="background: rgba(255,255,255,0.03); padding: 2rem; border-radius: 16px; border: 1px solid rgba(255,255,255,0.05);">
                <h4 style="color:var(--neon-green); margin-bottom: 0.5rem; display:flex; justify-content:space-between; font-size: 1.2rem; align-items: center;">
                    Sustainable Fashion in Northern Europe
                    <span class="badge badge-green">High Growth Opportunity</span>
                </h4>
                <div class="insight-panel" style="margin-top: 1.5rem; background: rgba(0,0,0,0.4);">
                    <strong>Summary:</strong> Rapid shift towards repairability over recyclability. Consumers are rewarding brands offering lifetime repair warranties over those just using organic materials. <br><br>
                    <strong>Action Plan:</strong>
                    <ul style="margin-left: 1.5rem; margin-top: 0.8rem; color:var(--text-muted); line-height: 1.8;">
                        <li>Launch "Repair-as-a-Service" pilot in Copenhagen.</li>
                        <li>Highlight hardware/material longevity in Q3 marketing.</li>
                        <li>Acquire local tailoring startups for fulfillment.</li>
                    </ul>
                </div>
            </div>
        `;
    }, 1500);
}

closeModal.addEventListener('click', () => {
    modal.classList.add('hidden');
});

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.add('hidden');
    }
});

// Micro-Moment Alerts
const alertContainer = document.getElementById('alert-container');

function createAlert(title, message, themeColor) {
    const alert = document.createElement('div');
    alert.className = 'alert-card';
    alert.style.borderLeftColor = themeColor;
    
    alert.innerHTML = `
        <h4 style="color: ${themeColor}; margin-bottom: 0.5rem; font-size: 0.95rem;">${title}</h4>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1rem; line-height: 1.4;">${message}</p>
        <div style="display: flex; gap: 1rem; font-size: 0.8rem; font-weight: 600;">
            <a href="#" style="color: ${themeColor}; text-decoration: none;">Launch Campaign</a>
            <a href="#" onclick="this.parentElement.parentElement.style.display='none'; return false;" style="color: var(--text-muted); text-decoration: none;">Dismiss</a>
        </div>
    `;
    
    alertContainer.appendChild(alert);
    
    // Auto dismiss after 8 seconds
    setTimeout(() => {
        if (alert.parentElement) {
            alert.style.animation = 'slideOut 0.5s ease-in forwards';
            setTimeout(() => alert.remove(), 500);
        }
    }, 8000);
}

// Simulate random alerts
setTimeout(() => {
    createAlert('Alert: Egg Alternatives', 'Mentions increased 30% in the last 48 hours across food blogs.', 'var(--neon-cyan)');
}, 4000);

setTimeout(() => {
    createAlert('Volatility Spike', 'New EU AI regulations impacting enterprise SaaS user acquisitions.', 'var(--neon-red)');
}, 20000);
