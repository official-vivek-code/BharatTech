function speak(text) {
    const utterance = new SpeechSynthesisUtterance(text);

    speechSynthesis.speak(utterance);
}

// Ensure it can be used within the injected tab
window.speak = speak;
