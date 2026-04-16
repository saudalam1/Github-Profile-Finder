import axios from 'axios';

const API_BASE = 'https://api.github.com';

export const searchUsers = async (query) => {
  try {
    const response = await axios.get(`${API_BASE}/search/users`, {
      params: { q: `${query} in:login in:name type:user`, per_page: 10 }
    });
    return response.data.items || [];
  } catch (error) {
    throw new Error('Failed to search users');
  }
};

export const searchUser = async (username) => {
  try {
    const response = await axios.get(`${API_BASE}/users/${username}`);
    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      throw new Error('User not found');
    }
    throw new Error('Failed to fetch user data');
  }
};

export const getUserRepos = async (username) => {
  try {
    const response = await axios.get(`${API_BASE}/users/${username}/repos`, {
      params: { per_page: 10, sort: 'updated' }
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch repositories');
  }
};