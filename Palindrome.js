// Oluwatobiloba Kazeem, 7/20/2025
// Get the form and output elements
const form = document.getElementById('palindromeForm');
const output = document.getElementById('output');
// Create function to check palindrome
function checkPalindrome(input) {
    // Remove spaces and make lowercase
    const cleaned = input.replace(/\s+/g, '').toLowerCase();
    // Reverse the cleaned string
    const reversed = cleaned.split('').reverse().join('');
    // Compare and return result
    return cleaned === reversed;
}
// Event to handle form submission
form.onsubmit = function(e) {
    // Prevent page reload on form submit
    e.preventDefault();
    // Get the value entered by user
    const userText = document.getElementById('userInput').value;
    // Check if palindrome and display result
    if (checkPalindrome(userText)) {
        output.innerHTML += `<p>"${userText}" is a Palindrome!</p>`;
    } else {
        output.innerHTML += `<p>"${userText}" is NOT a Palindrome!</p>`;
    }
    // Reset input box for next entry
    document.getElementById('userInput').value = '';
};