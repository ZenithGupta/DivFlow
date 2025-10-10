import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams, useNavigate, Link } from "react-router-dom";
import request from "../../utils/request.utils";
import "./ViewBids.scss";

const ViewBids = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Query for the job details to check its status
  const { data: jobData, isLoading: isLoadingJob } = useQuery({
    queryKey: ["job", jobId],
    // NOTE: We need a backend route to get a single job. Let's assume GET /api/jobs/:id exists.
    // We will need to add this to the backend if it doesn't exist.
    // For now, let's assume it does.
    queryFn: () => request.get(`/jobs/${jobId}`).then((res) => res.data),
    enabled: !!jobId, // Only run this query if jobId exists
  });

  // Query for the bids
  const {
    data: bids,
    isLoading: isLoadingBids,
    isError,
  } = useQuery({
    queryKey: ["bidsForJob", jobId],
    queryFn: () => request.get(`/jobs/${jobId}/bids`).then((res) => res.data),
    enabled: !!jobId, // Only run this query if jobId exists
  });

  const awardMutation = useMutation({
    mutationFn: (bidId) => {
      return request.post(`/jobs/${jobId}/award/${bidId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["myJobs"]);
      navigate("/my-projects");
    },
    onError: (err) => {
      console.error("Failed to award job:", err);
      alert(err.response?.data?.message || "An error occurred.");
    },
  });

  const handleAward = (bidId) => {
    awardMutation.mutate(bidId);
  };

  const isJobOpen = jobData?.status === "open";

  if (isLoadingBids || isLoadingJob)
    return <div className="loading">Loading bids...</div>;
  if (isError) return <div className="error">Could not load bids.</div>;

  return (
    <div className="view-bids">
      <div className="container">
        <h1>Bids for Your Job</h1>
        {!isJobOpen && jobData && (
          <div className="job-awarded-message">
            This job has already been awarded.
          </div>
        )}
        {bids.length === 0 ? (
          <p>No bids have been placed on this job yet.</p>
        ) : (
          <div className="bid-list">
            {bids.map((bid) => (
              <div className="bid-card" key={bid._id}>
                <div className="freelancer-info">
                  <Link to={`/users/${bid.freelancerId._id}`} className="link">
                    <img
                      src={bid.freelancerId.img || "/img/noavatar.png"}
                      alt={bid.freelancerId.username}
                    />
                    <span>{bid.freelancerId.username}</span>
                  </Link>
                </div>
                <p className="proposal">"{bid.proposal}"</p>
                <div className="bid-details">
                  <span className="amount">${bid.bidAmount}</span>
                  <span className="delivery">{bid.deliveryDays} days</span>
                  <button
                    className="award-btn"
                    onClick={() => handleAward(bid._id)}
                    disabled={!isJobOpen || awardMutation.isLoading}
                  >
                    {awardMutation.isLoading ? "Awarding..." : "Award Job"}
                  </button>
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
