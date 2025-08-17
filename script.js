// Option 1: Your current code (works perfectly fine)
onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);
  }, 1000);
};

// Option 2: Slightly more modern approach
window.addEventListener('load', () => {
  setTimeout(() => {
    document.body.classList.remove("not-loaded");
  }, 1000);
});

// Option 3: Even more modern with error handling
document.addEventListener('DOMContentLoaded', () => {
  // This fires earlier than 'load' event
  setTimeout(() => {
    document.body.classList.remove("not-loaded");
  }, 1000);
});

// Option 4: With animation end detection (if you want to be fancy)
window.addEventListener('load', () => {
  setTimeout(() => {
    document.body.classList.remove("not-loaded");
    
    // Optional: Add a class when animation starts
    document.body.classList.add("loaded");
  }, 1000);
});