import React, { useEffect, useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Collapse, Box, CircularProgress, TextField, Button
} from '@mui/material';
import Alert from '@mui/material/Alert';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts, toggleExpand, increaseLimit } from '../redux/features/postsSlice';
function Posts() {
  const dispatch = useDispatch();
  const { items, loading, error, expandedPostId, limit } = useSelector((state) => state.posts);

  const [searchTerm, setSearchTerm] = useState('');

useEffect(() => {
  dispatch(fetchPosts(limit));
}, [dispatch, limit]);


  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  // filter posts by title OR id
  const filteredPosts = items.filter((post) => {
    const lowerSearch = searchTerm.toLowerCase();
    return (
      post.title.toLowerCase().includes(lowerSearch) ||
      post.id.toString().includes(lowerSearch) 
    );
  });

  return (
    <div>
      {/* 🔎 Search input */}
      <TextField
        label="Search ..."
        variant="outlined"
        fullWidth
        margin="normal"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell>ID</TableCell>
              <TableCell>Title</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredPosts.map((post) => (
              <React.Fragment key={post.id}>
                <TableRow
                  hover
                  onClick={() => dispatch(toggleExpand(post.id))}
                  style={{ cursor: 'pointer' }}
                >
                  <TableCell>{post.id}</TableCell>
                  <TableCell>{post.title}</TableCell>
                  <TableCell>
                    {expandedPostId === post.id ? '▲ Hide' : '▼ View'}
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={3}>
                    <Collapse in={expandedPostId === post.id} timeout="auto" unmountOnExit>
                      <Box margin={2}>
                        <h4>Details</h4>
                        <p>{post.body}</p>
                      </Box>
                    </Collapse>
                  </TableCell>
                </TableRow>
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Load More button */}
  <Box textAlign="center" mt={4} mb={4}>
  <Button
    variant="contained"
    color="primary"
    size="large"
    onClick={() => dispatch(increaseLimit())}
    sx={{
      px: 4,
      py: 1.5,
      borderRadius: "30px",
      fontWeight: "bold",
      textTransform: "none",
      "&:hover": {
        backgroundColor: "#1565c0",
      },
    }}
  >
    Load More
  </Button>
</Box>

    </div>
  );
}

export default Posts;
