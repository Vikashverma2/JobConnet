import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { useApp } from '../../context/AppContext';
import { CATEGORY_ICONS, getCompanyInitials } from '../../constants/jobConstants';

const TYPE_FILTERS = ['All', 'Full-time', 'Contract', 'Part-time'];

function JobList() {
  const navigate = useNavigate();
  const { state, dispatch, jobActions, applicationActions } = useApp();
  const [activeFilter, setActiveFilter] = useState('All');
  const jobsData = state.jobs.items;
  const applied = state.applications.appliedIds;
  const user = state.auth.user;

  useEffect(() => {
    jobActions.fetchAll(dispatch);
    if (user?.id && user.role === 'seeker') {
      applicationActions.fetchAppliedIds(dispatch, user.id);
    }
  }, [dispatch, user?.id, user?.role]);

  const handleApply = (id) => {
    if (!user) {
      navigate('/login', { state: { returnTo: `/job/${id}/apply` } });
    } else {
      navigate(`/job/${id}/apply`);
    }
  };

  const filtered =
    activeFilter === 'All'
      ? jobsData
      : jobsData.filter((j) => j.type === activeFilter);

  return (
    <section className="job-list-section">
      {/* Section Header */}
      <div className="job-section-header">
        <div className="job-section-label">✦ Opportunities</div>
        <h2 className="job-list-title">
          Featured <span className="jl-highlight">Job Listings</span>
        </h2>
        <p className="job-section-sub">
          Explore top roles from leading companies across India.
        </p>

        {/* Filter Tabs */}
        <div className="job-filter-tabs">
          {TYPE_FILTERS.map((f) => (
            <button
              key={f}
              className={`filter-tab${activeFilter === f ? ' filter-active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Job Grid */}
      <div className="job-list-grid">
        {filtered.map((job) => (
          <div
            className="job-card"
            key={job.id}
            style={{ '--card-accent': job.color }}
          >
            {/* Card Top */}
            <div className="jc-top">
              <div
                className="company-avatar"
                style={{ background: `${job.color}18`, color: job.color }}
              >
                {getCompanyInitials(job.company)}
              </div>
              <div className="jc-meta">
                <span className="jc-company">{job.company}</span>
                <span className="jc-category">
                  {CATEGORY_ICONS[job.category] || '💼'} {job.category}
                </span>
              </div>
              {job.isNew && <span className="jc-new-badge">New</span>}
            </div>

            {/* Title */}
            <h3 className="job-name">{job.title}</h3>

            {/* Tags */}
            <div className="job-tags">
              <span className="tag tag-location">📍 {job.location}</span>
              <span
                className={`tag tag-type ${job.type === 'Full-time' ? 'tag-fulltime' : job.type === 'Contract' ? 'tag-contract' : 'tag-parttime'}`}
              >
                🕒 {job.type}
              </span>
            </div>

            {/* Description */}
            <p className="job-description">{job.description}</p>

            {/* Salary */}
            <div className="jc-salary">
              <span className="salary-icon">💰</span>
              <span>{job.salary}</span>
            </div>

            {/* Actions */}
            <div className="job-actions">
              <button
                onClick={() => navigate(`/job/${job.id}`)}
                className="btn-details"
              >
                View Details
              </button>
              <button
                onClick={() => handleApply(job.id)}
                className={`btn-apply${applied.includes(job.id) ? ' btn-applied' : ''}`}
                disabled={applied.includes(job.id)}
              >
                {applied.includes(job.id) ? '✓ Applied' : 'Apply Now'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* View All CTA */}
      <div className="job-view-all">
        <button className="btn-view-all" onClick={() => navigate('/jobs')}>
          View All Jobs &nbsp;→
        </button>
      </div>
    </section>
  );
}

export default JobList;
