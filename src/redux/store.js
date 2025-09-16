import { configureStore } from '@reduxjs/toolkit';
import postsReducer from './features/postsSlice';
import authReducer from './features/authSlice';
import usersReducer from './features/userSlice';
const store = configureStore({
  reducer: {
    posts: postsReducer,
    auth: authReducer,
    users: usersReducer,
  },
});

export default store;
