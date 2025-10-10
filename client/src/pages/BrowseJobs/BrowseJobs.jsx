import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import request from '../../utils/request.utils';
import moment from 'moment';
import './BrowseJobs.scss';

const BrowseJobs = () => {
    const { data: jobs, isLoading, isError } = useQuery({
        queryKey: ['openJobs'],
        queryFn: () => request.get('/jobs').then(res => res.data),
    });

    if (isLoading) return <div className="loading">Finding open jobs...</div>;
    if (isError) return <div className="error">Could not load jobs. Please try again later.</div>;

    // --- SOLUTION ---
    // Filter out any jobs that might have a missing client before rendering
    const validJobs = jobs.filter(job => job.clientId);

    return (
        <div className="browse-jobs">
            <div className="container">
                <div className="title">
                    <h1>Find Your Next Project</h1>
                    <p>Browse open opportunities posted by clients from around the world.</p>
                </div>
                <div className="job-list">
                    {validJobs.length === 0 ? (
                        <p className="no-jobs">There are currently no open jobs. Check back soon!</p>
                    ) : (
                        // Map over the filtered list of valid jobs
                        validJobs.map(job => (
                            <div className="job-card" key={job._id}>
                                <div className="job-header">
                                    <h3>{job.title}</h3>
                                    <span className="budget">Up to ${job.budget}</span>
                                </div>
                                <p className="description">{job.desc.substring(0, 200)}...</p>
                                <div className="job-footer">
                                    <div className="client-info">
                                        {/* Safely access the username */}
                                        <span>by {job.clientId?.username || 'Unknown Client'}</span>
                                        <span className="posted-date">Posted {moment(job.createdAt).fromNow()}</span>
                                    </div>
                                    <Link to={`/jobs/${job._id}`}>
                                        <button className="bid-btn">View and Bid</button>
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

export default BrowseJobs;