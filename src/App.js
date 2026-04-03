import { useEffect, useState } from "react";
import ArticleCard from "./components/ArticleCard";

function App() {
  const [articles, setArticles] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [view, setView] = useState("all");

  useEffect(() => {
    fetch("https://dev.to/api/articles")
      .then((res) => res.json())
      .then(setArticles);
  }, []);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bookmarks")) || [];
    setBookmarks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  const toggleBookmark = (article) => {
    const exists = bookmarks.find((b) => b.id === article.id);

    if (exists) {
      setBookmarks(bookmarks.filter((b) => b.id !== article.id));
    } else {
      setBookmarks([...bookmarks, article]);
    }
  };

  const isBookmarked = (id) => {
    return bookmarks.some((b) => b.id === id);
  };

  const displayed = view === "bookmarks" ? bookmarks : articles;

  return (
    <div className="max-w-5xl p-4 mx-auto ">
      <div className="flex gap-4 mb-6">
        <button onClick={() => setView("all")}>All</button>
        <button onClick={() => setView("bookmarks")}>Bookmarks</button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {displayed.map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
            toggleBookmark={toggleBookmark}
            isBookmarked={isBookmarked(article.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
