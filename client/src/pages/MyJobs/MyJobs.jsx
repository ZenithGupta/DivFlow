import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import request from '../../utils/request.utils';
import './MyJobs.scss';

const MyJobs = () => {
    const { data: jobs, isLoading, isError } = useQuery({
        queryKey: ['myJobs'],
        queryFn: () => request.get('/jobs/my-jobs').then(res => res.data),
    });

    if (isLoading) return <div className="loading">Loading your jobs...</div>;
    if (isError) return <div className="error">Failed to load jobs.</div>;

    return (
        <div className="my-jobs">
            <div className="container">
                <div className="title">
                    <h1>My Posted Jobs</h1>
                    <Link to="/post-job">
                        <button>Post a New Job</button>
                    </Link>
                </div>
                <div className="job-list">
                    {jobs.length === 0 ? (
                        <p className="no-jobs-message">You haven't posted any jobs yet.</p>
                    ) : (
                        jobs.map(job => (
                            <div className="job-card" key={job._id}>
                                <div className="job-info">
                                    <h3>{job.title}</h3>
                                    <p className="status">Status: <span className={`status-${job.status}`}>{job.status}</span></p>
                                </div>
                                <div className="job-details">
                                    <p><strong>Budget:</strong> ${job.budget}</p>
                                    <p><strong>Delivery:</strong> {job.deliveryTime} days</p>
                                    <Link to={`/my-jobs/${job._id}/bids`}>
                                        <button className="view-bids">View Bids</button>
                                    </Link>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default MyJobs;