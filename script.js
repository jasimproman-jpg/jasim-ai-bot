let chat = document.getElementById("chat");

function addMessage(text, className) {
    let div = document.createElement("div");
    div.classList.add("msg", className);
    div.innerText = text;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}

// Typing effect
function typeMessage(text) {
    let div = document.createElement("div");
    div.classList.add("msg", "ai");
    chat.appendChild(div);

    let i = 0;
    let interval = setInterval(() => {
        div.innerText += text[i];
        i++;
        chat.scrollTop = chat.scrollHeight;

        if (i >= text.length) clearInterval(interval);
    }, 20);
}

function sendMessage() {
    let input = document.getElementById("userInput");
    let msg = input.value.trim();
    if (msg === "") return;

    addMessage(msg, "user");

    let lower = msg.toLowerCase();
    let response = "I don't know that yet.";

    // ================= MATH =================
    try {
        let result = eval(msg);
        if (!isNaN(result)) response = "🧮 " + result;
    } catch {}

    // ================= TEACH =================
    if (lower.startsWith("teach:")) {
        let data = msg.substring(6);
        let parts = data.split("=");

        if (parts.length === 2) {
            localStorage.setItem(parts[0].trim().toLowerCase(), parts[1].trim());
            response = "🧠 Learned!";
        }
    }

    // ================= MEMORY =================
    let memory = localStorage.getItem(lower);
    if (memory) response = memory;

    // ================= CHAT =================
    else if (lower.includes("hi") || lower.includes("hello")) response = "Hello Jasim 👋";
    else if (lower.includes("how are you")) response = "I'm fine 😄";
    else if (lower.includes("who made you")) response = "Jasim made me 🤖";
    else if (lower.includes("bye")) response = "Goodbye 👋";
    else if (lower.includes("capital of usa")) response = "Washington D.C.";
    else if (lower.includes("how many states in usa")) response = "50 states 🇺🇸";
    else if (lower.includes("cricket")) response = "🏏 Cricket is awesome!";
    else if (lower.includes("game")) response = "🎮 I love games!";

    setTimeout(() => {
        typeMessage(response);
    }, 500);

    input.value = "";
}

// Enter key
document.addEventListener("keydown", e => {
    if (e.key === "Enter") sendMessage();
});

// Clear chat
function clearChat() {
    chat.innerHTML = "";
}