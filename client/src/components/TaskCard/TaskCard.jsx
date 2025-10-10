import React from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import request from '../../utils/request.utils';
import moment from 'moment';
import './TaskCard.scss';

const TaskCard = ({ task, projectId }) => {
    const queryClient = useQueryClient();
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const isAssignedToMe = task.assignedTo._id === currentUser._id;

    const statusMutation = useMutation({
        mutationFn: (newStatus) => {
            return request.patch(`/projects/${projectId}/tasks/${task._id}`, { status: newStatus });
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['tasks', projectId]);
        },
        onError: (err) => {
            alert(err.response?.data?.message || "Failed to update status.");
        }
    });

    const handleStatusChange = (e) => {
        statusMutation.mutate(e.target.value);
    };

    return (
        <div className="task-card">
            <div className="task-header">
                <h4>{task.title}</h4>
                <div className="assigned-to">
                    <img src={task.assignedTo.img || '/img/noavatar.png'} alt={task.assignedTo.username} />
                </div>
            </div>
            <p className="task-desc">{task.description}</p>
            <div className="task-footer">
                <span className="deadline">
                    Due: {moment(task.deadline).format("MMM Do")}
                </span>
                {isAssignedToMe ? (
                    <select value={task.status} onChange={handleStatusChange} disabled={statusMutation.isLoading}>
                        <option value="todo">To Do</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>
                ) : (
                    <span className={`status-tag ${task.status}`}>{task.status.replace('-', ' ')}</span>
                )}
            </div>
        </div>
    );
};

export default TaskCard;