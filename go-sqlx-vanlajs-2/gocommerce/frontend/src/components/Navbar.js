
import { getCartItemCount, updateCartUI } from '../stores/cart.js';

const Navbar = () => {
  // Check if user is logged in
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  // Initialize cart count
  updateCartUI();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '#/';
  };

  return `
    <div class="navbar bg-base-100 shadow-lg">
      <div class="flex-1">
        <a href="#/" class="btn btn-ghost normal-case text-xl">GoCommerce</a>
      </div>
      <div class="flex-none">
        <div class="dropdown dropdown-end">
          <label tabindex="0" class="btn btn-ghost btn-circle">
            <div class="indicator">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span class="badge badge-sm indicator-item cart-count">${getCartItemCount()}</span>
            </div>
          </label>
          <div tabindex="0" class="mt-3 card card-compact dropdown-content w-52 bg-base-100 shadow">
            <div class="card-body">
              <span class="text-lg font-bold">${getCartItemCount()} Items</span>
              <span class="text-info">Subtotal: $0.00</span>
              <div class="card-actions">
                <a href="#/cart" class="btn btn-primary btn-block">View cart</a>
              </div>
            </div>
          </div>
        </div>
        ${token ? `
          <div class="dropdown dropdown-end">
            <label tabindex="0" class="btn btn-ghost btn-circle avatar">
              <div class="w-10 rounded-full">
                <img src="https://daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" />
              </div>
            </label>
            <ul tabindex="0" class="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
              <li><a href="#/profile">Profile</a></li>
              <li><a onclick="${handleLogout}">Logout</a></li>
            </ul>
          </div>
        ` : `
          <div class="flex-none">
            <a href="#/login" class="btn btn-ghost">Login</a>
            <a href="#/register" class="btn btn-primary">Register</a>
          </div>
        `}
      </div>
    </div>
  `;
};

export default Navbar;

