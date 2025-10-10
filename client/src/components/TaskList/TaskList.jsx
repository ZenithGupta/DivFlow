import React from 'react';
import { useQuery } from '@tanstack/react-query';
import request from '../../utils/request.utils';
import moment from 'moment';
import './TaskList.scss';

const TaskList = ({ projectId }) => {
    const { data: tasks, isLoading, isError } = useQuery({
        queryKey: ['tasks', projectId],
        queryFn: () => request.get(`/projects/${projectId}/tasks`).then(res => res.data)
    });

    if (isLoading) return <p>Loading tasks...</p>;
    if (isError) return <p>Could not load tasks.</p>;

    return (
        <div className="task-list">
            {tasks.length === 0 ? (
                <p>No tasks have been created for this project yet.</p>
            ) : (
                tasks.map(task => (
                    <div className="task-card" key={task._id}>
                        <div className="task-header">
                            <h4>{task.title}</h4>
                            <span className={`status ${task.status}`}>{task.status.replace('-', ' ')}</span>
                        </div>
                        <p className="task-desc">{task.description}</p>
                        <div className="task-footer">
                            <div className="assigned-to">
                                <span>Assigned to:</span>
                                <img src={task.assignedTo.img || '/img/noavatar.png'} alt={task.assignedTo.username} />
                                <strong>{task.assignedTo.username}</strong>
                            </div>
                            <div className="deadline">
                                Due: {moment(task.deadline).format("MMM Do, YYYY")}
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default TaskList;