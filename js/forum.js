// Foro de fans: publicaciones guardadas en localStorage, requiere sesión iniciada.

const FORUM_KEY = "ts_forum_posts";

function getForumPosts() {
  return JSON.parse(localStorage.getItem(FORUM_KEY) || "[]");
}

function saveForumPosts(posts) {
  localStorage.setItem(FORUM_KEY, JSON.stringify(posts));
}

function addForumPost(author, text) {
  const posts = getForumPosts();
  posts.unshift({
    author,
    text,
    date: new Date().toISOString()
  });
  saveForumPosts(posts);
}

function initForum() {
  const form = document.getElementById("forumForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const session = getSession();
    if (!session) return;

    const textarea = document.getElementById("forumText");
    const text = textarea.value.trim();
    if (!text) return;

    addForumPost(session.username, text);
    textarea.value = "";
    renderForumPosts();
  });

  renderForumPosts();
}

function renderForumPosts() {
  const container = document.getElementById("forumPosts");
  const posts = getForumPosts();

  if (posts.length === 0) {
    container.innerHTML = '<p class="empty-state">Todavía no hay publicaciones. ¡Sé la primera persona en compartir algo!</p>';
    return;
  }

  container.innerHTML = "";
  posts.forEach((post) => {
    const el = document.createElement("div");
    el.className = "forum-post";
    const date = new Date(post.date);
    el.innerHTML = `
      <div class="post-meta">${escapeHtml(post.author)} · ${date.toLocaleString()}</div>
      <div class="post-text"></div>
    `;
    el.querySelector(".post-text").textContent = post.text;
    container.appendChild(el);
  });
}

function refreshForumUI() {
  const session = getSession();
  const notice = document.getElementById("forumLoginNotice");
  const form = document.getElementById("forumForm");

  if (session) {
    notice.classList.add("hidden");
    form.classList.remove("hidden");
  } else {
    notice.classList.remove("hidden");
    form.classList.add("hidden");
  }
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
