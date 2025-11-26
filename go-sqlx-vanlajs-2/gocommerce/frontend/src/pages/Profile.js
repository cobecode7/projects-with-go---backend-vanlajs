
import axios from 'axios';
import { showNotification } from '../utils/notifications.js';

const Profile = () => {
  // Check if user is logged in
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (!token) {
    window.location.href = '#/login';
    return '';
  }

  const handleUpdateProfile = async (e) => {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const phone = document.getElementById('phone').value;

    try {
      const response = await axios.put(`http://localhost:8080/api/v1/users/${user.id}`, {
        first_name: firstName,
        last_name: lastName,
        phone: phone || null
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      // Update user in localStorage
      localStorage.setItem('user', JSON.stringify(response.data));

      showNotification('Profile updated successfully!', 'success');

    } catch (error) {
      showNotification(error.response?.data?.error || 'Failed to update profile', 'error');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    showNotification('Logged out successfully', 'success');
    window.location.href = '#/';
  };

  return `
    <div class="container mx-auto p-4">
      <h1 class="text-3xl font-bold mb-6">My Profile</h1>

      <div class="card bg-base-100 shadow-xl mb-6">
        <div class="card-body">
          <h2 class="card-title">Personal Information</h2>
          <form onsubmit="${handleUpdateProfile}">
            <div class="form-control">
              <label class="label">
                <span class="label-text">First Name</span>
              </label>
              <input type="text" id="firstName" placeholder="First Name" class="input input-bordered" value="${user.first_name || ''}" />
            </div>
            <div class="form-control">
              <label class="label">
                <span class="label-text">Last Name</span>
              </label>
              <input type="text" id="lastName" placeholder="Last Name" class="input input-bordered" value="${user.last_name || ''}" />
            </div>
            <div class="form-control">
              <label class="label">
                <span class="label-text">Email</span>
              </label>
              <input type="email" placeholder="Email" class="input input-bordered" value="${user.email || ''}" disabled />
            </div>
            <div class="form-control">
              <label class="label">
                <span class="label-text">Phone</span>
              </label>
              <input type="tel" id="phone" placeholder="Phone" class="input input-bordered" value="${user.phone || ''}" />
            </div>
            <div class="form-control mt-6">
              <button type="submit" class="btn btn-primary">Update Profile</button>
            </div>
          </form>
        </div>
      </div>

      <div class="card bg-base-100 shadow-xl">
        <div class="card-body">
          <h2 class="card-title">Account Actions</h2>
          <button class="btn btn-error" onclick="${handleLogout}">Logout</button>
        </div>
      </div>
    </div>
  `;
};

export default Profile;
