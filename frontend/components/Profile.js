'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProfile } from '../store/slices/studentSlice';

const initialForm = { token: '' };
export default function Profile() {
    const [form, setForm] = useState(initialForm);
    const dispatch = useDispatch();
    const { loading, error, success, message } = useSelector((state) => state.student);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = dispatch(
            getProfile({ ...form })
        );
        if (getProfile.fulfilled.match(result)) setForm(initialForm);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="token" placeholder="Authorization Token" value={form.token} onChange={handleChange} required />
            <button type="submit" disabled={loading}>
                {loading ? 'Loading...' : 'Load Profile'}
            </button>

            {error && <p role="alert">{error}</p>}
            {success && message && <p role="alert">{message}</p>}
        </form>
    );
}