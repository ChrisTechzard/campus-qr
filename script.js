const statusText = document.getElementById("status");
const progressBar = document.getElementById("progress");
const percentage = document.getElementById("percentage");
const terminal = document.getElementById("terminal");
const result = document.getElementById("result");

const messages = [
    "Connecting to diagnostic system...",
    "Checking device status...",
    "Analyzing connection...",
    "Scanning user...",
    "Checking curiosity levels...",
    "Processing results..."
];

let progress = 0;
let messageIndex = 0;

const scan = setInterval(() => {

    progress += 2;

    if (progress > 100) {
        progress = 100;
    }

    progressBar.style.width = progress + "%";
    percentage.textContent = progress + "%";

    const newMessageIndex = Math.min(
        Math.floor(progress / 17),
        messages.length - 1
    );

    if (newMessageIndex !== messageIndex) {

        messageIndex = newMessageIndex;

        statusText.textContent = messages[messageIndex];

        const line = document.createElement("p");

        line.textContent = "> " + messages[messageIndex];

        terminal.appendChild(line);
    }

    if (progress >= 100) {

        clearInterval(scan);

        setTimeout(() => {

            statusText.textContent = "DIAGNOSTIC COMPLETE";

result.innerHTML = `
    <div class="result-box">

        <div class="result-icon">
            👀
        </div>

        <h2>CURIOUS HUMAN DETECTED</h2>

        <p>
            You scanned the QR code...
        </p>

        <p>
            You waited for the diagnostic...
        </p>

        <div class="gotcha">
            😂 GOTCHA!
        </div>

        <p class="safe">
            Your device is completely fine.
        </p>

        <div class="final-message">
            <h3>WAIT... ONE LAST THING 👀</h3>

            <p>
                Since you came this far,
                you might as well check out
                Chris Techzard.
            </p>
        </div>

        <div class="social-buttons">

            <a
                href="https://www.tiktok.com/@chris.techzard"
                class="follow-button"
                target="_blank"
                rel="noopener noreferrer"
            >
                🎵 Follow on TikTok
            </a>

            <a
                href="https://www.youtube.com/@Techzardhub"
                class="follow-button youtube-button"
                target="_blank"
                rel="noopener noreferrer"
            >
                ▶️ Subscribe on YouTube
            </a>

        </div>

        <p class="exit-note">
            You survived the scan. 😂
        </p>

    </div>
`;

        }, 1000);
    }

}, 100);