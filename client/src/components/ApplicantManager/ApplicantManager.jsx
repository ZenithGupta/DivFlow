import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom'; // Import Link
import request from '../../utils/request.utils';
import './ApplicantManager.scss';

const ApplicantManager = ({ requestId, projectId }) => {
    const queryClient = useQueryClient();

    const { data: applications, isLoading, isError } = useQuery({
        queryKey: ['applications', requestId],
        queryFn: () => request.get(`/freelancing-requests/${requestId}/applications`).then(res => res.data),
    });

    const decisionMutation = useMutation({
        mutationFn: ({ applicationId, status }) => {
            return request.patch(`/freelancing-requests/applications/${applicationId}`, { status });
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['applications', requestId]);
            queryClient.invalidateQueries(['project', projectId]);
        },
        onError: (err) => {
            alert(err.response?.data?.message || "An error occurred.");
        }
    });

    const handleDecision = (applicationId, status) => {
        decisionMutation.mutate({ applicationId, status });
    };

    if (isLoading) return <p>Loading applicants...</p>;
    if (isError) return <p>Could not load applicants.</p>;

    return (
        <div className="applicant-manager">
            {applications.length === 0 ? (
                <p>No applications received yet.</p>
            ) : (
                applications.map(app => (
                    <div className="applicant-card" key={app._id}>
                        {/* --- MODIFICATION START --- */}
                        <Link to={`/users/${app.freelancerId._id}`} className="applicant-info-link">
                            <div className="applicant-info">
                                <img src={app.freelancerId.img || '/img/noavatar.png'} alt={app.freelancerId.username} />
                                <strong>{app.freelancerId.username}</strong>
                            </div>
                        </Link>
                        {/* --- MODIFICATION END --- */}
                        
                        <p className="cover-letter">"{app.coverLetter}"</p>
                        <div className="applicant-status">
                            Status: <span className={`status-${app.status}`}>{app.status}</span>
                        </div>
                        {app.status === 'pending' && (
                             <div className="decision-buttons">
                                <button 
                                    className="accept-btn" 
                                    onClick={() => handleDecision(app._id, 'accepted')}
                                    disabled={decisionMutation.isLoading}
                                >
                                    Accept
                                </button>
                                <button 
                                    className="reject-btn" 
                                    onClick={() => handleDecision(app._id, 'rejected')}
                                    disabled={decisionMutation.isLoading}
                                >
                                    Reject
                                </button>
                            </div>
                        )}
                    </div>
                ))
            )}
        </div>
    );
};

export default ApplicantManager;