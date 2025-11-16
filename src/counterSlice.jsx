import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    value: 0,
    history: [],
  },
  reducers: {
    increment: (state) => {
      state.history.push(state.value);
      state.value += 1;
    },
    decrement: (state) => {
      state.history.push(state.value);
      state.value -= 1;
    },
    reset: (state) => {
      state.history.push(state.value);
      state.value = 0;
    },
    back: (state) => {
      if (state.history.length > 0) {
        const last = state.history.pop();
        state.value = last;
      }
    },
  },
});

export const { increment, decrement, reset, back } = counterSlice.actions;
export default counterSlice.reducer;