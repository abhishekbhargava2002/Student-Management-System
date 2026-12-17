'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../store/slices/studentSlice';

const initialForm = { email: '', password: '' };

export default function LoginForm() {
    const [form, setForm] = useState(initialForm);
    const dispatch = useDispatch();
    const { loading, error, success, message } = useSelector((state) => state.student);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await dispatch(login(form));
        if (login.fulfilled.match(result)) setForm(initialForm);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
            <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />

            <button type="submit" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
            </button>

            {error && <p role="alert">{error}</p>}
            {success && message && <p role="alert">{message}</p>}
        </form>
    );
}