const codeInput = document.getElementById('code-input');
const highlightedCode = document.getElementById('highlighted-code');
const overlayLayer = document.getElementById('overlay-layer');
const streakCountElem = document.getElementById('streak-count');
const bugsCountElem = document.getElementById('bugs-count');

// Login Elements
const loginScreen = document.getElementById('login-screen');
const userNameInput = document.getElementById('user-name');
const userMobileInput = document.getElementById('user-mobile');
const userEmailInput = document.getElementById('user-email');
const getOtpBtn = document.getElementById('get-otp-btn');
const otpSection = document.getElementById('otp-section');
const otpInput = document.getElementById('otp-input');
const verifyOtpBtn = document.getElementById('verify-otp-btn');
const userProfileDisplay = document.getElementById('user-profile-display');

// Leaderboard Elements
const leaderboardBtn = document.getElementById('leaderboard-btn');
const leaderboardModal = document.getElementById('leaderboard-modal');
const closeLbBtn = document.getElementById('close-lb-btn');
const lbUserName = document.getElementById('lb-user-name');
const lbUserScore = document.getElementById('lb-user-score');

let streak = 0;
let bugsZapped = 0;
let userScore = 0;

// Handle Get OTP Click
getOtpBtn.addEventListener('click', () => {
    const name = userNameInput.value.trim();
    const mobile = userMobileInput.value.trim();
    const email = userEmailInput.value.trim();

    if (!name || !mobile || !email) {
        alert('Kripya apne sabhi details (Name, Mobile, Email) bharein!');
        return;
    }

    alert('OTP bhej diya gaya hai! Testing ke liye OTP hai: 1234');
    otpSection.classList.remove('hidden');
    getOtpBtn.style.display = 'none';
});

// Handle Verify OTP Click
verifyOtpBtn.addEventListener('click', () => {
    const enteredOtp = otpInput.value.trim();

    if (enteredOtp === '1234') {
        const name = userNameInput.value;
        alert('Login Safal raha! Swagat hai ' + name);
        userProfileDisplay.textContent = '👤 ' + name;
        lbUserName.textContent = name;
        loginScreen.classList.add('hidden');
    } else {
        alert('Galat OTP hai! Kripya "1234" daalein.');
    }
});

// Leaderboard Toggle
leaderboardBtn.addEventListener('click', () => {
    leaderboardModal.classList.remove('hidden');
});

closeLbBtn.addEventListener('click', () => {
    leaderboardModal.classList.add('hidden');
});

function analyzeCode() {
    const text = codeInput.value;
    let escaped = text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    highlightedCode.innerHTML = escaped;
    overlayLayer.innerHTML = '';
    findBugs(text);
}

// Improved Global Bug Finder (Poore code ke sabhi unclosed brackets ek sath dhoondhega)
function findBugs(text) {
    let stack = [];

    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        if (char === '{' || char === '(' || char === '[') {
            stack.push({ char, index: i });
        } else if (char === '}' || char === ')' || char === ']') {
            if (stack.length === 0) {
                createBugElement(i, 1);
            } else {
                stack.pop();
            }
        }
    }

    // Jo brackets band nahi hue, un sabhi par bug highlight dikhayega
    stack.forEach(b => {
        createBugElement(b.index, 1);
    });
}

function createBugElement(startIndex, length) {
    const bugSpan = document.createElement('span');
    bugSpan.className = 'bug-highlight';
    bugSpan.textContent = codeInput.value.substr(startIndex, length) || '⚡';
    
    bugSpan.addEventListener('click', (e) => {
        e.stopPropagation();
        streak++;
        bugsZapped++;
        userScore += 10;
        
        streakCountElem.textContent = `${streak} 🔥`;
        bugsCountElem.textContent = bugsZapped;
        lbUserScore.textContent = `${userScore} pts 🔥`;
        
        bugSpan.style.backgroundColor = 'rgba(16, 185, 129, 0.4)';
        setTimeout(() => bugSpan.remove(), 300);
    });

    overlayLayer.appendChild(bugSpan);
}

codeInput.addEventListener('input', analyzeCode);
