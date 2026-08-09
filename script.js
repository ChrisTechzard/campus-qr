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
                        You waited for the scan...
                    </p>

                    <p>
                        And you actually thought something
                        was happening. 😂
                    </p>

                    <div class="gotcha">
                        😂 GOTCHA!
                    </div>

                    <p class="safe">
                        Don't worry. Your device is completely fine.
                    </p>

                   <div class="social-buttons">

    <a
        href="https://www.tiktok.com/@chris.techzard"
        class="follow-button"
        target="_blank"
    >
        🎵 Follow on TikTok
    </a>

    <a
        href="https://www.youtube.com/@Techzardhub"
        class="follow-button youtube-button"
        target="_blank"
    >
        ▶️ Subscribe on YouTube
    </a>

</div>
                </div>
            `;

        }, 1000);
    }

}, 100);