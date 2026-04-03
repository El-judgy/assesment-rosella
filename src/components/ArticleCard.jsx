function ArticleCard({ article, toggleBookmark, isBookmarked }) {
    return (
        <div className="overflow-hidden transition duration-300 bg-white border border-gray-200 rounded-md shadow-lg hover:shadow-xl">
            <div className="p-4">
                {article.cover_image && (
                <img
                    src={article.cover_image}
                    alt=""
                    className="object-cover w-full h-48 rounded-md"
                />

            )}
                {/* Author + Date */}
                <div className="flex items-center justify-between mb-2 text-sm text-gray-500 mt-4">
                    <div className="flex items-center gap-2">
                        <img
                            src={article.user.profile_image}
                            alt=""
                            className="w-8 h-8 rounded-full"
                        />
                        <span>{article.user.name}</span>
                    </div>
                </div>

                {/* Title */}
                <a
                    className="block mb-4 text-lg font-bold transition leading-5"
                >
                    {article.title}
                </a>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                    {article.tag_list.map((tag) => (
                        <span
                            key={tag}
                            className="px-2 py-1 text-xs bg-gray-100 rounded-full"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex gap-4">
                        <span>{article.reading_time_minutes} min</span>
                    </div>

                    <button
                        onClick={() => toggleBookmark(article)}
                        className={`text-sm px-3 py-1 rounded-full border ${isBookmarked
                            ? "bg-blue-500 text-white"
                            : "text-blue-500 border-blue-500"
                            }`}
                    >
                        {isBookmarked ? "Saved" : "Save"}
                    </button>
                </div>
            </div>
            

            {/* Cover Image */}
        </div>
    );
}

export default ArticleCard;