import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk to fetch posts
export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
    async (limit = 10) => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await response.json();
    return data.slice(0, limit);
  }
);

const savedPosts = JSON.parse(localStorage.getItem('posts')) || [];
const savedLimit = parseInt(localStorage.getItem('limit'), 10) || 10;



const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    items: savedPosts,
    loading: false,
    error: null,
    expandedPostId: null,
    limit: savedLimit,
  },
  reducers: {
    toggleExpand: (state, action) => {
      state.expandedPostId =
        state.expandedPostId === action.payload ? null : action.payload;
    },
    increaseLimit: (state) => {
      state.limit += 10;
      localStorage.setItem('limit', state.limit);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        localStorage.setItem('posts', JSON.stringify(state.items)); 
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { toggleExpand, increaseLimit } = postsSlice.actions;
export default postsSlice.reducer;
