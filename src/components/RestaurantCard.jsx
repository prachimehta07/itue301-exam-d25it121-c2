function RestaurantCard({ name, cuisine, rating, isOpen }) {
  return (
    <div className="restaurant-card">
      <h2>{name}</h2>

      <p>Cuisine: {cuisine}</p>

      <p>Rating: {rating}</p>

      <p className={isOpen ? "open" : "closed"}>
        {isOpen ? "Open Now" : "Closed"}
      </p>
    </div>
  );
}

export default RestaurantCard;