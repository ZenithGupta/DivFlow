import React, { useState, useRef, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import request from '../../utils/request.utils';
import moment from 'moment';
import './ProjectChat.scss';

const ProjectChat = ({ conversation }) => {
    const [text, setText] = useState('');
    const queryClient = useQueryClient();
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const messagesEndRef = useRef(null);

    const { data: messages, isLoading } = useQuery({
        queryKey: ['projectMessages', conversation._id],
        queryFn: () => request.get(`/project-conversations/${conversation._id}/messages`).then(res => res.data),
        refetchInterval: 3000, // Refetch messages every 3 seconds
    });

    const mutation = useMutation({
        mutationFn: (newMessage) => {
            return request.post(`/project-conversations/${conversation._id}/messages`, newMessage);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['projectMessages', conversation._id]);
            setText('');
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        mutation.mutate({ text });
    };

    // Auto-scroll to the bottom of the chat
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const otherParticipant = conversation.participants.find(p => p._id !== currentUser._id);

    return (
        <div className="project-chat">
            <div className="chat-header">
                <h3>Chat with {otherParticipant.username}</h3>
            </div>
            <div className="messages-area">
                {isLoading && <p>Loading messages...</p>}
                {messages?.map(msg => (
                    <div 
                        key={msg._id} 
                        className={`message-item ${msg.senderId._id === currentUser._id ? 'owner' : ''}`}
                    >
                        <img 
                            src={msg.senderId.img || '/img/noavatar.png'} 
                            alt={msg.senderId.username} 
                        />
                        <div className="message-content">
                            <p>{msg.text}</p>
                            <span>{moment(msg.createdAt).fromNow()}</span>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>
            <form className="message-input" onSubmit={handleSubmit}>
                <textarea 
                    placeholder="Type a message..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <button type="submit" disabled={mutation.isLoading}>Send</button>
            </form>
        </div>
    );
};

export default ProjectChat;