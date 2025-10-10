import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import request from '../../utils/request.utils';
import './CreateTaskModal.scss';

const CreateTaskModal = ({ project, onClose }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [deadline, setDeadline] = useState('');
    const [assignedTo, setAssignedTo] = useState('');
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: (newTask) => {
            return request.post(`/projects/${project._id}/tasks`, newTask);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['tasks', project._id]);
            onClose(); // Close the modal on success
        },
        onError: (err) => {
            alert(err.response?.data?.message || "Failed to create task.");
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        mutation.mutate({ title, description, deadline, assignedTo });
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>Create a New Task</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="title">Task Title</label>
                        <input id="title" type="text" value={title} onChange={e => setTitle(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea id="description" rows="4" value={description} onChange={e => setDescription(e.target.value)} required />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="assignedTo">Assign To</label>
                            <select id="assignedTo" value={assignedTo} onChange={e => setAssignedTo(e.target.value)} required>
                                <option value="" disabled>Select a team member</option>
                                {project.team.map(member => (
                                    <option key={member._id} value={member._id}>{member.username}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label htmlFor="deadline">Deadline</label>
                            <input id="deadline" type="date" value={deadline} onChange={e => setDeadline(e.target.value)} required />
                        </div>
                    </div>
                    <div className="modal-actions">
                        <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn-primary" disabled={mutation.isLoading}>
                            {mutation.isLoading ? "Creating..." : "Create Task"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateTaskModal;