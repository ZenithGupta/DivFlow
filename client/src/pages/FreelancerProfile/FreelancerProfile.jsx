import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import request from '../../utils/request.utils';
import { GigCard, Review } from '../../components';
import './FreelancerProfile.scss';

const FreelancerProfile = () => {
    const { id } = useParams();

    const { data, isLoading, isError } = useQuery({
        queryKey: ['freelancerProfile', id],
        queryFn: () => request.get(`/users/${id}`).then(res => res.data.user),
    });

    if (isLoading) return <div className="loading">Loading Profile...</div>;
    if (isError) return <div className="error">Could not load profile.</div>;

    return (
        <div className="freelancer-profile">
            <div className="container">
                <div className="profile-sidebar">
                    <div className="profile-card">
                        <img src={data.img || '/img/noavatar.png'} alt={data.username} className="profile-pic" />
                        <h2>{data.username}</h2>
                        <div className="rating">
                            <img src="/img/star.png" alt="star" />
                            <strong>{data.avgRating}</strong>
                            <span>({data.reviewCount} reviews)</span>
                        </div>
                        <button>Contact Me</button>
                        <div className="profile-info">
                            <div className="info-item">
                                <span>From</span>
                                <strong>{data.country}</strong>
                            </div>
                            <div className="info-item">
                                <span>Member since</span>
                                <strong>{new Date(data.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</strong>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="profile-main">
                    <div className="about-section">
                        <h3>About Me</h3>
                        <p>{data.desc || "No description provided."}</p>
                    </div>

                    <div className="gigs-section">
                        <h3>My Gigs</h3>
                        <div className="gigs-list">
                            {data.gigs?.length > 0 ? (
                                data.gigs.map(gig => <GigCard key={gig._id} item={gig} />)
                            ) : (
                                <p>This freelancer has no active gigs.</p>
                            )}
                        </div>
                    </div>

                    <div className="reviews-section">
                        <h3>Reviews as a Seller</h3>
                        {data.reviews?.length > 0 ? (
                            data.reviews.map(review => <Review key={review._id} review={review} />)
                        ) : (
                            <p>This freelancer has not received any reviews yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FreelancerProfile;