import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { registerStudent, loginStudent, getStudentProfile } from '../../services/studentService';

export const register = createAsyncThunk(
    'student/register',
    async (payload, { rejectWithValue }) => {
        try {
            return await registerStudent(payload);
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

export const login = createAsyncThunk(
    'student/login',
    async (payload, { rejectWithValue }) => {
        try {
            return await loginStudent(payload);
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);


export const getProfile = createAsyncThunk(
    'student/getProfile',
    async (payload, { rejectWithValue }) => {
        try {
            return await getStudentProfile(payload);
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);


const studentSlice = createSlice({
    name: 'student',
    initialState: { loading: false, error: null, success: false, message: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(register.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
                state.message = null;
            })
            .addCase(register.fulfilled, (state) => {
                state.loading = false;
                state.success = true;
                state.message = 'Registration successful';
            })
            .addCase(register.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.message = null;
            })

        builder
            .addCase(login.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
                state.message = null;
            })
            .addCase(login.fulfilled, (state) => {
                state.loading = false;
                state.success = true;
                state.message = state.message;
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.message = null;
            });

        builder
            .addCase(getProfile.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(getProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.profile = action.payload;
                state.message = action.payload.message;
            })
            .addCase(getProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export default studentSlice.reducer;