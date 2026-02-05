async function getProfile() {
    const username = document.getElementById("username").value;

    if (!username) {
        alert("Enter username");
        return;
    }

    try {
        // Fetch profile data
        const response = await fetch(
            `https://api.github.com/users/${username}`
        );

        if (!response.ok) {
            throw new Error("User not found");
        }

        const data = await response.json();

        // Fetch repositories
        const repoResponse = await fetch(
            `https://api.github.com/users/${username}/repos`
        );

        const repos = await repoResponse.json();

        // Repo list HTML
        let repoList = "<h3>Repositories:</h3><ul>";

        repos.slice(0, 5).forEach(repo => {
            repoList += `
                <li>
                    <a href="${repo.html_url}" target="_blank">
                        ${repo.name}
                    </a>
                </li>`;
        });

        repoList += "</ul>";

        // Display profile info
        document.getElementById("profile").innerHTML = `
            <img src="${data.avatar_url}" width="120" style="border-radius:50%">
            <h3>${data.name || data.login}</h3>
            <p>Followers: ${data.followers}</p>
            <p>Following: ${data.following}</p>
            <p>Public Repos: ${data.public_repos}</p>
            ${repoList}
        `;

    } catch (error) {
        document.getElementById("profile").innerHTML =
            `<p>User not found!</p>`;
    }
}
