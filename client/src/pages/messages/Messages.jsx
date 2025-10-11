import React from "react";
import { Link } from "react-router-dom";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import moment from "moment";

import "./Messages.scss";
import request from "../../utils/request.utils";

const Messages = () => {
  const queryClient = useQueryClient();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const mutation = useMutation({
    mutationFn: ({ id }) => request.patch(`/conversations/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
  });

  const { data, isLoading, isError } = useQuery({
    queryKey: ["conversations"],
    queryFn: () => request.get("http://localhost:8080/api/conversations").then((res) => res.data.data),
  });

  if (isLoading) return <div className="loading">Loading conversations...</div>;
  if (isError) return <div className="error">Error loading conversations.</div>;

  const handleRead = (id) => {
    mutation.mutate({ id });
  };

  return (
    <div className="messages">
      <div className="container">
        <div className="title">
          <h1>Your Conversations</h1>
        </div>
        <div className="message-list">
            {data && data.length > 0 ? (
              data.map((conversation) => (
                <div
                  className={`message-card ${
                    (currentUser.isSeller && !conversation.readBySeller) ||
                    (!currentUser.isSeller && !conversation.readByBuyer)
                      ? `active`
                      : ``
                  }`}
                  key={conversation.id}
                >
                  <div className="user-info">
                    {currentUser.isSeller
                      ? conversation.buyerId.username
                      : conversation.sellerId.username}
                  </div>
                  <div className="last-message">
                    <Link to={`/message/${conversation.id}`} className="link">
                      {conversation.lastMessage?.substring(0, 100)}...
                    </Link>
                  </div>
                  <div className="date">{moment(conversation.updatedAt).fromNow()}</div>
                  <div className="action">
                    {(currentUser.isSeller && !conversation.readBySeller) ||
                    (!currentUser.isSeller && !conversation.readByBuyer) ? (
                      <button onClick={() => handleRead(conversation.id)}>
                        Mark as Read
                      </button>
                    ) : (
                      <Link to={`/message/${conversation.id}`} className="link">
                        <button className="view-btn">View</button>
                      </Link>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p>No messages found.</p>
            )}
        </div>
      </div>
    </div>
  );
};

export default Messages;