import React, { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useParams, Link } from 'react-router-dom';
import request from '../../utils/request.utils';
import { ApplicantManager, ProjectChat, CreateTaskModal, TaskBoard } from '../../components';
import './ProjectDashboard.scss';

const ProjectDashboard = () => {
    const { projectId } = useParams();
    const [showTaskModal, setShowTaskModal] = useState(false);
    const [activeConversation, setActiveConversation] = useState(null);
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    // Query for the main project data
    const { data: project, isLoading: isLoadingProject, isError: isErrorProject } = useQuery({
        queryKey: ['project', projectId],
        queryFn: () => request.get(`/projects/${projectId}`).then(res => res.data),
    });

    const isLeadFreelancer = currentUser?._id === project?.leadFreelancerId._id;
    const isClient = currentUser?._id === project?.clientId._id;

    // Query for project-specific conversations
    const { data: conversations } = useQuery({
        queryKey: ['projectConversations', projectId],
        queryFn: () => request.get(`/project-conversations/project/${projectId}`).then(res => res.data),
        enabled: !!project,
    });

    // Query for any hiring requests for this project
    const { data: requests, isLoading: isLoadingRequests } = useQuery({
        queryKey: ['requestsForProject', projectId],
        queryFn: () => request.get(`/freelancing-requests/project/${projectId}`).then(res => res.data),
        enabled: isLeadFreelancer,
    });

    // Mutation to create/get a conversation
    const conversationMutation = useMutation({
        mutationFn: (recipientId) => request.post('/project-conversations', { projectId, recipientId }),
        onSuccess: (data) => setActiveConversation(data.data),
    });

    const handleChatSelect = (recipientId) => {
        const existingConvo = conversations.find(c => c.participants.some(p => p._id === recipientId));
        if (existingConvo) {
            setActiveConversation(existingConvo);
        } else {
            conversationMutation.mutate(recipientId);
        }
    };

    if (isLoadingProject) return <div className="loading">Loading Project Dashboard...</div>;
    if (isErrorProject) return <div className="error">Could not load project.</div>;

    const chatListUsers = [];
    if (isClient) {
        chatListUsers.push(project.leadFreelancerId);
    } else if (isLeadFreelancer) {
        chatListUsers.push(project.clientId);
        project.team.forEach(member => {
            if (member._id !== currentUser._id) chatListUsers.push(member);
        });
    } else { // Team member
        chatListUsers.push(project.leadFreelancerId);
    }

    return (
        <>
            {showTaskModal && <CreateTaskModal project={project} onClose={() => setShowTaskModal(false)} />}
            <div className="project-dashboard">
                <div className="container">
                    <div className="project-header">
                        <h1>{project.jobId.title}</h1>
                        <p className="project-status">Status: <span>{project.status}</span></p>
                    </div>

                    <div className="panel-header">
                        <h2>Project Board</h2>
                        {isLeadFreelancer && (
                            <button className="action-btn" onClick={() => setShowTaskModal(true)}>+ Add Task</button>
                        )}
                    </div>
                    <div className="panel-card full-width-card">
                        <TaskBoard projectId={projectId} />
                    </div>

                    <div className="collaboration-zone">
                        <div className="chat-panel">
                            <h2>Project Chat</h2>
                            <div className="panel-card">
                                <ul className="chat-list">
                                    {chatListUsers.map(user => (
                                        <li 
                                            key={user._id} 
                                            className={`chat-list-item ${activeConversation?.participants.some(p => p._id === user._id) ? 'active' : ''}`}
                                            onClick={() => handleChatSelect(user._id)}
                                        >
                                            <img src={user.img || '/img/noavatar.png'} alt={user.username} />
                                            <span>{user.username}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            {activeConversation && <ProjectChat key={activeConversation._id} conversation={activeConversation} />}
                        </div>
                        
                        {isLeadFreelancer && (
                            <div className="recruitment-panel">
                                <h2>Team Recruitment</h2>
                                <div className="panel-card">
                                    <p>Need more help on this project?</p>
                                    <Link to={`/projects/${projectId}/create-request`}>
                                        <button className="action-btn">Create New Request</button>
                                    </Link>
                                </div>
                                {isLoadingRequests ? "Loading hiring requests..." : requests?.map(req => (
                                    <div className="panel-card" key={req._id}>
                                        <h3>Applicants for "{req.title}"</h3>
                                        <p>Status: <span className={req.status}>{req.status}</span></p>
                                        <ApplicantManager requestId={req._id} projectId={projectId} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProjectDashboard;