/********************
  STYLE INJECTION
*********************/
const style = document.createElement("style");
style.innerHTML = `
.streak-up {
  animation: streakUp 0.6s ease;
  color: #ff4500;
}
.streak-reset {
  animation: streakReset 0.6s ease;
  color: #dc2626;
}
@keyframes streakUp {
  0% { transform: scale(1); }
  40% { transform: scale(1.4) rotate(-5deg); }
  70% { transform: scale(1.3) rotate(5deg); }
  100% { transform: scale(1); }
}
@keyframes streakReset {
  0% { transform: translateX(0); }
  25% { transform: translateX(-6px); }
  50% { transform: translateX(6px); }
  75% { transform: translateX(-6px); }
  100% { transform: translateX(0); }
}
`;
document.head.appendChild(style);

/********************
  GLOBALS
*********************/
let time = 25 * 60;
let interval = null;
let isLogin = true;

/********************
  AUTH
*********************/
const authBox = document.getElementById("authBox");
const authTitle = document.getElementById("authTitle");
const switchAuth = document.getElementById("switchAuth");

switchAuth.onclick = () => {
  isLogin = !isLogin;
  authTitle.textContent = isLogin ? "Login" : "Sign Up";
};

document.getElementById("authForm").onsubmit = e => {
  e.preventDefault();
  const user = username.value.trim();
  if (!user) return;

  if (!localStorage[user]) {
    localStorage[user] = JSON.stringify({
      points: 0,
      badges: [],
      streak: 0,
      lastStudy: null
    });
  }

  localStorage.currentUser = user;
  authBox.style.display = "none";
  loadUser();
};

/********************
  USER LOAD
*********************/
function loadUser() {
  const user = localStorage.currentUser;
  if (!user) return;

  const data = JSON.parse(localStorage[user]);

  profileName.textContent = user;
  profilePoints.textContent = data.points;
  profileStreak.textContent = data.streak || 0;
  points.textContent = `⭐ ${data.points}`;

  badges.innerHTML = data.badges
    .map(b => `<span>${b}</span>`)
    .join("");
}

/********************
  TIMER
*********************/
function startTimer() {
  if (interval) return;

  interval = setInterval(() => {
    if (time > 0) {
      time--;
      updateTime();
    } else {
      clearInterval(interval);
      interval = null;
      earnPoints(25);
      updateStreak();
      alert("🔥 Session complete! +25⭐");
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(interval);
  interval = null;
  time = 25 * 60;
  updateTime();
}

function updateTime() {
  const m = Math.floor(time / 60);
  const s = time % 60;
  document.getElementById("time").textContent =
    `${m}:${s < 10 ? "0" : ""}${s}`;
}

/********************
  POINTS
*********************/
function earnPoints(p) {
  const user = localStorage.currentUser;
  const data = JSON.parse(localStorage[user]);
  data.points += p;
  localStorage[user] = JSON.stringify(data);
  loadUser();
}

/********************
  STREAK SYSTEM (🔥 ANIMATED)
*********************/
function updateStreak() {
  const user = localStorage.currentUser;
  const data = JSON.parse(localStorage[user]);
  const today = new Date().toDateString();
  const streakEl = document.getElementById("profileStreak");

  streakEl.classList.remove("streak-up", "streak-reset");

  if (!data.lastStudy) {
    data.streak = 1;
    streakEl.classList.add("streak-up");
  } else {
    const last = new Date(data.lastStudy);
    const diff = Math.floor(
      (new Date() - last) / (1000 * 60 * 60 * 24)
    );

    if (diff === 1) {
      data.streak += 1;
      earnPoints(10);
      streakEl.classList.add("streak-up");
      alert("🔥 STREAK EXTENDED! +10⭐");
    } else if (diff > 1) {
      data.streak = 1;
      streakEl.classList.add("streak-reset");
      alert("😬 Streak reset — new one started!");
    }
  }

  data.lastStudy = today;
  localStorage[user] = JSON.stringify(data);

  setTimeout(loadUser, 50);
}

/********************
  BADGE SHOP
*********************/
function buyBadge(name, cost) {
  const user = localStorage.currentUser;
  const data = JSON.parse(localStorage[user]);

  if (data.points < cost)
    return alert("Not enough points 😭");

  if (data.badges.includes(name))
    return alert("Already owned 😏");

  data.points -= cost;
  data.badges.push(name);

  localStorage[user] = JSON.stringify(data);
  loadUser();
}

/********************
  LOGOUT
*********************/
function logout() {
  localStorage.removeItem("currentUser");
  location.reload();
}

/********************
  INIT
*********************/
updateTime();
if (localStorage.currentUser) {
  authBox.style.display = "none";
  loadUser();
}
