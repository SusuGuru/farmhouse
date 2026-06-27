import "./style.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const farmsList = [
  "Green Valley Farm",
  "Sunrise Dairy",
  "Orchard Hills",
  "Happy Hen Ranch",
  "Meadow Fresh",
];

export default function AddProduct() {
  const navigate = useNavigate();

  const [selectedFarms, setSelectedFarms] = useState([]);
  const [inStock, setInStock] = useState(true);

  const handleFarmSelect = (farm) => {
    if (selectedFarms.includes(farm)) {
      setSelectedFarms(selectedFarms.filter((f) => f !== farm));
    } else {
      setSelectedFarms([...selectedFarms, farm]);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">

        <div className="modal-header">
          <h3>Add New Product</h3>

          <button
            className="close-btn"
            onClick={() => navigate(-1)}
          >
            ×
          </button>
        </div>

        <div className="form-group">
          <label>Product Name</label>

          <input
            type="text"
            placeholder="e.g., Organic Tomatoes"
          />
        </div>

        <div className="form-group">
          <label>Price ($)</label>

          <input
            type="number"
            placeholder="0.00"
          />
        </div>

        <div className="form-group">
          <label>Farms (Select multiple)</label>

          <div className="farm-list">
            {farmsList.map((farm) => (
              <label key={farm} className="farm-item">
                <input
                  type="checkbox"
                  checked={selectedFarms.includes(farm)}
                  onChange={() => handleFarmSelect(farm)}
                />

                <span>{farm}</span>
              </label>
            ))}
          </div>
        </div>

        <label className="stock-check">
          <input
            type="checkbox"
            checked={inStock}
            onChange={() => setInStock(!inStock)}
          />

          <span>In Stock</span>
        </label>

        <div className="button-group">

          <button
            className="cancel-btn"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>

          <button className="submit-btn">
            Add Product
          </button>

        </div>

      </div>
    </div>
  );
}