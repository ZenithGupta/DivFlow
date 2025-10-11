import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import request from '../../utils/request.utils';
import moment from 'moment';
import './BrowseRequests.scss';

const BrowseRequests = () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    const { data: requests, isLoading: isLoadingRequests, isError } = useQuery({
        queryKey: ['openRequests'],
        queryFn: () => request.get('/freelancing-requests').then(res => res.data),
    });

    const { data: myApplications, isLoading: isLoadingApps } = useQuery({
        queryKey: ['myApplications'],
        queryFn: () => request.get('/applications/my-applications').then(res => res.data),
        enabled: !!currentUser?.isSeller,
    });

    if (isLoadingRequests || isLoadingApps) return <div className="loading">Finding collaboration opportunities...</div>;
    if (isError) return <div className="error">Could not load requests. Please try again later.</div>;

    const appliedRequestIds = new Set(myApplications?.map(app => app.freelancingRequestId));

    const filteredRequests = requests
        .filter(req => req.leadFreelancerId) 
        .filter(req => 
            req.leadFreelancerId._id !== currentUser._id && !appliedRequestIds.has(req._id)
        );

    return (
        <div className="browse-requests">
            <div className="container">
                <div className="title">
                    <h1>Find a Project to Join</h1>
                    <p>Collaborate with other freelancers on exciting new projects.</p>
                </div>
                <div className="request-list">
                    {filteredRequests.length === 0 ? (
                        <p className="no-requests">There are currently no open requests that match your profile.</p>
                    ) : (
                        filteredRequests.map(req => (
                            <div className="request-card" key={req._id}>
                                <div className="request-header">
                                    <h3>{req.title}</h3>
                                    <span className="payment">Payment: ${req.paymentAmount}</span>
                                </div>
                                <div className="skills">
                                    {req.requiredSkills.map(skill => (
                                        <span key={skill} className="skill-tag">{skill}</span>
                                    ))}
                                </div>
                                <p className="description">{req.description.substring(0, 200)}...</p>
                                <div className="request-footer">
                                    <div className="lead-info">
                                        <img src={req.leadFreelancerId.img || '/img/noavatar.png'} alt={req.leadFreelancerId.username} />
                                        <span>by {req.leadFreelancerId.username}</span>
                                    </div>
                                    <Link to={`/requests/${req._id}`}>
                                        <button className="apply-btn">View & Apply</button>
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

export default BrowseRequests;