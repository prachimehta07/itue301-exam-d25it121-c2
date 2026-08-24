import { useState } from "react";

function OrderPage() {
  const [selectedRestaurant, setSelectedRestaurant] = useState("");
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [deliveryAddress, setDeliveryAddress] = useState("");

  return (
    <div>
      <h1>Place Your Order</h1>

      <div>
        <label>Restaurant: </label>

        <select
          value={selectedRestaurant}
          onChange={(e) => setSelectedRestaurant(e.target.value)}
        >
          <option value="">Select Restaurant</option>
          <option value="Spice Hub">Spice Hub</option>
          <option value="Pizza Corner">Pizza Corner</option>
          <option value="Burger House">Burger House</option>
        </select>
      </div>

      <br />

      <div>
        <label>Item Name: </label>

        <input
          type="text"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          placeholder="Enter item name"
        />
      </div>

      <br />

      <div>
        <label>Quantity: </label>

        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
      </div>

      <br />

      <div>
        <label>Delivery Address: </label>

        <input
          type="text"
          value={deliveryAddress}
          onChange={(e) => setDeliveryAddress(e.target.value)}
          placeholder="Enter delivery address"
        />
      </div>

      <br />

      <h3>Order Preview</h3>

      <p>Restaurant: {selectedRestaurant || "Not selected"}</p>
      <p>Item: {itemName || "Not entered"}</p>
      <p>Quantity: {quantity}</p>
      <p>Address: {deliveryAddress || "Not entered"}</p>
    </div>
  );
}

export default OrderPage;