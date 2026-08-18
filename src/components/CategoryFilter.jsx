function CategoryFilter({
  categories,
  activeCategory,
  setActiveCategory,
}) {
  return (
    <div className="category-filter" id="categories">

      <button
        className={
          activeCategory === "all"
            ? "active"
            : ""
        }
        onClick={() => setActiveCategory("all")}
      >
        All
      </button>

      {categories.map((category) => (
        <button
          key={category}
          className={
            activeCategory === category
              ? "active"
              : ""
          }
          onClick={() =>
            setActiveCategory(category)
          }
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;