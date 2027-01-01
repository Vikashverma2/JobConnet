import { ACTION_TYPES } from './actionTypes';

function readInitialUser() {
  try {
    const raw = localStorage.getItem('jc_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export const initialAuthState = {
  user: readInitialUser(),
  loading: false,
  error: null,
};

export function authReducer(state, action) {
  switch (action.type) {
    case ACTION_TYPES.AUTH_START:
      return { ...state, loading: true, error: null };

    case ACTION_TYPES.AUTH_SUCCESS:
    case ACTION_TYPES.AUTH_SYNC:
      return { ...state, user: action.payload, loading: false, error: null };

    case ACTION_TYPES.AUTH_ERROR:
      return { ...state, loading: false, error: action.payload };

    case ACTION_TYPES.AUTH_LOGOUT:
      return { ...state, user: null, loading: false, error: null };

    default:
      return state;
  }
}
