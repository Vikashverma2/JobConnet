import {
  apiGetJobs,
  apiGetJobById,
  apiGetJobsByCompany,
  apiCreateJob,
  apiDeleteJob,
} from '../api/api';
import { getCombinedJobs } from '../data/JobsData';
import { pickRandomJobColor } from '../constants/jobConstants';
import { ACTION_TYPES } from '../reducers/actionTypes';

const mergeWithFallback = (apiJobs) => {
  const fallback = getCombinedJobs();
  if (!Array.isArray(apiJobs)) return fallback;
  const apiIds = new Set(apiJobs.map((j) => j.id));
  return [...apiJobs, ...fallback.filter((j) => !apiIds.has(j.id))];
};

const jobActions = {
  async fetchAll(dispatch) {
    dispatch({ type: ACTION_TYPES.JOBS_LOADING });
    const res = await apiGetJobs();

    if (res.ok) {
      const jobs = mergeWithFallback(res.data);
      dispatch({ type: ACTION_TYPES.JOBS_LOADED, payload: { jobs, isCompany: false } });
      return jobs;
    } else {
      const fallback = getCombinedJobs();
      dispatch({ type: ACTION_TYPES.JOBS_LOADED, payload: { jobs: fallback, isCompany: false } });
      return fallback;
    }
  },

  async fetchById(dispatch, id) {
    dispatch({ type: ACTION_TYPES.JOBS_LOADING });
    const fallback = getCombinedJobs();
    const localMatch = fallback.find((j) => j.id === id) || null;
    const res = await apiGetJobById(id);

    if (res.ok && res.data) {
      dispatch({ type: ACTION_TYPES.JOB_DETAIL_LOADED, payload: res.data });
      return res.data;
    } else {
      dispatch({ type: ACTION_TYPES.JOB_DETAIL_LOADED, payload: localMatch });
      return localMatch;
    }
  },

  async fetchByCompany(dispatch, companyId) {
    dispatch({ type: ACTION_TYPES.JOBS_LOADING });
    const res = await apiGetJobsByCompany(companyId);

    if (res.ok) {
      dispatch({ type: ACTION_TYPES.JOBS_LOADED, payload: { jobs: res.data, isCompany: true } });
      return { ok: true, data: res.data };
    } else {
      dispatch({ type: ACTION_TYPES.JOBS_ERROR, payload: res.error });
      return { ok: false, error: res.error };
    }
  },

  async create(dispatch, payload) {
    const res = await apiCreateJob({
      ...payload,
      color: payload.color || pickRandomJobColor(),
    });

    if (res.ok) {
      dispatch({ type: ACTION_TYPES.JOB_CREATED, payload: res.data });
      return { ok: true, data: res.data };
    } else {
      dispatch({ type: ACTION_TYPES.JOBS_ERROR, payload: res.error });
      return { ok: false, error: res.error };
    }
  },

  async remove(dispatch, jobId, companyId) {
    const res = await apiDeleteJob(jobId, companyId);
    if (res.ok) {
      dispatch({ type: ACTION_TYPES.JOB_DELETED, payload: jobId });
      return { ok: true };
    } else {
      return { ok: false, error: res.error };
    }
  },
};

export default jobActions;
