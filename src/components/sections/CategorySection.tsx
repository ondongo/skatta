const CategorySection = () => {
  const categories = [
    { name: "Categorie 1", rating: "4.85/5", professionals: 1893 },
    { name: "Categorie 2", rating: "4.85/5", professionals: 1893 },
    { name: "Categorie 3", rating: "4.85/5", professionals: 1893 },
    { name: "Categorie 4", rating: "4.85/5", professionals: 1893 },
    { name: "Catgorie 5", rating: "4.85/5", professionals: 1893 },
    { name: "Categorie 6", rating: "4.85/5", professionals: 1893 },
    { name: "Categorie 7", rating: "4.85/5", professionals: 1893 },
    { name: "Categorie 8", rating: "4.85/5", professionals: 1893 },
  ];

  return (
    <section className="py-8 md:py-16 px-4 md:px-40">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-8 gap-4 md:gap-0">
        <h2 className="text-2xl md:text-3xl font-bold text-text-primary">
          Recherchez des professionnels par catégorie
        </h2>
        <p className="text-base md:text-lg text-text-primary">
          Voir plus? <span className="text-tertiary font-semibold hover:underline cursor-pointer transition-all duration-300">Commencez!</span>
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {categories.map((category, index) => (
          <div 
            key={index}
            className="bg-white border border-gray-200 rounded-lg p-4 md:p-6 hover:shadow-lg hover:border-tertiary transition-all duration-300 ease-in-out cursor-pointer"
          >
            <h3 className="text-lg md:text-xl font-semibold text-primary mb-2 md:mb-3">
              {category.name}
            </h3>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-yellow-500">★</span>
              <span className="text-text-primary font-medium text-sm md:text-base">{category.rating}</span>
            </div>
            <p className="text-xs md:text-sm text-text-primary">
              {category.professionals} professionnels
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;

