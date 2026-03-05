import { createSlice } from "@reduxjs/toolkit";

const initialToken = localStorage.getItem("token") || null;
const initialUser = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null;

const authSlice = createSlice({
    name: "auth",
    initialState: {
        token: initialToken,
        user: initialUser,
        loading: true
    },
    reducers: {
        login: (state, action) => {
            state.token = action.payload.token;
            state.user = action.payload.user;
            localStorage.setItem("token", action.payload.token);
            localStorage.setItem("user", JSON.stringify(action.payload.user));
        },
        logout: (state) => {
            state.token = "";
            state.user = null;
            localStorage.removeItem("token");
            localStorage.removeItem("user");
        },
        setLoading: (state, action) => {
            state.loading = action.payload
        }
    }
});

export const { login, logout, setLoading } = authSlice.actions;

export default authSlice.reducer;