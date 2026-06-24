import "./style.css";
import {
  User,
  Lock,
  Bell,
  Save,
} from "lucide-react";

const Settings = () => {
  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your admin account and preferences</p>
      </div>

      {/* Admin Profile */}
      <div className="settings-card">
        <div className="card-title">
          <div className="icon-box green">
            <User size={18} />
          </div>
          <h3>Admin Profile</h3>
        </div>

        <div className="form-group">
          <label htmlFor="admin-name">Name</label>
          <input id="admin-name" type="text" defaultValue="Admin User" />
        </div>

        <div className="form-group">
          <label htmlFor="admin-email">Email</label>
          <input
            id="admin-email"
            type="email"
            defaultValue="admin@grocerystore.com"
          />
        </div>

        <button className="btn green-btn">
          <Save size={15} />
          Save Profile
        </button>
      </div>

      {/* Change Password */}
      <div className="settings-card">
        <div className="card-title">
          <div className="icon-box blue">
            <Lock size={18} />
          </div>
          <h3>Change Password</h3>
        </div>

        <div className="form-group">
          <label>Current Password</label>
          <input type="password" />
        </div>

        <div className="form-group">
          <label>New Password</label>
          <input type="password" />
        </div>

        <div className="form-group">
          <label>Confirm New Password</label>
          <input type="password" />
        </div>

        <button className="btn blue-btn">
          <Lock size={15} />
          Update Password
        </button>
      </div>

      {/* Notification Settings */}
      <div className="settings-card">
        <div className="card-title">
          <div className="icon-box purple">
            <Bell size={18} />
          </div>
          <h3>Notification Settings</h3>
        </div>

        <div className="notification-item">
          <div>
            <h4>New Order Alerts</h4>
            <p>
              Receive notifications when new orders are placed
            </p>
          </div>
          <input type="checkbox" defaultChecked />
        </div>

        <div className="notification-item">
          <div>
            <h4>Payment Confirmations</h4>
            <p>
              Get notified when payments are completed
            </p>
          </div>
          <input type="checkbox" defaultChecked />
        </div>

        <div className="notification-item">
          <div>
            <h4>Low Stock Alerts</h4>
            <p>Alerts when products are running low</p>
          </div>
          <input type="checkbox" />
        </div>

        <div className="notification-item">
          <div>
            <h4>Customer Messages</h4>
            <p>Notifications for customer inquiries</p>
          </div>
          <input type="checkbox" defaultChecked />
        </div>

        <button className="btn purple-btn">
          <Save size={15} />
          Save Preferences
        </button>
      </div>
    </div>
  );
};

export default Settings;