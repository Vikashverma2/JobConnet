import { ACTION_TYPES } from './actionTypes';
import { getCombinedJobs } from '../data/JobsData';

export const initialJobState = {
  items: getCombinedJobs(),
  companyItems: [],
  selectedJob: null,
  loading: false,
  error: null,
};

export function jobReducer(state, action) {
  switch (action.type) {
    case ACTION_TYPES.JOBS_LOADING:
      return { ...state, loading: true, error: null };

    case ACTION_TYPES.JOBS_LOADED:
      return {
        ...state,
        items: action.payload.isCompany ? state.items : action.payload.jobs,
        companyItems: action.payload.isCompany ? action.payload.jobs : state.companyItems,
        loading: false,
        error: null,
      };

    case ACTION_TYPES.JOB_DETAIL_LOADED:
      return { ...state, selectedJob: action.payload, loading: false, error: null };

    case ACTION_TYPES.JOB_CREATED:
      return {
        ...state,
        items: [action.payload, ...state.items],
        companyItems: [action.payload, ...state.companyItems],
        loading: false,
        error: null,
      };

    case ACTION_TYPES.JOB_DELETED:
      return {
        ...state,
        items: state.items.filter((j) => j.id !== action.payload),
        companyItems: state.companyItems.filter((j) => j.id !== action.payload),
        loading: false,
      };

    case ACTION_TYPES.JOBS_ERROR:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}
