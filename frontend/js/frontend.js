const API = "/api/reviews";

async function api(url, options) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `${res.status} ${res.statusText}`);
  }
  return res.status === 204 ? null : res.json();
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text; // textContent avoids XSS
  return node;
}

/* ---------- Movie Reviews list page ---------- */
function ReviewList(container) {
  const me = {};

  const renderCard = (r) => {
    const card = el("div", "card mb-3");
    const body = el("div", "card-body");
    body.append(
      el("h5", "card-title", r.movie_name),
      el(
        "h6",
        "card-subtitle mb-2 text-muted",
        `${r.genre} · ${r.release_year}`,
      ),
      el("p", "card-text", r.review),
    );

    const edit = el("a", "btn btn-sm btn-outline-secondary me-2", "Edit");
    edit.href = `review_form.html?id=${encodeURIComponent(r._id)}`;

    const del = el("button", "btn btn-sm btn-outline-danger", "Delete");
    del.addEventListener("click", async () => {
      if (!confirm(`Delete review of "${r.movie_name}"?`)) return;
      try {
        await api(`${API}/${r._id}`, { method: "DELETE" });
        me.refresh();
      } catch (err) {
        alert(`Delete failed: ${err.message}`);
      }
    });

    body.append(edit, del);
    card.append(body);
    return card;
  };

  me.refresh = async () => {
    try {
      const { reviews } = await api(API);
      container.replaceChildren(
        ...(reviews.length
          ? reviews.map(renderCard)
          : [el("p", "", "No reviews yet. Make the first one!")]),
      );
    } catch (err) {
      console.error("Failed to load reviews", err);
      container.replaceChildren(
        el(
          "p",
          "text-danger",
          "Failed to load reviews. Please try again later.",
        ),
      );
    }
  };

  return me;
}

/* ---------- Make / edit review form page ---------- */
async function setupForm(form) {
  const id = new URLSearchParams(location.search).get("id");
  const message = document.getElementById("message");
  const fields = ["movie_name", "genre", "release_year", "review"];

  if (id) {
    document.querySelector("h1").textContent = "Edit Review";
    try {
      const existing = await api(`${API}/${encodeURIComponent(id)}`);
      fields.forEach((f) => (form.elements[f].value = existing[f]));
    } catch (err) {
      message.className = "text-danger";
      message.textContent = `Could not load review: ${err.message}`;
      return;
    }
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(
      fields.map((f) => [f, form.elements[f].value]),
    );
    try {
      await api(id ? `${API}/${encodeURIComponent(id)}` : API, {
        method: id ? "PUT" : "POST",
        body: JSON.stringify(data),
      });
      location.href = "index.html";
    } catch (err) {
      message.className = "text-danger";
      message.textContent = `Save failed: ${err.message}`;
    }
  });
}

/* ---------- Page bootstrap ---------- */
const list = document.getElementById("reviews");
if (list) ReviewList(list).refresh();

const form = document.getElementById("review-form");
if (form) setupForm(form);
