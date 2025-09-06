// src/store/userSlice.ts
import { createSlice } from '@reduxjs/toolkit';

interface UserState {
    shouldReloadUser: boolean;
}

const initialState: UserState = {
    shouldReloadUser: false,
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        triggerUserReload: (state) => {
            state.shouldReloadUser = true;
        },
        resetUserReload: (state) => {
            state.shouldReloadUser = false;
        },
    },
});

export const { triggerUserReload, resetUserReload } = userSlice.actions;
export default userSlice.reducer;
