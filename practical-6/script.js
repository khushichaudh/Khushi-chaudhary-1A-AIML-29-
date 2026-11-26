
// Function to fetch random joke
async function getJoke() {

    const jokeElement = document.getElementById("joke");
    const button = document.getElementById("jokeBtn");

    try {

        // Show loading message
        jokeElement.textContent = "Loading a funny joke...";

        button.disabled = true;

        // Fetch data from API
        const response = await fetch(
            "https://official-joke-api.appspot.com/random_joke"
        );

        // Check API response
        if (!response.ok) {
            throw new Error("Failed to fetch joke");
        }

        // Convert response into JSON
        const data = await response.json();

        // Display joke
        jokeElement.textContent =
            data.setup + " 😂 " + data.punchline;

    }

    catch (error) {

        jokeElement.textContent =
            "Oops! Unable to load joke. Please try again.";

        console.log(error);

    }

    finally {

        button.disabled = false;

    }
}
