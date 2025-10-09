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
    // FIX: Changed "conversation" to "conversations"
    mutationFn: ({ id }) => request.patch(`/conversations/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
  });

  const { data, isLoading, isError } = useQuery({
    queryKey: ["conversations"],
    // FIX: Changed "conversation" to "conversations"
    queryFn: () => request.get("http://localhost:8080/api/conversations").then((res) => res.data.data),
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error</div>;

  const handleRead = (id) => {
    mutation.mutate({ id });
  };

  return (
    <div className="messages">
      <div className="container">
        <div className="title">
          <h1>Messages</h1>
        </div>
        <table>
          <tbody>
            <tr>
              <th>{currentUser.isSeller ? "Buyer" : "Seller"}</th>
              <th>Last Message</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
            {data && data.length > 0 ? (
              data.map((conversation) => (
                <tr
                  className={
                    (currentUser.isSeller && !conversation.readBySeller) ||
                    (!currentUser.isSeller && !conversation.readByBuyer)
                      ? `active`
                      : ``
                  }
                  key={conversation.id}
                >
                  <td>
                    {currentUser.isSeller
                      ? conversation.buyerId.username
                      : conversation.sellerId.username}
                  </td>

                  <td>
                    <Link to={`/message/${conversation.id}`} className="link">
                      {conversation.lastMessage?.substring(0, 100)}...
                    </Link>
                  </td>
                  <td>{moment(conversation.updatedAt).fromNow()}</td>
                  <td>
                    {(currentUser.isSeller && !conversation.readBySeller) ||
                    (!currentUser.isSeller && !conversation.readByBuyer) ? (
                      <button onClick={() => handleRead(conversation.id)}>
                        Mark as read
                      </button>
                    ) : (
                      <Link to={`/message/${conversation.id}`} className="link">
                        <button>View</button>
                      </Link>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  style={{ textAlign: "center", padding: "20px" }}
                >
                  No messages found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Messages;
