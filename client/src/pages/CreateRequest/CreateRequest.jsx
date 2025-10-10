import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router-dom';
import request from '../../utils/request.utils';
import './CreateRequest.scss';

const CreateRequest = () => {
    const { projectId } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        requiredSkills: '',
        paymentAmount: '',
        slots: '',
    });

    const mutation = useMutation({
        mutationFn: (newRequest) => {
            return request.post('/freelancing-requests', newRequest);
        },
        onSuccess: () => {
            alert("Your request has been posted!");
            navigate(`/projects/${projectId}`);
        },
        onError: (err) => {
            alert(err.response?.data?.message || "Failed to post request.");
        }
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const requestData = {
            ...formData,
            projectId,
            // Convert comma-separated skills into an array
            requiredSkills: formData.requiredSkills.split(',').map(skill => skill.trim()),
            paymentAmount: parseInt(formData.paymentAmount, 10),
            slots: parseInt(formData.slots, 10),
        };
        mutation.mutate(requestData);
    };

    return (
        <div className="create-request">
            <div className="container">
                <h1>Create a New Hiring Request</h1>
                <p>Fill out the details below to find freelancers to join your project team.</p>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="title">Request Title</label>
                        <input 
                            type="text" 
                            id="title" 
                            name="title" 
                            placeholder="e.g., Seeking Expert React Developer"
                            onChange={handleChange}
                            required 
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea 
                            id="description" 
                            name="description" 
                            rows="6"
                            placeholder="Describe the role, responsibilities, and what you're looking for."
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>
                    <div className="form-group">
                        <label htmlFor="requiredSkills">Required Skills (comma-separated)</label>
                        <input 
                            type="text" 
                            id="requiredSkills" 
                            name="requiredSkills" 
                            placeholder="e.g., React, SCSS, Node.js"
                            onChange={handleChange}
                            required 
                        />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="paymentAmount">Payment Amount ($)</label>
                            <input 
                                type="number" 
                                id="paymentAmount" 
                                name="paymentAmount"
                                min="1"
                                onChange={handleChange}
                                required 
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="slots">Number of Freelancers Needed</label>
                            <input 
                                type="number" 
                                id="slots" 
                                name="slots" 
                                min="1"
                                onChange={handleChange}
                                required 
                            />
                        </div>
                    </div>
                    <button type="submit" disabled={mutation.isLoading}>
                        {mutation.isLoading ? "Posting..." : "Post Request"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateRequest;