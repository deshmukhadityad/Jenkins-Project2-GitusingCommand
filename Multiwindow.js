function openNewWindow(url) {
    window.open(url, '_blank', 'noopener,noreferrer');
}

const myButton = document.getElementById('openMultiple');

// Add a click event listener to the button
myButton.addEventListener('click', () => {
    // Open each URL synchronously to avoid pop-up blockers
    window.open('https://chatgpt.com/', '_blank', 'noopener,noreferrer');
    window.open('https://google.com/', '_blank', 'noopener,noreferrer');
    window.open('https://yahoo.com/', '_blank', 'noopener,noreferrer');
});

