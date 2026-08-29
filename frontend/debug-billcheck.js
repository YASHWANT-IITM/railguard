// Quick test script for Bill Check
// Run this in browser console to debug

console.log("=== Bill Check Debug ===");

// Check if elements exist
const pantryBtn = document.querySelector('button:contains("Onboard Pantry")');
const stationBtn = document.querySelector('button:contains("Station Vendor")');
const officialInput = document.querySelector('input[value*="₹"]');

console.log("Pantry button:", pantryBtn ? "Found" : "Missing");
console.log("Station button:", stationBtn ? "Found" : "Missing");
console.log("Official input:", officialInput ? officialInput.value : "Not found");

// Test click
console.log("Click pantry button and check if official rate updates");
    