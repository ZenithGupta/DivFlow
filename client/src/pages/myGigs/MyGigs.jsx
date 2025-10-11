import React from "react";
import { Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import "./MyGigs.scss";
import request from "../../utils/request.utils";

const MyGigs = () => {
  const queryClient = useQueryClient();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const mutation = useMutation({
    mutationFn: (id) =>
      request.delete(`/gigs/${id}`).then((res) => res.data.data),
    onSuccess: () => queryClient.invalidateQueries("myGigs"),
  });

  const { data, isLoading, isError } = useQuery({
    queryKey: ["myGigs"],
    queryFn: () =>
      request
        .get(`http://localhost:8080/api/gigs?userId=${currentUser._id}`)
        .then((res) => res.data.data),
  });


  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error</div>;

  const handleDelete = (id) => {
    mutation.mutate(id);
  };

  return (
    <div className="my-gigs">
      <div className="container">
        <div className="title">
          <h1>My Gigs</h1>
          <Link to="/add">
            <button>Add New Gig</button>
          </Link>
        </div>
        <div className="gigs-list">
          {data && data.length > 0 ? (
            data.map((gig) => (
              <div className="gig-card" key={gig._id}>
                <img className="cover-image" src={gig.cover} alt={gig.title} />
                <div className="gig-info">
                  <h3>{gig.title}</h3>
                  <div className="stats">
                    <div className="stat-item">
                      <span>Price</span>
                      <strong>${gig.price}</strong>
                    </div>
                    <div className="stat-item">
                      <span>Sales</span>
                      <strong>{gig.sales}</strong>
                    </div>
                  </div>
                  <button className="delete-btn" onClick={() => handleDelete(gig._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p>You haven't created any gigs yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyGigs;