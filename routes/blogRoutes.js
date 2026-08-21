const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blogController');

// ALL BLOGS
router.get('/blogs', blogController.blog_index);

// CREATE BLOG (must come before /blogs/:id)
router.get('/blogs/create', blogController.blog_create_get);

// SAVE BLOG
router.post('/blogs', blogController.blog_create_post);

// BLOG DETAILS
router.get('/blogs/:id', blogController.blog_details);

// DELETE BLOG
router.delete('/blogs/:id', blogController.blog_delete);

module.exports = router;


