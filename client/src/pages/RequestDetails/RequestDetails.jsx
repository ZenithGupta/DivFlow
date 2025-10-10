import React, { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router-dom';
import request from '../../utils/request.utils';
import './RequestDetails.scss';

const RequestDetails = () => {
    const { requestId } = useParams();
    const navigate = useNavigate();
    const [coverLetter, setCoverLetter] = useState('');
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    const { data: requestData, isLoading, isError } = useQuery({
        queryKey: ['request', requestId],
        queryFn: () => request.get(`/freelancing-requests/${requestId}`).then(res => res.data),
    });

    // Fetch the user's applications to check if they've already applied
    const { data: myApplications, isLoading: isLoadingApps } = useQuery({
        queryKey: ['myApplications'],
        queryFn: () => request.get('/applications/my-applications').then(res => res.data),
        enabled: currentUser?.isSeller,
    });

    const applyMutation = useMutation({
        mutationFn: (newApplication) => {
            return request.post(`/freelancing-requests/${requestId}/apply`, newApplication);
        },
        onSuccess: () => {
            alert("Your application was submitted successfully!");
            navigate('/requests');
        },
        onError: (err) => {
            alert(err.response?.data?.message || "Failed to submit application.");
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        applyMutation.mutate({ coverLetter });
    };

    if (isLoading || isLoadingApps) return <div className="loading">Loading Request Details...</div>;
    if (isError) return <div className="error">Could not load this request.</div>;

    const isOwner = currentUser?._id === requestData.leadFreelancerId._id;
    const hasApplied = myApplications?.some(app => app.freelancingRequestId === requestId);

    return (
        <div className="request-details-page">
            <div className="container">
                <div className="request-summary">
                    {/* ... summary content remains the same ... */}
                    <h1>{requestData.title}</h1>
                    <div className="lead-info">
                        <img src={requestData.leadFreelancerId.img || '/img/noavatar.png'} alt={requestData.leadFreelancerId.username} />
                        <span>Posted by <strong>{requestData.leadFreelancerId.username}</strong></span>
                    </div>
                    <div className="request-meta">
                        <span>Payment: <strong>${requestData.paymentAmount}</strong></span>
                        <span>Openings: <strong>{requestData.slots}</strong></span>
                    </div>
                    <h2>Description</h2>
                    <p className="description">{requestData.description}</p>
                    <h2>Required Skills</h2>
                    <div className="skills">
                        {requestData.requiredSkills.map(skill => (
                            <span key={skill} className="skill-tag">{skill}</span>
                        ))}
                    </div>
                </div>

                {/* Conditional rendering logic */}
                {!isOwner && (
                    <div className="apply-form-container">
                        {hasApplied ? (
                            <div className="already-applied">
                                <h3>You have already applied for this position.</h3>
                            </div>
                        ) : (
                            <>
                                <h2>Apply Now</h2>
                                <form onSubmit={handleSubmit}>
                                    <div className="form-group">
                                        <label htmlFor="coverLetter">Your Cover Letter</label>
                                        <textarea 
                                            id="coverLetter" 
                                            rows="8" 
                                            placeholder="Explain why you are a great fit for this team..."
                                            value={coverLetter}
                                            onChange={(e) => setCoverLetter(e.target.value)}
                                            required
                                        ></textarea>
                                    </div>
                                    <button type="submit" disabled={applyMutation.isLoading}>
                                        {applyMutation.isLoading ? "Submitting..." : "Submit Application"}
                                    </button>
                                </form>
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default RequestDetails;