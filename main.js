document.addEventListener("DOMContentLoaded", function () {
const canvas = document.getElementById("canvas");
    const envelope = document.getElementById("envelope");
    const orbit = document.getElementById("orbit");
    const btn = document.getElementById("toggleBtn");
    const textDiv = document.getElementById("text");

    let isOpen = false;
    let typingTimeout = null;
    let isTyping = false;

    function typeWriter(text, i = 0) {
        if (!isOpen) return;

        if (i < text.length) {
            textDiv.innerHTML += text.charAt(i);
            typingTimeout = setTimeout(function () {
                typeWriter(text, i + 1);
            }, 20);
        } else {
            isTyping = false;
        }
    }

    function resetTyping() {
        clearTimeout(typingTimeout);
        typingTimeout = null;
        isTyping = false;
        textDiv.innerHTML = "";
    }

    function toggleEnvelope() {

        if (isTyping) return;

        if (!isOpen) {
            isOpen = true;
            isTyping = true;

            envelope.classList.add("open");
            btn.textContent = "Close";

            if (orbit) {
                orbit.style.animation = "none";
            }

            resetTyping();

            setTimeout(function () {
                typeWriter(letterContent);
            }, 600);

        } else {

            isOpen = false;

            envelope.classList.remove("open");
            btn.textContent = "Open";

            resetTyping();

            if (orbit) {
                orbit.style.animation = "spin3D 8s linear infinite";
            }
        }
    }
    btn.addEventListener("click", toggleEnvelope);
    btn.addEventListener("touchstart", function(e){
        e.preventDefault();
        toggleEnvelope();
    });

});