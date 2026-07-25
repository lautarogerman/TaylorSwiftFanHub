// Grid de álbumes -> lista de canciones -> modal de letra (placeholder + link a Genius).

function initDiscography() {
  const grid = document.getElementById("albumGrid");

  DISCOGRAPHY.forEach((album) => {
    const card = document.createElement("button");
    card.className = "album-card";
    card.style.background = `linear-gradient(160deg, ${album.gradient[0]}, ${album.gradient[1]})`;
    card.innerHTML = `${album.title}<br><small>${album.year}</small>`;
    card.addEventListener("click", () => showAlbumDetail(album.id));
    grid.appendChild(card);
  });

  document.getElementById("backToAlbums").addEventListener("click", hideAlbumDetail);

  document.getElementById("lyricsModalClose").addEventListener("click", closeLyricsModal);
  document.getElementById("lyricsModal").addEventListener("click", (e) => {
    if (e.target.id === "lyricsModal") closeLyricsModal();
  });
}

function showAlbumDetail(albumId) {
  const album = DISCOGRAPHY.find((a) => a.id === albumId);
  if (!album) return;

  document.getElementById("albumGrid").classList.add("hidden");
  const detail = document.getElementById("albumDetail");
  detail.classList.remove("hidden");
  document.getElementById("albumDetailTitle").textContent = `${album.title} (${album.year})`;

  const trackList = document.getElementById("trackList");
  trackList.innerHTML = "";
  album.tracks.forEach((track) => {
    const li = document.createElement("li");
    li.textContent = track;
    li.addEventListener("click", () => openLyricsModal(album, track));
    trackList.appendChild(li);
  });
}

function hideAlbumDetail() {
  document.getElementById("albumDetail").classList.add("hidden");
  document.getElementById("albumGrid").classList.remove("hidden");
}

function openLyricsModal(album, track) {
  document.getElementById("lyricsModalTitle").textContent = track;
  document.getElementById("lyricsModalPlaceholder").textContent =
    "Letra no disponible aquí por derechos de autor. Podés consultarla en Genius:";
  document.getElementById("lyricsModalLink").href = geniusSearchUrl(album.title, track);
  document.getElementById("lyricsModal").classList.remove("hidden");
}

function closeLyricsModal() {
  document.getElementById("lyricsModal").classList.add("hidden");
}
