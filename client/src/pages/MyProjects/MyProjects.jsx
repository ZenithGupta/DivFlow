import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import request from '../../utils/request.utils';
import './MyProject.scss';

const MyProjects = () => {
    const { data: projects, isLoading, isError } = useQuery({
        queryKey: ['myProjects'],
        queryFn: () => request.get('/projects/my-projects').then(res => res.data),
    });

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (isLoading) return <div className="loading">Loading your projects...</div>;
    if (isError) return <div className="error">Failed to load projects.</div>;

    return (
        <div className="my-projects">
            <div className="container">
                <div className="title">
                    <h1>My Projects</h1>
                </div>
                <div className="project-list">
                    {projects.length === 0 ? (
                        <p className="no-projects-message">You don't have any active projects yet.</p>
                    ) : (
                        <table>
                            <thead>
                                <tr>
                                    <th>Project Title</th>
                                    <th>{currentUser.isSeller ? 'Client' : 'Lead Freelancer'}</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {projects.map(project => (
                                    <tr key={project._id}>
                                        <td>{project.jobId.title}</td>
                                        <td>
                                            {currentUser.isSeller 
                                                ? project.clientId.username 
                                                : project.leadFreelancerId.username
                                            }
                                        </td>
                                        <td>
                                            <span className={`status ${project.status}`}>{project.status}</span>
                                        </td>
                                        <td>
                                            <Link to={`/projects/${project._id}`}>
                                                <button className="view-btn">View Dashboard</button>
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MyProjects;