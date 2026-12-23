const challenges = {

    "JACKFWEH": {
        number: "1",
        title: "STARTING WITH A CLASSIC",
        description: "Provide a fit pic with an album recommendation, making the two of them match.",
        modifier: "Modifier: None"
    },

    "DREWFWEH": {
        number: "CHALLENGES COMPLETE",
        title: "There are no more challenges",
        description: "No like actually, you're done...",
        modifier: "Modifier: None"
    },

    "ZEBFWEH": {
        number: "5",
        title: "BUNDLE OF JOY",
        description: "Age regress while either: clubbing in the La Feria Club/at the Termas Geometricas in Panguipulli/wine tasting in the Casablanca Valley.",
        modifier: "Modifier: Limited Time - you have until December 30th 2026 22:40pm to complete this challenge, otherwise you'll be sent back to the previous challenge."
    },

    "ENDRYLFWEH": {
        number: "2",
        title: "E G G",
        description: "Cook an egg in a way nobody else in the Quiz Victims GC has",
        modifier: "Modifier: Limited Time - you have until December 30th 2026 11:10pm to complete this challenge, otherwise you'll be sent back to the previous challenge."
    },

    "HAMZAFWEH": {
        number: "4",
        title: "TRAINING ARC",
        description: "Log at least 5 workouts on Hevy",
        modifier: "Modifier: Double Points"
    }

};


function showChallenge() {

    // Get the code entered by the user

    const code = document
        .getElementById("code-input")
        .value
        .trim()
        .toUpperCase();


    // Find the challenge associated with the code

    const challenge = challenges[code];


    // If the code doesn't exist

    if (!challenge) {

        document.getElementById("error-message").textContent =
            "Invalid code. Please try again.";

        document
            .getElementById("challenge-section")
            .classList.add("hidden");

        return;
    }


    // Clear error message

    document.getElementById("error-message").textContent = "";


    // Display challenge number

    document.getElementById("challenge-number").textContent =
        challenge.number;


    // Display challenge title

    document.getElementById("challenge-title").textContent =
        challenge.title;


    // Display challenge description

    document.getElementById("challenge-description").textContent =
        challenge.description;


    // Display modifier

    document.getElementById("challenge-modifier").textContent =
        challenge.modifier;


    // Show challenge

    document
        .getElementById("challenge-section")
        .classList.remove("hidden");


    // Hide login screen

    document
        .getElementById("login-section")
        .classList.add("hidden");

}