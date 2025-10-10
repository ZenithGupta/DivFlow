import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router-dom';
import request from '../../utils/request.utils';
import moment from 'moment';
import './JobDetails.scss';

const JobDetails = () => {
    const { jobId } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const [bidAmount, setBidAmount] = useState('');
    const [deliveryDays, setDeliveryDays] = useState('');
    const [proposal, setProposal] = useState('');

    const { data: job, isLoading, isError } = useQuery({
        queryKey: ['job', jobId],
        queryFn: () => request.get(`/jobs/${jobId}`).then(res => res.data),
    });

    const bidMutation = useMutation({
        mutationFn: (newBid) => {
            return request.post(`/jobs/${jobId}/bid`, newBid);
        },
        onSuccess: () => {
            alert("Your bid was placed successfully!");
            navigate('/jobs');
        },
        onError: (err) => {
            alert(err.response?.data?.message || "Failed to place bid.");
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        bidMutation.mutate({ bidAmount, deliveryDays, proposal });
    };

    if (isLoading) return <div className="loading">Loading Job Details...</div>;
    if (isError) return <div className="error">Could not load job.</div>;

    return (
        <div className="job-details-page">
            <div className="container">
                <div className="job-summary">
                    <span className="posted-date">Posted {moment(job.createdAt).fromNow()}</span>
                    <h1>{job.title}</h1>
                    <div className="job-meta">
                        <span>Budget: <strong>${job.budget}</strong></span>
                        <span>Delivery: <strong>{job.deliveryTime} Days</strong></span>
                    </div>
                    <h2>Job Description</h2>
                    <p className="description">{job.desc}</p>
                </div>
                
                <div className="bid-form-container">
                    <h2>Place Your Bid</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="bidAmount">Your Bid Amount ($)</label>
                                <input 
                                    type="number" 
                                    id="bidAmount" 
                                    value={bidAmount}
                                    onChange={(e) => setBidAmount(e.target.value)}
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="deliveryDays">Delivery in (Days)</label>
                                <input 
                                    type="number" 
                                    id="deliveryDays" 
                                    value={deliveryDays}
                                    onChange={(e) => setDeliveryDays(e.target.value)}
                                    required 
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="proposal">Your Proposal</label>
                            <textarea 
                                id="proposal" 
                                rows="8" 
                                placeholder="Explain why you are the best fit for this project..."
                                value={proposal}
                                onChange={(e) => setProposal(e.target.value)}
                                required
                            ></textarea>
                        </div>
                        <button type="submit" disabled={bidMutation.isLoading}>
                            {bidMutation.isLoading ? "Submitting..." : "Submit Bid"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default JobDetails;