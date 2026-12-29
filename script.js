
// ==========================================
// DEV DETECTIVE - GITHUB SEARCH CLIENT
// ==========================================

// MAIN SEARCH ELEMENTS
const searchBtn = document.getElementById("searchBtn");
const usernameInput = document.getElementById("username");

const loading = document.getElementById("loading");
const error = document.getElementById("error");
const profile = document.getElementById("profile");
const repositories = document.getElementById("repositories");

// MAIN SEARCH EVENTS
searchBtn.addEventListener("click", searchUser);

usernameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        searchUser();
    }
});


// ==========================================
// SEARCH GITHUB USER
// ==========================================

async function searchUser() {

    const username = usernameInput.value.trim();

    if (!username) {
        error.textContent = "Please enter a GitHub username.";
        error.classList.remove("hidden");
        profile.classList.add("hidden");
        repositories.classList.add("hidden");
        return;
    }

    loading.classList.remove("hidden");
    error.classList.add("hidden");
    profile.classList.add("hidden");
    repositories.classList.add("hidden");

    try {

        const response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}`
        );

        if (response.status === 404) {
            throw new Error("GitHub user not found. Please check the username.");
        }

        if (!response.ok) {
            throw new Error("Unable to fetch user details. Please try again.");
        }

        const data = await response.json();

        document.getElementById("avatar").src = data.avatar_url;

        document.getElementById("name").textContent =
            data.name || "Name not available";

        document.getElementById("bio").textContent =
            data.bio || "No bio available";

        document.getElementById("login").textContent = data.login;

        document.getElementById("joined").textContent =
            new Date(data.created_at).toLocaleDateString();

        // PORTFOLIO LINK
const portfolio = document.getElementById("portfolio");
const portfolioRow = document.getElementById("portfolioRow");

if (data.blog && data.blog.trim() !== "") {

    portfolio.href = data.blog.startsWith("http")
        ? data.blog
        : `https://${data.blog}`;

    portfolioRow.classList.remove("hidden");

} else {

    portfolioRow.classList.add("hidden");

}
        // GITHUB PROFILE LINK
        document.getElementById("githubLink").href = data.html_url;

        profile.classList.remove("hidden");

        // FETCH LATEST REPOSITORIES
        await fetchRepositories(username);

    } catch (err) {

        error.textContent = err.message;
        error.classList.remove("hidden");

    } finally {

        loading.classList.add("hidden");

    }
}


// ==========================================
// FETCH LATEST 5 REPOSITORIES
// ==========================================

async function fetchRepositories(username) {

    const repoList = document.getElementById("repoList");

    repoList.innerHTML = "";

    try {

        const response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=5`
        );

        if (!response.ok) {
            throw new Error("Unable to fetch repositories.");
        }

        const repos = await response.json();

        if (repos.length === 0) {

            repoList.textContent = "No repositories found.";

        } else {

            repos.forEach(repo => {

                const repoCard = document.createElement("div");
                repoCard.className = "repo-card";

                const heading = document.createElement("h3");
                const repoLink = document.createElement("a");

                repoLink.href = repo.html_url;
                repoLink.target = "_blank";
                repoLink.rel = "noopener noreferrer";
                repoLink.textContent = repo.name;

                heading.appendChild(repoLink);

                const description = document.createElement("p");
                description.textContent =
                    repo.description || "No description available";

                const stars = document.createElement("p");
                stars.textContent =
                    `⭐ ${repo.stargazers_count} Stars`;

                const language = document.createElement("p");
                language.textContent =
                    `Language: ${repo.language || "Not specified"}`;

                repoCard.appendChild(heading);
                repoCard.appendChild(description);
                repoCard.appendChild(stars);
                repoCard.appendChild(language);

                repoList.appendChild(repoCard);

            });

        }

        repositories.classList.remove("hidden");

    } catch (err) {

        repoList.textContent = err.message;
        repositories.classList.remove("hidden");

    }

}


// ==========================================
// GITHUB BATTLE MODE
// ==========================================

const battleToggle = document.getElementById("battleToggle");
const battleInputs = document.getElementById("battleInputs");
const battleBtn = document.getElementById("battleBtn");
const battleLoading = document.getElementById("battleLoading");
const battleResults = document.getElementById("battleResults");

// TOGGLE BATTLE MODE
battleToggle.addEventListener("click", () => {

    battleInputs.classList.toggle("hidden");

    battleToggle.textContent =
        battleInputs.classList.contains("hidden")
            ? "Enable Battle Mode"
            : "Disable Battle Mode";

    battleResults.innerHTML = "";

});


// COMPARE BUTTON
battleBtn.addEventListener("click", compareUsers);


// ENTER KEY SUPPORT
document.getElementById("userOne").addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        compareUsers();
    }

});

document.getElementById("userTwo").addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        compareUsers();
    }

});


// ==========================================
// FETCH ALL PUBLIC REPOSITORIES FOR BATTLE
// ==========================================

async function fetchAllRepositories(reposUrl) {

    let allRepos = [];
    let nextUrl = `${reposUrl}?per_page=100&page=1`;

    while (nextUrl) {

        const response = await fetch(nextUrl);

        if (!response.ok) {
            throw new Error("Unable to fetch repository data.");
        }

        const repos = await response.json();

        allRepos = allRepos.concat(repos);

        const linkHeader = response.headers.get("Link");

        const nextMatch = linkHeader
            ? linkHeader.match(/<([^>]+)>;\s*rel="next"/)
            : null;

        nextUrl = nextMatch ? nextMatch[1] : null;

    }

    return allRepos;

}


// ==========================================
// COMPARE TWO GITHUB DEVELOPERS
// ==========================================

async function compareUsers() {

    const userOne = document.getElementById("userOne").value.trim();
    const userTwo = document.getElementById("userTwo").value.trim();

    battleResults.innerHTML = "";

    if (!userOne || !userTwo) {

        battleResults.textContent = "Enter both GitHub usernames.";
        return;

    }

    if (userOne.toLowerCase() === userTwo.toLowerCase()) {

        battleResults.textContent = "Please enter two different users.";
        return;

    }

    battleLoading.classList.remove("hidden");
    battleBtn.disabled = true;

    try {

        // FETCH BOTH USER PROFILES SIMULTANEOUSLY
        const [responseOne, responseTwo] = await Promise.all([

            fetch(`https://api.github.com/users/${encodeURIComponent(userOne)}`),

            fetch(`https://api.github.com/users/${encodeURIComponent(userTwo)}`)

        ]);

        if (responseOne.status === 404 || responseTwo.status === 404) {
            throw new Error("One or both GitHub users were not found.");
        }

        if (!responseOne.ok || !responseTwo.ok) {
            throw new Error("Unable to fetch GitHub profiles. Please try again.");
        }

        const [dataOne, dataTwo] = await Promise.all([

            responseOne.json(),
            responseTwo.json()

        ]);

        // FETCH ALL PUBLIC REPOSITORIES
        const [listOne, listTwo] = await Promise.all([

            fetchAllRepositories(dataOne.repos_url),
            fetchAllRepositories(dataTwo.repos_url)

        ]);

        // CALCULATE TOTAL STARS
        const starsOne = listOne.reduce(
            (total, repo) => total + repo.stargazers_count, 0
        );

        const starsTwo = listTwo.reduce(
            (total, repo) => total + repo.stargazers_count, 0
        );

        // DETERMINE WINNER
        const isDraw = starsOne === starsTwo;

        const winnerOne = starsOne > starsTwo;
        const winnerTwo = starsTwo > starsOne;


        // CREATE BATTLE CARD
        function createBattleCard(user, stars, isWinner, isDraw) {

            const card = document.createElement("div");

            card.className = "battle-card";

            if (isWinner) {
                card.classList.add("battle-winner");
            } else if (!isDraw) {
                card.classList.add("battle-loser");
            }

            const avatar = document.createElement("img");
            avatar.src = user.avatar_url;
            avatar.alt = `${user.login}'s avatar`;

            const heading = document.createElement("h3");
            heading.textContent = user.login;

            const repos = document.createElement("p");
            repos.textContent = `Repositories: ${user.public_repos}`;

            const followers = document.createElement("p");
            followers.textContent = `Followers: ${user.followers}`;

            const starCount = document.createElement("p");
            starCount.textContent = `⭐ Total Stars: ${stars}`;

            const result = document.createElement("h3");

            if (isDraw) {
                result.textContent = "🤝 DRAW";
            } else if (isWinner) {
                result.textContent = "🏆 WINNER";
            } else {
                result.textContent = "🥈 RUNNER UP";
            }

            card.appendChild(avatar);
            card.appendChild(heading);
            card.appendChild(repos);
            card.appendChild(followers);
            card.appendChild(starCount);
            card.appendChild(result);

            return card;

        }


        // DISPLAY BOTH RESULTS
        battleResults.appendChild(
            createBattleCard(dataOne, starsOne, winnerOne, isDraw)
        );

        battleResults.appendChild(
            createBattleCard(dataTwo, starsTwo, winnerTwo, isDraw)
        );


    } catch (err) {

        battleResults.textContent = err.message;

    } finally {

        battleLoading.classList.add("hidden");
        battleBtn.disabled = false;

    }

}
