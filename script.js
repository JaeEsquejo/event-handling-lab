// Subtask 4.1: Access DOM Elements
const clickBtn = document.getElementById('click-btn');
const hoverBox = document.getElementById('hover-box');
const nameInput = document.getElementById('name-input');
const colorSelect = document.getElementById('color-select');
const userForm = document.getElementById('user-form');
const message = document.getElementById('message');
const keyDisplay = document.getElementById('key-display');

// Subtask 4.2: Click Event
clickBtn.addEventListener('click', () => {
    message.innerText = "Button was clicked!";
});

// Subtask 4.3: Input and Change Events
nameInput.addEventListener('input', (e) => {
    message.innerText = `Typing: ${e.target.value}`;
});

colorSelect.addEventListener('change', (e) => {
    document.body.style.backgroundColor = e.target.value;
});

// Subtask 4.4: Submit Event (Prevent Reload)
userForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop page from refreshing
    alert(`Form submitted with name: ${nameInput.value}`);
});

// Subtask 4.5: Keyup Event
document.addEventListener('keyup', (e) => {
    keyDisplay.innerText = `Last key: ${e.key}`;
});

// Subtask 4.6: Mouseover and Mouseout
hoverBox.addEventListener('mouseover', () => {
    hoverBox.style.backgroundColor = '#3498db';
    hoverBox.innerText = "I'm Blue now!";
});

hoverBox.addEventListener('mouseout', () => {
    hoverBox.style.backgroundColor = '#e0e0e0';
    hoverBox.innerText = "Hover Over Me";
});

// Subtask 4.7: Focus and Blur
nameInput.addEventListener('focus', () => {
    nameInput.classList.add('highlight');
});

nameInput.addEventListener('blur', () => {
    nameInput.classList.remove('highlight');
});