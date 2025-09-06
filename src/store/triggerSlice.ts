import { createSlice } from '@reduxjs/toolkit';

interface TriggerState {
    shouldTrigger: boolean;
}

const initialState: TriggerState = {
    shouldTrigger: false,
};

const triggerSlice = createSlice({
    name: 'trigger',
    initialState,
    reducers: {
        triggerFunction: (state) => {
            state.shouldTrigger = true;
        },
        resetTrigger: (state) => {
            state.shouldTrigger = false;
        },
    },
});

export const { triggerFunction, resetTrigger } = triggerSlice.actions;
export default triggerSlice.reducer;
