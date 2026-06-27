import "./style.css";
import { useNavigate } from "react-router-dom";

export default function AddFarm() {
  const navigate = useNavigate();

  return (
    <div className="modal-overlay">
      <div className="modal">

        <div className="modal-header">
          <h3>Add New Farm</h3>

          <button
            className="close-btn"
            onClick={() => navigate(-1)}
          >
            ×
          </button>
        </div>

        <div className="form-group">
          <label>Farm Name</label>
          <input
            type="text"
            placeholder="e.g., Green Valley Farm"
          />
        </div>

        <div className="form-group">
          <label>Contact Phone</label>
          <input
            type="text"
            placeholder="+1 (555) 123-4567"
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="contact@farm.com"
          />
        </div>

        <div className="form-group">
          <label>Location</label>
          <input
            type="text"
            placeholder="Address, City, State"
          />
        </div>

        <div className="button-group">
          <button
            className="cancel-btn"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>

          <button className="submit-btn">
            Add Farm
          </button>
        </div>

      </div>
    </div>
  );
}