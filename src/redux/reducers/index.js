import { combineReducers } from '@reduxjs/toolkit'; 
import authReducers from './authReducers';
import snackbarReducers from './snackbarReducers';

const rootReducer = combineReducers({
  auth: authReducers,
  snackbar: snackbarReducers,
})

export default rootReducer;