// --- TRUTH AND DARE GAME SCRIPT ---
// This script handles the logic for a Truth and Dare game with different modes
// Normal challenges
const truths = [
    "What is the most embarrassing thing you've ever done?",
    "What's your biggest fear?",
    "If you could be any fictional character, who would you be?",
    "What is the weirdest food you have ever eaten?",
    "What's a secret you've never told anyone?",
    "What's your biggest pet peeve?",
    "Who is your celebrity crush?",
    "What is the last thing you Googled?",
    "What's your most used emoji?",
    'when was the last time you cried , and why???',
    'who is the person between us that you hate the most or less love??',
    'who is the prettier here do not choose yourself??',
    'what is your most embrassing moment?? ',
    'have ever lied to me???',
    'If you could swap lives with one of us for a day, who would it be?,and why??',
    'what is the one think you never told your parents??',
    'who is the person you baddly want to comeback to your life again???',
    'If you could be invisible for a day, what would you do?',
    'Have you ever been jealous of a friend?',
    'If you could be invisible for a day, what would you do?',
    'Have you ever pretended to like a gift you did not?',
    'What is the most embarrassing thing you have ever said in public?',
    'What is your biggest fear?',
    'Have you ever pretended to like a gift you did not?'
];

const dares = [
    "Do your best impression of a chicken.",
    "Sing the chorus of the last song you listened to.",
    "Let someone else on your right choose your phone's wallpaper for a day.",
    "Do 10 push-ups right now.",
    "Try to lick your elbow.",
    "Speak in a different accent for the next 3 rounds.",
    "Send a random text to the third contact in your phone.",
    "Make a weird face and keep it that way until the next person's turn.",
    "Attempt to juggle three random objects.",
    "Pretend to be a cat for 3 minute.",
    "Call someone and say only “I'm watching you” then hang up",
    "Do your best dance move for 1 minute.",
    "Speak in english with an indien accent for the next 3 rounds.",
    "Do your best evil laugh.",
    "Post a funny face selfie on your social media.",
    "Act like a baby until your next turn.",
    "Spin around 10 times and try to walk straight.",
    "Talk without moving your lips for the next 2 rounds.",
    "Whisper instead of talking until your next turn.",
    "Draw a mustache on your face with a pen (washable!).",
    "Act like a chicken and cluck around the room.",
    "Pretend to be a robot for 1 minute.",
    "Pretend you're a superhero and act out your powers.",
    "Imitate someone in the room until they guess who it is.",
    "Say everything in a dramatic movie trailer voice.",
    "Pretend you're a dog and ask for belly rubs.",
    "Do your best zombie walk around the room.",
    "Pretend you're underwater for 30 seconds.",
    "Act like you're riding an invisible horse.",
    "Pretend you're stuck in slow motion for 1 minute.",
    "Pretend to be a news reporter describing something ridiculous happening."
];

// Romantic challenges
const romanticTruths = [
    "What was your first kiss like?",
    "What is the most romantic thing you have ever done for someone?",
    "What's your favorite quality in a partner?",
    "What song reminds you of me?",
    "What's your ideal date?",
    "What's a secret you've never told me?",
];

const romanticDares = [
    "Give me a compliment without using any of my physical features.",
    "Let me post a picture of us on your social media.",
    "Write a short, cheesy love poem for me right now.",
    "Give me a 30-second back massage.",
    "Whisper a secret into my ear.",
];

// Funny challenges
const funnyTruths = [
    "What is the most ridiculous thing you've ever worn?",
    "What's a funny nickname you had as a kid?",
    "Tell a joke.",
    "What's the weirdest thing in your fridge right now?",
    "What's the last embarrassing text you sent?",
];

const funnyDares = [
    "Act like a monkey for 30 seconds.",
    "Do a silly dance.",
    "Try to touch your nose with your tongue.",
    "Talk like a pirate for the next round.",
    "Recite the alphabet backwards as fast as you can.",
];

// Anger challenges
const angerTruths = [
    "What's something that makes you instantly angry?",
    "What's a time you were so mad you cried?",
    "What's the most annoying habit a person can have?",
    "What's something you're secretly mad about right now?",
];

const angerDares = [
    "Scream into a pillow for 10 seconds.",
    "Punch the air as if you're a cartoon character.",
    "Complain about something for one minute straight.",
    "Pretend to be a mad scientist creating a potion.",
];

// Animal challenges
const animalTruths = [
    "If you could be any animal, what would you be and why?",
    "What's the strangest animal you've ever seen?",
    "What's your spirit animal?",
    "Have you ever had a pet do something really funny?",
];

const animalDares = [
    "Do your best animal sound impression.",
    "Walk around on all fours like an animal for 10 seconds.",
    "Imitate your pet's behavior for one minute.",
    "Pretend to be a cat asking for food.",
];


// --- GLOBAL STATE & ELEMENTS ---
// Changed to a string to hold the current mode
let currentMode = 'normal';

// Get references to the HTML elements
const truthButton = document.getElementById('get-truth');
const dareButton = document.getElementById('get-dare');
const gameTextElement = document.getElementById('game-text');

// New themed button references
const themedButtons = document.querySelectorAll('.themed-buttons button');
const romanticButton = document.getElementById('romantic-mode');
const funnyButton = document.getElementById('funny-mode');
const angerButton = document.getElementById('anger-mode');
const animalButton = document.getElementById('animal-mode');

// --- HELPER FUNCTION ---
// This function will get a random item from any array you give it
function getRandomItem(arr) {
    const randomIndex = Math.floor(Math.random() * arr.length);
    return arr[randomIndex];
}

// --- EVENT LISTENERS ---
// Function to handle the Truth and Dare button clicks
function handleChallengeClick(isTruth) {
    let challenges;
    if (isTruth) {
        switch (currentMode) {
            case 'romantic': challenges = romanticTruths; break;
            case 'funny': challenges = funnyTruths; break;
            case 'anger': challenges = angerTruths; break;
            case 'animal': challenges = animalTruths; break;
            default: challenges = truths;
        }
    } else {
        switch (currentMode) {
            case 'romantic': challenges = romanticDares; break;
            case 'funny': challenges = funnyDares; break;
            case 'anger': challenges = angerDares; break;
            case 'animal': challenges = animalDares; break;
            default: challenges = dares;
        }
    }

    const newChallenge = getRandomItem(challenges);
    gameTextElement.textContent = newChallenge;

    // Re-apply animation
    gameTextElement.classList.remove('active');
    void gameTextElement.offsetWidth;
    gameTextElement.classList.add('active');
}

// Event listener for the "Truth" button
truthButton.addEventListener('click', () => handleChallengeClick(true));

// Event listener for the "Dare" button
dareButton.addEventListener('click', () => handleChallengeClick(false));

// Function to handle clicks on the themed mode buttons
function handleThemedButtonClick(mode, button) {
    // If the same mode button is clicked again, disable it
    if (currentMode === mode) {
        currentMode = 'normal';
        button.classList.remove('active-mode');
        gameTextElement.textContent = "Mode is OFF. Click a button to start the fun!";
    } else {
        // Otherwise, set the new mode and highlight the button
        currentMode = mode;

        // First, remove the 'active-mode' class from all other buttons
        themedButtons.forEach(btn => btn.classList.remove('active-mode'));

        // Then, add the 'active-mode' class to the clicked button
        button.classList.add('active-mode');
        gameTextElement.textContent = `${mode.charAt(0).toUpperCase() + mode.slice(1)} Mode is ON! Now click Truth or Dare.`;
    }
}

// Event listener for the romantic mode button
romanticButton.addEventListener('click', () => handleThemedButtonClick('romantic', romanticButton));

// Event listener for the funny mode button
funnyButton.addEventListener('click', () => handleThemedButtonClick('funny', funnyButton));

// Event listener for the anger mode button
angerButton.addEventListener('click', () => handleThemedButtonClick('anger', angerButton));

// Event listener for the animal mode button
animalButton.addEventListener('click', () => handleThemedButtonClick('animal', animalButton));

