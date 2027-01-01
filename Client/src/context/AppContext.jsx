import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { initialState, rootReducer } from '../reducers/rootReducer';
import { authActions, jobActions, applicationActions } from '../actions';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(rootReducer, initialState);

  useEffect(() => {
    const syncAuth = () => authActions.sync(dispatch);
    window.addEventListener('storage', syncAuth);
    window.addEventListener('jc_auth_change', syncAuth);
    return () => {
      window.removeEventListener('storage', syncAuth);
      window.removeEventListener('jc_auth_change', syncAuth);
    };
  }, []);

  const value = {
    state,
    dispatch,
    authActions,
    jobActions,
    applicationActions,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used inside <AppProvider>');
  }
  return context;
}
