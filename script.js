count = 0;
const timerDiv = document.getElementById("timer");
const intervel = setInterval(() => {
  count++;
  timerDiv.textContent = `App running for ${count} seconds`;
}, 1000);

const form = document.getElementById("userform");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const username = document.getElementById("username").value.trim();
  if (!username) return;
  fetchUser(username);
});

function fetchUser(user) {
  fetch(`https://api.github.com/users/${user}`)
    .then((ress) => ress.json())
    .then((data) => {
      console.log(data);
      if (data.message === "Not Found") {
        alert("User not found");
        return;
      }
      displayUser(data);
    });
}

function displayUser(userob) {
  document.getElementById("name").textContent = userob.name || userob.login;
  document.getElementById("bio").textContent =
    userob.bio || "No Bio is available";
  const profilelink = document.getElementById("profilelink");
  profilelink.href = userob.html_url;
  profilelink.textContent = `Visit ${userob.login}'s Profile`;
}
