import { createSlice } from '@reduxjs/toolkit';

const snackbarSlice = createSlice({
  name: 'snackbar',
  initialState: {
    snackbar: {
      open: false,
      message: "",
      severity: "success",
      autoHideDuration: 2000,
      color: "#4caf50"
    }
  },
  reducers: {
    setSnackbar: (state, action) => {
      state.snackbar = {
        open: action.payload.open,
        message: action.payload.message,
        severity: action.payload.severity,
        autoHideDuration: action.payload.autoHideDuration,
        color: action.payload.color || "#4caf50",
      }
    },
    setLoader: (state, action) => {
      state.loader = action.payload
    }
  },
});

export const { setSnackbar } = snackbarSlice.actions;
export default snackbarSlice.reducer;