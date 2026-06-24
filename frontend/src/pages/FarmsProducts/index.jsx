import { useState } from "react";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiEdit2,
  FiTrash2,
  FiPlus,
} from "react-icons/fi";
import "./style.css";

export default function FarmsProducts() {
  const [openFarm, setOpenFarm] = useState(1);

  const farms = [
    {
      id: 1,
      name: "Green Valley Farm",
      address: "Valley Road, CA 94102",
      phone: "+1 (555) 123-4567",
      email: "contact@greenvalley.com",
      products: [
        {
          name: "Organic Tomatoes",
          price: "$4.99",
          status: "In Stock",
        },
        {
          name: "Fresh Lettuce",
          price: "$2.49",
          status: "In Stock",
        },
        {
          name: "Cucumbers",
          price: "$3.29",
          status: "Out of Stock",
        },
      ],
    },
    {
      id: 2,
      name: "Sunrise Dairy",
      address: "Milk Lane, TX 75001",
      phone: "+1 (555) 234-5678",
      email: "info@sunrisedairy.com",
      products: [],
    },
    {
      id: 3,
      name: "Orchard Hills",
      address: "Fruit Street, WA 98001",
      phone: "+1 (555) 345-6789",
      email: "sales@orchardhills.com",
      products: [],
    },
  ];

  return (
    <div className="farms-page">
      <div className="page-header">
        <div>
          <h2>Farms & Products</h2>
          <p>Manage farms and their product inventory</p>
        </div>

        <button className="add-btn">
          <FiPlus />
          Add Farm
        </button>
      </div>

      {farms.map((farm) => (
        <div className="farm-card" key={farm.id}>
          <div className="farm-header">
            <div className="farm-info">
              <h3>{farm.name}</h3>

              <div className="farm-details">
                <span>
                  <FiMapPin />
                  {farm.address}
                </span>

                <span>
                  <FiPhone />
                  {farm.phone}
                </span>

                <span>
                  <FiMail />
                  {farm.email}
                </span>
              </div>
            </div>

            <div className="farm-actions">
              <FiEdit2 className="edit" />
              <FiTrash2 className="delete" />

              <button
                className="toggle-btn"
                onClick={() =>
                  setOpenFarm(openFarm === farm.id ? null : farm.id)
                }
              >
                {openFarm === farm.id
                  ? "Hide Products"
                  : "Show Products"}
              </button>
            </div>
          </div>

          {openFarm === farm.id && (
            <div className="products-section">
              <div className="products-top">
                <h4>Products ({farm.products.length})</h4>

                <button className="add-btn">
                  <FiPlus />
                  Add Product
                </button>
              </div>

              <table>
                <thead>
                  <tr>
                    <th>Product Name</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {farm.products.map((product, index) => (
                    <tr key={index}>
                      <td>{product.name}</td>

                      <td>{product.price}</td>

                      <td>
                        <span
                          className={
                            product.status === "In Stock"
                              ? "stock in"
                              : "stock out"
                          }
                        >
                          {product.status}
                        </span>
                      </td>

                      <td>
                        <FiEdit2 className="edit" />
                        <FiTrash2 className="delete" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}