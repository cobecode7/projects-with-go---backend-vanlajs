
import { authAPI } from '@/services/api';

const state = {
  status: '',
  token: localStorage.getItem('token') || '',
  user: JSON.parse(localStorage.getItem('user') || '{}'),
  isLoading: false,
  error: null,
};

const getters = {
  isLoggedIn: state => !!state.token,
  authStatus: state => state.status,
  currentUser: state => state.user,
  isLoading: state => state.isLoading,
  error: state => state.error,
  isAdmin: state => state.user.role === 'admin',
};

const actions = {
  login({ commit }, credentials) {
    return new Promise((resolve, reject) => {
      commit('auth_request');
      authAPI.login(credentials)
        .then(response => {
          const { token, user } = response.data;

          // Store the token and user in localStorage
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(user));

          // Update the state
          commit('auth_success', { token, user });
          resolve(response);
        })
        .catch(error => {
          commit('auth_error', error.response?.data?.error || 'Login failed');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          reject(error);
        });
    });
  },

  register({ commit }, userData) {
    return new Promise((resolve, reject) => {
      commit('auth_request');
      authAPI.register(userData)
        .then(response => {
          const { token, user } = response.data;

          // Store the token and user in localStorage
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(user));

          // Update the state
          commit('auth_success', { token, user });
          resolve(response);
        })
        .catch(error => {
          commit('auth_error', error.response?.data?.error || 'Registration failed');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          reject(error);
        });
    });
  },

  logout({ commit }) {
    return new Promise(resolve => {
      commit('logout');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      resolve();
    });
  },

  getProfile({ commit }) {
    return new Promise((resolve, reject) => {
      commit('profile_request');
      authAPI.getProfile()
        .then(response => {
          const user = response.data.user;

          // Update the user in localStorage
          localStorage.setItem('user', JSON.stringify(user));

          // Update the state
          commit('profile_success', user);
          resolve(response);
        })
        .catch(error => {
          commit('profile_error', error.response?.data?.error || 'Failed to get profile');
          reject(error);
        });
    });
  },

  updateProfile({ commit }, userData) {
    return new Promise((resolve, reject) => {
      commit('profile_request');
      authAPI.updateProfile(userData)
        .then(response => {
          const user = response.data.user;

          // Update the user in localStorage
          localStorage.setItem('user', JSON.stringify(user));

          // Update the state
          commit('profile_success', user);
          resolve(response);
        })
        .catch(error => {
          commit('profile_error', error.response?.data?.error || 'Failed to update profile');
          reject(error);
        });
    });
  },

  changePassword({ commit }, passwordData) {
    return new Promise((resolve, reject) => {
      commit('password_request');
      authAPI.changePassword(passwordData)
        .then(response => {
          commit('password_success');
          resolve(response);
        })
        .catch(error => {
          commit('password_error', error.response?.data?.error || 'Failed to change password');
          reject(error);
        });
    });
  },
};

const mutations = {
  auth_request(state) {
    state.status = 'loading';
    state.isLoading = true;
    state.error = null;
  },
  auth_success(state, { token, user }) {
    state.status = 'success';
    state.token = token;
    state.user = user;
    state.isLoading = false;
    state.error = null;
  },
  auth_error(state, error) {
    state.status = 'error';
    state.token = '';
    state.user = {};
    state.isLoading = false;
    state.error = error;
  },
  logout(state) {
    state.status = '';
    state.token = '';
    state.user = {};
    state.isLoading = false;
    state.error = null;
  },
  profile_request(state) {
    state.isLoading = true;
    state.error = null;
  },
  profile_success(state, user) {
    state.user = user;
    state.isLoading = false;
    state.error = null;
  },
  profile_error(state, error) {
    state.isLoading = false;
    state.error = error;
  },
  password_request(state) {
    state.isLoading = true;
    state.error = null;
  },
  password_success(state) {
    state.isLoading = false;
    state.error = null;
  },
  password_error(state, error) {
    state.isLoading = false;
    state.error = error;
  },
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
