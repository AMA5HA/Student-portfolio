const username = 'your-github-username';

document.getElementById('theme').addEventListener('click', () => {
  document.body.classList.toggle('light');
});

const box = document.getElementById('repos');

fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
  .then((res) => {
    if (!res.ok) throw new Error(res.status);
    return res.json();
  })
  .then((repos) => {
    box.textContent = repos.length ? '' : 'No projects yet.';
    repos.forEach((repo) => {
      const item = document.createElement('details');
      const title = document.createElement('summary');
      const text = document.createElement('p');
      const link = document.createElement('a');
      title.textContent = repo.name;
      text.textContent = repo.description || 'No description.';
      link.textContent = 'View on GitHub';
      link.href = repo.html_url;
      item.append(title, text, link);
      box.append(item);
    });
  })
  .catch(() => (box.textContent = 'Could not load projects.'));