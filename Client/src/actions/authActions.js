import {
  apiLogin,
  apiRegister,
  apiForgotPassword,
  apiResetPassword,
} from '../api/api';
import { ACTION_TYPES } from '../reducers/actionTypes';

const USER_STORAGE_KEY = 'jc_user';
const AUTH_CHANGE_EVENT = 'jc_auth_change';

const readUser = () => {
  const raw = localStorage.getItem(USER_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

const writeUser = (user) => {
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
};

const formatUser = (res) => ({
  id: res.id,
  email: res.email,
  role: res.role,
  name: res.name,
  phone: res.phone || '',
  location: res.location || '',
  industry: res.industry || '',
  website: res.website || '',
  companySize: res.companySize || '',
  token: res.token,
});

const authActions = {
  getUser: readUser,

  sync(dispatch) {
    dispatch({ type: ACTION_TYPES.AUTH_SYNC, payload: readUser() });
  },

  async login(dispatch, credentials) {
    dispatch({ type: ACTION_TYPES.AUTH_START });
    const res = await apiLogin(credentials);

    if (res.ok) {
      const user = formatUser(res.data);
      writeUser(user);
      dispatch({ type: ACTION_TYPES.AUTH_SUCCESS, payload: user });
      return { ok: true, user };
    } else {
      dispatch({ type: ACTION_TYPES.AUTH_ERROR, payload: res.error });
      return { ok: false, error: res.error };
    }
  },

  async register(dispatch, payload) {
    dispatch({ type: ACTION_TYPES.AUTH_START });
    const res = await apiRegister(payload);

    if (res.ok) {
      const user = formatUser(res.data);
      writeUser(user);
      dispatch({ type: ACTION_TYPES.AUTH_SUCCESS, payload: user });
      return { ok: true, user };
    } else {
      dispatch({ type: ACTION_TYPES.AUTH_ERROR, payload: res.error });
      return { ok: false, error: res.error };
    }
  },

  saveProfile(dispatch, updatedUser) {
    writeUser(updatedUser);
    dispatch({ type: ACTION_TYPES.AUTH_SYNC, payload: updatedUser });
  },

  logout(dispatch) {
    localStorage.removeItem(USER_STORAGE_KEY);
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
    dispatch({ type: ACTION_TYPES.AUTH_LOGOUT });
  },

  async forgotPassword(payload) {
    return apiForgotPassword(payload);
  },

  async resetPassword(payload) {
    return apiResetPassword(payload);
  },
};

export default authActions;
