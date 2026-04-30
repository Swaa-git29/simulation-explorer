// --- Glitch System ---
let anomalyCount = 0;
const glitchCountEl = document.getElementById('glitch-count');
const anomalyCounter = document.querySelector('.anomaly-counter');
const body = document.body;

function triggerGlitch(severity = 1) {
    anomalyCount++;
    glitchCountEl.innerText = anomalyCount;
    anomalyCounter.classList.add('anomaly-visible');

    if (severity === 1) {
        body.classList.add('glitch-flicker');
        setTimeout(() => body.classList.remove('glitch-flicker'), 200);
    } else if (severity === 2) {
        body.classList.add('glitch-active');
        setTimeout(() => body.classList.remove('glitch-active'), 500);
    }
}

// Escalate glitches over time
let startTime = Date.now();
setInterval(() => {
    const elapsed = (Date.now() - startTime) / 1000;
    
    if (elapsed > 8 && Math.random() > 0.8) triggerGlitch(1);
    if (elapsed > 30 && Math.random() > 0.7) triggerGlitch(2);
    if (elapsed > 60) {
        document.getElementById('debugger-overlay').classList.remove('hidden');
    }
}, 3000);

// --- Quantum Lab ---
const particle = document.getElementById('particle');
const observeBtn = document.getElementById('observe-btn');
let observed = false;

observeBtn.addEventListener('click', () => {
    observed = !observed;
    if (observed) {
        particle.style.animation = 'none';
        particle.style.filter = 'none';
        particle.style.background = 'var(--academic-blue)';
        observeBtn.innerText = 'RESET WAVEFUNCTION';
        triggerGlitch(1);
    } else {
        particle.style.animation = 'jitter 0.1s infinite';
        particle.style.filter = 'blur(5px)';
        particle.style.background = 'radial-gradient(circle, var(--academic-blue), transparent)';
        observeBtn.innerText = 'OBSERVE PARTICLE';
    }
});

// --- Physics Sliders ---
const sliders = document.querySelectorAll('.phys-slider');
sliders.forEach(slider => {
    slider.addEventListener('input', (e) => {
        const val = e.target.value;
        if (val < 20 || val > 180) {
            triggerGlitch(2);
            document.body.style.transform = `skew(${(val-100)/10}deg)`;
        } else {
            document.body.style.transform = 'none';
        }
    });
});

// --- Source Toggle ---
const codeLayer = document.getElementById('code-layer');
const toggleBtn = document.getElementById('toggle-source');

toggleBtn.addEventListener('click', () => {
    codeLayer.classList.toggle('hidden');
    if (!codeLayer.classList.contains('hidden')) {
        toggleBtn.innerText = 'RETURN TO REALITY';
        body.style.overflow = 'hidden';
    } else {
        toggleBtn.innerText = 'VIEW SOURCE OF REALITY';
        body.style.overflow = 'auto';
        triggerGlitch(2);
    }
});

// --- Debugger Log Update ---
const debugLog = document.querySelector('.debug-log');
window.addEventListener('scroll', () => {
    if (!document.getElementById('debugger-overlay').classList.contains('hidden')) {
        const div = document.createElement('div');
        div.innerText = `[SYSTEM] SCROLL_COORD: ${window.pageYOffset}px`;
        debugLog.appendChild(div);
        if (debugLog.children.length > 5) debugLog.removeChild(debugLog.firstChild);
    }
});

// Reboot sequence after 8 minutes (simulated here as 2 minutes for demo)
setTimeout(() => {
    const rebootDiv = document.createElement('div');
    rebootDiv.style.position = 'fixed';
    rebootDiv.style.top = '0';
    rebootDiv.style.left = '0';
    rebootDiv.style.width = '100%';
    rebootDiv.style.height = '100%';
    rebootDiv.style.background = 'white';
    rebootDiv.style.zIndex = '10000';
    rebootDiv.style.display = 'flex';
    rebootDiv.style.justifyContent = 'center';
    rebootDiv.style.alignItems = 'center';
    rebootDiv.style.fontSize = '2rem';
    rebootDiv.innerText = 'REBOOTING SIMULATION...';
    
    document.body.appendChild(rebootDiv);
    setTimeout(() => location.reload(), 2000);
}, 120000); 


// --- Procedural Ambient Audio Engine ---
const AmbientAudio = (() => {
    let ctx = null;
    let initialized = false;

    const init = () => {
        if (initialized) return;
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        
        // Create a deep drone
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(55, ctx.currentTime); // A1 note

        lfo.frequency.setValueAtTime(0.5, ctx.currentTime);
        lfoGain.gain.setValueAtTime(10, ctx.currentTime);
        
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 2);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        lfo.start();
        initialized = true;
    };

    return {
        start: () => {
            if (ctx && ctx.state === 'suspended') ctx.resume();
            init();
        }
    };
})();

// Trigger on first interaction
['click', 'scroll', 'keydown'].forEach(evt => {
    window.addEventListener(evt, () => AmbientAudio.start(), { once: true });
});
