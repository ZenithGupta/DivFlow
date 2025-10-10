import React from 'react';
import { useQuery } from '@tanstack/react-query';
import request from '../../utils/request.utils';
import TaskCard from '../TaskCard/TaskCard';
import './TaskBoard.scss';

const TaskBoard = ({ projectId }) => {
    const { data: tasks, isLoading, isError } = useQuery({
        queryKey: ['tasks', projectId],
        queryFn: () => request.get(`/projects/${projectId}/tasks`).then(res => res.data),
    });

    if (isLoading) return <p>Loading task board...</p>;
    if (isError) return <p>Could not load tasks.</p>;

    const columns = {
        todo: tasks.filter(task => task.status === 'todo'),
        'in-progress': tasks.filter(task => task.status === 'in-progress'),
        completed: tasks.filter(task => task.status === 'completed'),
    };

    return (
        <div className="task-board">
            <div className="task-column">
                <h3>To Do ({columns.todo.length})</h3>
                <div className="column-body">
                    {columns.todo.map(task => <TaskCard key={task._id} task={task} projectId={projectId} />)}
                </div>
            </div>
            <div className="task-column">
                <h3>In Progress ({columns['in-progress'].length})</h3>
                <div className="column-body">
                    {columns['in-progress'].map(task => <TaskCard key={task._id} task={task} projectId={projectId} />)}
                </div>
            </div>
            <div className="task-column">
                <h3>Completed ({columns.completed.length})</h3>
                <div className="column-body">
                    {columns.completed.map(task => <TaskCard key={task._id} task={task} projectId={projectId} />)}
                </div>
            </div>
        </div>
    );
};

export default TaskBoard;   