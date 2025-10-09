import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import request from '../../utils/request.utils';
import './ViewBids.scss';

const ViewBids = () => {
    const { jobId } = useParams();
    const { data: bids, isLoading, isError } = useQuery({
        queryKey: ['bidsForJob', jobId],
        queryFn: () => request.get(`/jobs/${jobId}/bids`).then(res => res.data),
    });

    if (isLoading) return <div className="loading">Loading bids...</div>;
    if (isError) return <div className="error">Could not load bids.</div>;

    return (
        <div className="view-bids">
            <div className="container">
                <h1>Bids for Your Job</h1>
                {bids.length === 0 ? (
                    <p>No bids have been placed on this job yet.</p>
                ) : (
                    <div className="bid-list">
                        {bids.map(bid => (
                            <div className="bid-card" key={bid._id}>
                                <div className="freelancer-info">
                                    <img src={bid.freelancerId.img || '/img/noavatar.png'} alt={bid.freelancerId.username} />
                                    <span>{bid.freelancerId.username}</span>
                                </div>
                                <p className="proposal">"{bid.proposal}"</p>
                                <div className="bid-details">
                                    <span className="amount">${bid.bidAmount}</span>
                                    <span className="delivery">{bid.deliveryDays} days</span>
                                    <button className="award-btn">Award Job</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ViewBids;
