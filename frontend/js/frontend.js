function Reviews() {
  const me = {};

  me.refreshReviews = async () => {
    const res = await fetch("/api/reviews");
    if (!res.ok) {
      console.error("Failed to fetch listings", res.status, res.statusText);
      document.getElementsByTagName("main")[0].innerHTML =
        "<p>Failed to load listings. Please try again later.</p>";
      return;
    }

    return me;
  };
}

const myReviews = Reviews();

myReviews.refreshReviews();
