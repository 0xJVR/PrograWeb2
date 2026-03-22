import { userService } from '../services/userService.js';

let users = $state([]);
let loading = $state(false);
let error = $state(null);

let userCount = $derived(users.length);
let adminCount = $derived(users.filter(u => u.role === 'admin').length);
let regularUserCount = $derived(users.filter(u => u.role === 'user').length);

async function loadUsers() {
  loading = true;
  error = null;
  try {
    const data = await userService.getAll();
    if (data) users = data.users || [];
  } catch (err) {
    error = err.message;
  } finally {
    loading = false;
  }
}

async function createUser(userData) {
  loading = true;
  error = null;
  try {
    const data = await userService.create(userData);
    if (data) {
      const newUser = data.user || data;
      users = [...users, newUser];
      return newUser;
    }
  } catch (err) {
    error = err.message;
    throw err;
  } finally {
    loading = false;
  }
  return null;
}

async function updateUser(id, userData) {
  loading = true;
  try {
    const data = await userService.update(id, userData);
    if (data) {
      const updated = data.user || data;
      users = users.map(u => (u._id === id ? updated : u));
      return updated;
    }
  } catch (err) {
    error = err.message;
    throw err;
  } finally {
    loading = false;
  }
  return null;
}

async function deleteUser(id) {
  loading = true;
  try {
    const data = await userService.delete(id);
    if (data) {
      users = users.filter(u => u._id !== id);
      return true;
    }
  } catch (err) {
    error = err.message;
    throw err;
  } finally {
    loading = false;
  }
  return false;
}

async function changeRole(id, newRole) {
  return updateUser(id, { role: newRole });
}

export function getUsers() {
  return {
    get users() { return users; },
    get loading() { return loading; },
    get error() { return error; },
    get userCount() { return userCount; },
    get adminCount() { return adminCount; },
    get regularUserCount() { return regularUserCount; },
    loadUsers,
    createUser,
    updateUser,
    deleteUser,
    changeRole
  };
}
