
async function searchUniversities() {

    const countryInput = document.getElementById("countryInput");

    const universityList = document.getElementById("universityList");

    const resultHeading = document.getElementById("resultHeading");

    const button = document.querySelector("button");

    const country = countryInput.value.trim();

    // Check empty input
    if (country === "") {
        alert("Please enter a country name!");
        return;
    }

    // Show loading message
    universityList.innerHTML = "<p>Loading universities...</p>";

    resultHeading.textContent = "";

    button.disabled = true;

    try {

        // Fetch university data from API
        const response = await fetch(
            `https://universities.hipolabs.com/search?country=${encodeURIComponent(country)}`
        );

        if (!response.ok) {
            throw new Error("API request failed");
        }

        // Convert response into JSON
        const universities = await response.json();

        universityList.innerHTML = "";

        resultHeading.textContent =
            `Universities in ${country}`;

        // Check if universities are available
        if (universities.length === 0) {
            universityList.innerHTML =
                "<p>No universities found for this country.</p>";
            return;
        }

        // Display university details
        universities.forEach(university => {

            const card = document.createElement("div");

            card.className = "university-card";

            const name = document.createElement("h3");
            name.textContent = university.name;

            const state = document.createElement("p");
            state.textContent =
                "State: " +
                (university["state-province"] || "Not Available");

            const website = document.createElement("p");
            website.textContent = "Website: ";

            const link = document.createElement("a");

            link.href = university.web_pages[0];
            link.textContent = university.web_pages[0];
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            website.appendChild(link);

            card.appendChild(name);
            card.appendChild(state);
            card.appendChild(website);

            universityList.appendChild(card);

        });

    }

    catch (error) {

        universityList.innerHTML =
            "<p>Unable to fetch data. Please try again.</p>";

        console.log(error);

    }

    finally {

        button.disabled = false;

    }
}
