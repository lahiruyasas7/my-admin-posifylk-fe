import { TenantUser } from '@/types';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
    user: TenantUser | null;
    emailSubmitLoader: boolean;
    changePasswordLoader: boolean;
}

const initialState: AuthState = {
    user: null,
    emailSubmitLoader: false,
    changePasswordLoader: false,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        fetchUserDetails: (state, action: PayloadAction<string>) => {},
        setUser: (state, action: PayloadAction<any>) => {
            state.user = action.payload;
        },
        logout: (state) => {
            state.user = null;
        },
        isEmailSubmitLoading: (state, action: PayloadAction<boolean>) => {
            state.emailSubmitLoader = action.payload;
        },
        isChangePWSubmitLoading: (state, action: PayloadAction<boolean>) => {
            state.changePasswordLoader = action.payload;
        }
    }
});

export const authActions = authSlice.actions;
export default authSlice.reducer;