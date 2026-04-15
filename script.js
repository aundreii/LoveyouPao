document.addEventListener('DOMContentLoaded', () => {
    const capybaraContainer = document.getElementById('capybara-container');
    const heartsContainer = document.querySelector('.hearts-container');
    const starsContainer = document.querySelector('.stars');

    // More realistic (but still pixelated) front-facing capybara SVG template
    const capybaraSVG = `
        <svg width="200" height="180" viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" style="image-rendering: pixelated;">
            <!-- Body Shadow (for depth) -->
            <rect x="25" y="45" width="70" height="40" fill="#5D3E24" rx="10" />
            <!-- Main Body -->
            <rect x="30" y="40" width="60" height="45" fill="#8B5E3C" rx="12" />
            <!-- Body Highlight -->
            <rect x="35" y="42" width="50" height="10" fill="#A67B5B" rx="5" />
            
            <!-- Head Shadow -->
            <rect x="35" y="18" width="50" height="35" fill="#5D3E24" rx="8" />
            <!-- Main Head (Rounded) -->
            <rect x="40" y="15" width="40" height="35" fill="#8B5E3C" rx="10" />
            <!-- Head Highlight -->
            <rect x="45" y="17" width="30" height="8" fill="#A67B5B" rx="4" />
            
            <!-- Ears -->
            <rect x="38" y="12" width="12" height="12" fill="#5D3E24" rx="3" />
            <rect x="70" y="12" width="12" height="12" fill="#5D3E24" rx="3" />
            <rect x="41" y="15" width="6" height="6" fill="#8B5E3C" />
            <rect x="73" y="15" width="6" height="6" fill="#8B5E3C" />
            
            <!-- Muzzle Area (Lighter brown) -->
            <rect x="45" y="32" width="30" height="15" fill="#A67B5B" rx="6" />
            
            <!-- Eyes (With highlights) -->
            <rect x="48" y="26" width="6" height="6" fill="#1a1a1a" rx="1" />
            <rect x="52" y="27" width="2" height="2" fill="#fff" />
            <rect x="66" y="26" width="6" height="6" fill="#1a1a1a" rx="1" />
            <rect x="70" y="27" width="2" height="2" fill="#fff" />
            
            <!-- Nose/Muzzle detail -->
            <rect x="54" y="38" width="12" height="6" fill="#3D2B1F" rx="2" />
            <rect x="58" y="44" width="4" height="4" fill="#3D2B1F" />
            
            <!-- Legs (More detailed) -->
            <rect x="35" y="82" width="15" height="10" fill="#4B2C16" rx="3" />
            <rect x="70" y="82" width="15" height="10" fill="#4B2C16" rx="3" />
            
            <!-- Heart held by capybara -->
            <g class="held-heart-group">
                <path d="M60 55 C 60 45, 80 45, 80 60 C 80 75, 60 85, 60 95 C 60 85, 40 75, 40 60 C 40 45, 60 45, 60 55" fill="#FF4D6D" stroke="#fff" stroke-width="2" class="held-heart" />
            </g>
        </svg>
    `;

    // Create 2 hugging capybaras
    function createCapybaras() {
        capybaraContainer.innerHTML = '';
        for (let i = 0; i < 2; i++) {
            const capyWrapper = document.createElement('div');
            capyWrapper.className = `capybara-wrapper ${i === 0 ? 'left' : 'right'}`;
            const capy = document.createElement('div');
            capy.className = 'capybara';
            capy.innerHTML = capybaraSVG;
            
            // Initial positioning is now handled by CSS classes 'left' and 'right'
            capy.style.animationDelay = `${i * 0.3}s`;
            
            capyWrapper.appendChild(capy);
            capybaraContainer.appendChild(capyWrapper);
        }
    }

    createCapybaras();

    // Removed the resize listener that was re-rendering everything

    // Function to create floating hearts
    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'heart-floating';
        const size = Math.random() * 20 + 10;
        heart.innerHTML = `
            <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
        `;
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.bottom = '-20px';
        heart.style.color = `rgba(255, ${Math.random() * 100 + 100}, ${Math.random() * 100 + 150}, ${Math.random() * 0.4 + 0.3})`;
        heart.style.animation = `floatUp ${Math.random() * 4 + 3}s linear forwards`;
        
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 7000);
    }

    // Function to create sparkles
    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + 'vw';
        sparkle.style.top = Math.random() * 100 + 'vh';
        sparkle.style.animation = `sparkleAnim ${Math.random() * 1 + 0.5}s infinite alternate`;
        starsContainer.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 2000);
    }

    // Add CSS for floating hearts and sparkles
    const style = document.createElement('style');
    style.innerHTML = `
        .heart-floating {
            position: absolute;
            pointer-events: none;
            z-index: 1;
        }
        @keyframes floatUp {
            0% { transform: translateY(0) scale(1) rotate(0deg); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-110vh) scale(1.5) rotate(360deg); opacity: 0; }
        }
        .sparkle {
            position: absolute;
            width: 4px;
            height: 4px;
            background: white;
            border-radius: 50%;
            pointer-events: none;
            box-shadow: 0 0 10px white;
        }
        @keyframes sparkleAnim {
            from { transform: scale(0); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
        .held-heart {
            animation: pulseHeart 0.6s infinite alternate ease-in-out;
            transform-origin: center;
        }
        @keyframes pulseHeart {
            from { transform: scale(1) translateY(0); }
            to { transform: scale(1.15) translateY(-5px); }
        }
    `;
    document.head.appendChild(style);

    setInterval(createHeart, 400);
    setInterval(createSparkle, 200);

    // Gengar surprise marching
    const gengarContainer = document.getElementById('gengar-container');
    const gengarSVG = `
        <svg width="120" height="120" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="image-rendering: pixelated;">
            <!-- Spikes (Ears/Horns) -->
            <path d="M25 25 L 15 5 L 40 20 Z" fill="#4B0082" />
            <path d="M75 25 L 85 5 L 60 20 Z" fill="#4B0082" />
            
            <!-- Arms -->
            <path d="M20 55 L 5 45 L 5 65 L 20 65 Z" fill="#4B0082" />
            <path d="M80 55 L 95 45 L 95 65 L 80 65 Z" fill="#4B0082" />

            <!-- Main Body (More egg-shaped for full body) -->
            <path d="M50 20 C 25 20, 15 40, 15 65 C 15 85, 30 95, 50 95 C 70 95, 85 85, 85 65 C 85 40, 75 20, 50 20" fill="#4B0082" />
            
            <!-- Legs -->
            <rect x="30" y="90" width="12" height="8" fill="#4B0082" rx="2" />
            <rect x="58" y="90" width="12" height="8" fill="#4B0082" rx="2" />

            <!-- Eyes -->
            <rect x="35" y="45" width="10" height="10" fill="#FF0000" rx="2" />
            <rect x="55" y="45" width="10" height="10" fill="#FF0000" rx="2" />
            <!-- Eye Highlights -->
            <rect x="42" y="47" width="2" height="2" fill="#fff" />
            <rect x="62" y="47" width="2" height="2" fill="#fff" />
            
            <!-- Grin -->
            <path d="M30 65 Q 50 85, 70 65 L 70 60 Q 50 80, 30 60 Z" fill="#fff" />
            <!-- Teeth Lines -->
            <rect x="38" y="65" width="2" height="10" fill="#4B0082" opacity="0.2" />
            <rect x="49" y="68" width="2" height="10" fill="#4B0082" opacity="0.2" />
            <rect x="60" y="65" width="2" height="10" fill="#4B0082" opacity="0.2" />
        </svg>
    `;

    function addGengar() {
        const gengar = document.createElement('div');
        gengar.className = 'gengar';
        gengar.innerHTML = gengarSVG;
        gengarContainer.appendChild(gengar);
    }

    // Add Gengar initially
    addGengar();

    // Snorlax surprise
    const snorlaxContainer = document.getElementById('snorlax-container');
    const surpriseButton = document.getElementById('surprise-button');
    
    const snorlaxSVG = `
        <div class="speech-bubble" id="snorlax-bubble">The person who made this loves you a lot!</div>
        <svg width="250" height="250" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="image-rendering: pixelated;">
            <!-- Body -->
            <rect x="20" y="40" width="60" height="50" fill="#2D4F5C" rx="15" /> <!-- Teal/Blue body -->
            <rect x="25" y="45" width="50" height="40" fill="#E8D5B5" rx="15" /> <!-- Cream belly -->
            
            <!-- Head -->
            <rect x="30" y="15" width="40" height="35" fill="#2D4F5C" rx="15" />
            <rect x="35" y="22" width="30" height="25" fill="#E8D5B5" rx="12" /> <!-- Cream face -->
            
            <!-- Ears -->
            <rect x="32" y="10" width="8" height="10" fill="#2D4F5C" rx="2" />
            <rect x="60" y="10" width="8" height="10" fill="#2D4F5C" rx="2" />
            
            <!-- Eyes (Closed) -->
            <rect x="42" y="28" width="6" height="2" fill="#1a1a1a" />
            <rect x="52" y="28" width="6" height="2" fill="#1a1a1a" />
            
            <!-- Mouth (Closed line) -->
            <rect x="45" y="38" width="10" height="1.5" fill="#1a1a1a" />
            
            <!-- Teeth (Tiny fangs) -->
            <rect x="46" y="36.5" width="2" height="2" fill="#fff" />
            <rect x="52" y="36.5" width="2" height="2" fill="#fff" />
            
            <!-- Hands -->
            <rect x="15" y="50" width="12" height="12" fill="#2D4F5C" rx="4" />
            <rect x="73" y="50" width="12" height="12" fill="#2D4F5C" rx="4" />
            
            <!-- Feet -->
            <rect x="30" y="85" width="15" height="10" fill="#E8D5B5" rx="4" />
            <rect x="55" y="85" width="15" height="10" fill="#E8D5B5" rx="4" />
            <!-- Foot pads -->
            <rect x="34" y="88" width="7" height="4" fill="#8B5E3C" rx="2" />
            <rect x="59" y="88" width="7" height="4" fill="#8B5E3C" rx="2" />
        </svg>
    `;
    snorlaxContainer.innerHTML = snorlaxSVG;

    surpriseButton.addEventListener('click', () => {
        const bubble = document.getElementById('snorlax-bubble');
        if (snorlaxContainer.classList.contains('show')) {
            bubble.classList.remove('show');
            setTimeout(() => snorlaxContainer.classList.remove('show'), 500);
        } else {
            snorlaxContainer.classList.add('show');
            setTimeout(() => bubble.classList.add('show'), 1000);
        }
    });

    // Blowing kiss interaction
    const kissButton = document.getElementById('kiss-button');
    kissButton.addEventListener('click', () => {
        const wrappers = document.querySelectorAll('.capybara-wrapper');
        const randomCapy = wrappers[Math.floor(Math.random() * wrappers.length)];
        
        if (!randomCapy.classList.contains('kissing')) {
            randomCapy.classList.add('kissing');
            
            // Create a "blowing kiss" heart
            setTimeout(() => {
                const kissHeart = document.createElement('div');
                kissHeart.className = 'screen-kiss';
                kissHeart.innerHTML = '💋';
                document.body.appendChild(kissHeart);
                
                setTimeout(() => kissHeart.remove(), 1000);
            }, 1000); // Trigger when capybara is at peak scale

            // Remove class after animation
            setTimeout(() => {
                randomCapy.classList.remove('kissing');
            }, 2000);
        }
    });
});
