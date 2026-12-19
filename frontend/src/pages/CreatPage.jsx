import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router';
import { ArrowLeftIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';
import api from '../lib/axios';

const CreatPage = () => {
	const [title, setTitle] = useState('');
	const [content, setContent] = useState('');
	const [loading, setLoading] = useState(false);

	const navigate = useNavigate();

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!title.trim() || !content) {
			toast.error('All fields are needed');
			return;
		}

		setLoading(true);
		try {
			await api.post('/notes', {
				title,
				content,
			});

			toast.success('note created successfully');
			navigate('/');
		} catch (error) {
			console.log(error);

			if (err.response.status === 429) {
				toast.error('slow down!, you are creating notes too fast');
			} else {
				toast.error('failed to create note, try again later');
			}
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-base-200">
			<div className="container mx-auto px-4 py-8">
				<div className="max-w-2xl mx-auto">
					<Link to={'/'} className="btn btn-ghost mb-6">
						<ArrowLeftIcon className="size-5" />
						Back to Notes
					</Link>
					<div className="card bg-base-100">
						<div className="card-body">
							<h2 className="card-title text-2xl mb-4">Create A new Note</h2>
							<form onSubmit={handleSubmit}>
								<div className="form-control mb-4">
									<label className="label">
										<span className="label-text">Title</span>
									</label>
									<input
										type="text"
										placeholder="note title"
										className="input input-bordered"
										value={title}
										onChange={(e) => setTitle(e.target.value)}
									/>
								</div>
								<div className="form-control mb-4">
									<label className="label">
										<span className="label-text">Content</span>
									</label>
									<textarea
										placeholder="write your note here..."
										className="textarea textarea-bordered h-32"
										value={content}
										onChange={(e) => setContent(e.target.value)}
									/>
								</div>
								<div className="card-actions justify-end">
									<button
										type="submit"
										className="btn btn-primary"
										disabled={loading}
									>
										{loading ? 'creating...' : 'Create Note'}
									</button>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default CreatPage;
