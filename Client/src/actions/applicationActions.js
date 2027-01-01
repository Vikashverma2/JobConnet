import {
  apiApplyJob,
  apiGetMyApplications,
  apiGetCompanyApplications,
  apiCheckApplied,
  apiUpdateApplicationStatus,
} from '../api/api';
import { ACTION_TYPES } from '../reducers/actionTypes';

const APPLIED_STORAGE_KEY = 'appliedJobs';

const syncAppliedStorage = (jobId) => {
  const raw = localStorage.getItem(APPLIED_STORAGE_KEY);
  const applied = raw ? JSON.parse(raw) : [];
  if (!applied.includes(jobId)) {
    localStorage.setItem(APPLIED_STORAGE_KEY, JSON.stringify([...applied, jobId]));
  }
};

const applicationActions = {
  async fetchMyApplications(dispatch, userId) {
    dispatch({ type: ACTION_TYPES.APPS_LOADING });
    const res = await apiGetMyApplications(userId);

    if (res.ok) {
      dispatch({ type: ACTION_TYPES.APPS_LOADED, payload: res.data });
      return { ok: true, data: res.data };
    } else {
      dispatch({ type: ACTION_TYPES.APPS_ERROR, payload: res.error });
      return { ok: false, error: res.error };
    }
  },

  async fetchAppliedIds(dispatch, userId) {
    if (!userId) return [];
    const res = await apiGetMyApplications(userId);

    if (res.ok && Array.isArray(res.data)) {
      const ids = res.data.map((a) => a.jobId);
      dispatch({ type: ACTION_TYPES.APPLIED_IDS_LOADED, payload: ids });
      return ids;
    } else {
      return [];
    }
  },

  async fetchCompanyApplications(dispatch, companyId) {
    dispatch({ type: ACTION_TYPES.APPS_LOADING });
    const res = await apiGetCompanyApplications(companyId);

    if (res.ok) {
      dispatch({ type: ACTION_TYPES.APPS_LOADED, payload: res.data });
      return { ok: true, data: res.data };
    } else {
      dispatch({ type: ACTION_TYPES.APPS_ERROR, payload: res.error });
      return { ok: false, error: res.error };
    }
  },

  async checkApplied(jobId, userId) {
    if (!jobId || !userId) return false;
    const res = await apiCheckApplied(jobId, userId);
    if (res.ok) return !!res.data?.hasApplied;
    return false;
  },

  async apply(dispatch, payload) {
    const res = await apiApplyJob(payload);

    if (res.ok) {
      syncAppliedStorage(payload.jobId);
      dispatch({ type: ACTION_TYPES.APP_SUBMITTED, payload: res.data });
      return { ok: true, data: res.data };
    } else {
      dispatch({ type: ACTION_TYPES.APPS_ERROR, payload: res.error });
      return { ok: false, error: res.error };
    }
  },

  async updateStatus(dispatch, appId, status) {
    const res = await apiUpdateApplicationStatus(appId, status);

    if (res.ok) {
      dispatch({ type: ACTION_TYPES.APP_STATUS_UPDATED, payload: { appId, status } });
      return { ok: true };
    } else {
      return { ok: false, error: res.error };
    }
  },
};

export default applicationActions;
