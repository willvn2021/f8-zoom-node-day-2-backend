const postModel = require("../models/post.model");

class PostController {
    // GET /api/posts - Lấy tất cả các posts
    getAllPosts(req, res) {
        const posts = postModel.getAll();
        res.json(posts);
    }

    //GET /api/posts/:id - Lấy 1 post theo ID
    getPostById(req, res) {
        const id = parseInt(req.params.id);
        const post = postModel.getById(id);

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        res.json(post);
    }

    //POST /api/posts - Tạo post mới
    createPost(req, res) {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required",
            });
        }

        const newPost = postModel.create({ title, content });
        res.status(201).json(newPost);
    }

    //PUT /api/posts/:id - Cập nhật post
    updatePost(req, res) {
        const id = parseInt(req.params.id);
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required",
            });
        }

        const updatePost = postModel.update(id, { title, content });

        if (!updatePost) {
            return res.status(404).json({ message: "Post not found" });
        }

        res.json(updatePost);
    }

    //DELETE /api/posts/:id - Xóa post
    deletePost(req, res) {
        const id = parseInt(req.params.id);
        const deleted = postModel.delete(id);

        if (!deleted) {
            return res.status(404).json({ message: "Post not found" });
        }
        res.status(204).send();
    }
}

module.exports = new PostController();
