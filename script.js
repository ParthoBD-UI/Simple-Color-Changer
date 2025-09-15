// ১. প্রয়োজনীয় জিনিসপত্র গুছিয়ে নেওয়া
const magicButton = document.getElementById('magic-button'); // আমাদের বাটন
const colorCodeText = document.getElementById('color-code'); // রঙের কোড দেখানোর জায়গা
const pageBody = document.body; // পুরো পেইজ

// রঙের বাক্সে থাকা অক্ষরগুলো
const colorPalette = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F'];

// ২. জাদুর বাটনে শক্তি দেওয়া (Event Listener)
magicButton.addEventListener('click', function() {
    // এই ফাংশনের ভেতরের কোড তখনই কাজ করবে যখন বাটনে ক্লিক করা হবে

    // ৩. নতুন রঙ তৈরি করার প্রক্রিয়া
    let newColor = '#'; // প্রতিটি হেক্স কোড '#' দিয়ে শুরু হয়

    // আমরা ৬ বার একটি করে র‍্যান্ডম অক্ষর নেব
    for (let i = 0; i < 6; i++) {
        // চোখ বন্ধ করে রঙের বাক্স থেকে যেকোনো একটি অক্ষর তুলে আনা
        const randomIndex = Math.floor(Math.random() * colorPalette.length);
        newColor += colorPalette[randomIndex];
    }
    
    // ৪. জাদু প্রয়োগ করা
    pageBody.style.backgroundColor = newColor; // পেইজের ব্যাকগ্রাউন্ডে নতুন রঙ দেওয়া
    colorCodeText.textContent = newColor; // স্ক্রিনে নতুন রঙের কোড দেখানো
});