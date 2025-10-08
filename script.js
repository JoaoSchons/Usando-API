const form = document.getElementById("search-form");
const input = document.getElementById("username");
const profileDiv = document.getElementById("profile");
const reposDiv = document.getElementById("repos");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = input.value.trim();
  if (!username) return;

  profileDiv.innerHTML = "<p>Carregando...</p>";
  reposDiv.innerHTML = "";

  try {
    const userRes = await fetch(`https://api.github.com/users/${username}`);
    if (!userRes.ok) throw new Error("Usuário não encontrado");
    const user = await userRes.json();

    profileDiv.innerHTML = `
      <img src="${user.avatar_url}" alt="Avatar">
      <div>
        <h2>${user.name ?? user.login} (@${user.login})</h2>
        <p>${user.bio ?? ""}</p>
        <p>Repos: ${user.public_repos} | Followers: ${user.followers} | Following: ${user.following}</p>
      </div>
    `;

    const reposRes = await fetch(`https://api.github.com/users/${username}/repos?per_page=10&sort=updated`);
    const repos = await reposRes.json();

    reposDiv.innerHTML = "<h3>Repositórios</h3>";
    repos.forEach(repo => {
      reposDiv.innerHTML += `
        <article>
          <a href="${repo.html_url}" target="_blank">${repo.name}</a>
          <p>${repo.description ?? ""}</p>
          <small> ${repo.stargazers_count} • Forks: ${repo.forks_count} • ${repo.language ?? "—"}</small>
        </article>
      `;
    });
  } catch (err) {
    profileDiv.innerHTML = `<p style="color:red;">${err.message}</p>`;
  }
});
