import { initialAuthState, authReducer } from './authReducer';
import { initialJobState, jobReducer } from './jobReducer';
import { initialApplicationState, applicationReducer } from './applicationReducer';

export const initialState = {
  auth: initialAuthState,
  jobs: initialJobState,
  applications: initialApplicationState,
};

export function rootReducer(state, action) {
  return {
    auth: authReducer(state.auth, action),
    jobs: jobReducer(state.jobs, action),
    applications: applicationReducer(state.applications, action),
  };
}
