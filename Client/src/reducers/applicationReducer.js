import { ACTION_TYPES } from './actionTypes';

export const initialApplicationState = {
  items: [],
  appliedIds: [],
  loading: false,
  error: null,
};

export function applicationReducer(state, action) {
  switch (action.type) {
    case ACTION_TYPES.APPS_LOADING:
      return { ...state, loading: true, error: null };

    case ACTION_TYPES.APPS_LOADED:
      return { ...state, items: action.payload, loading: false, error: null };

    case ACTION_TYPES.APPLIED_IDS_LOADED:
      return { ...state, appliedIds: action.payload, loading: false };

    case ACTION_TYPES.APP_SUBMITTED:
      return {
        ...state,
        items: [action.payload, ...state.items],
        appliedIds: state.appliedIds.includes(action.payload.jobId)
          ? state.appliedIds
          : [...state.appliedIds, action.payload.jobId],
        loading: false,
        error: null,
      };

    case ACTION_TYPES.APP_STATUS_UPDATED:
      return {
        ...state,
        items: state.items.map((app) =>
          app.id === action.payload.appId
            ? { ...app, status: action.payload.status }
            : app
        ),
      };

    case ACTION_TYPES.APPS_ERROR:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}
