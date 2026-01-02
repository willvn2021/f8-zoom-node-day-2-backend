const commentModel = require("../models/comment.model");

class CommentController {
    //GET /api/comments - Lấy tất cả comments
    getAllComment(req, res) {
        const comments = commentModel.getAll();
        res.json(comments);
    }

    //GET /api/comments/:id - Lấy 1 comment theo ID
    getCommentById(req, res) {
        const id = parseInt(req.params.id);
        const comment = commentModel.getById(id);

        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        res.json(comment);
    }

    //POST /api/comments - Tạo comment mới
    createComment(req, res) {
        const { postId, content } = req.body;

        if (!postId || !content) {
            return res
                .status(400)
                .json({ message: "PostId and content are required" });
        }

        const newComment = commentModel.create({ postId, content });
        res.status(201).json(newComment);
    }

    //PUT /api/comments/:id - Cập nhật cmt
    updateComment(req, res) {
        const id = parseInt(req.params.id);
        const { content } = req.body;

        if (!content)
            return res.status(400).json({ message: "Content is required" });

        const updateComment = commentModel.update(id, { content });

        if (!updateComment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        res.json(updateComment);
    }

    //DELETE /api/comments/:id - Xóa cmt
    deleteComment(req, res) {
        const id = parseInt(req.params.id);
        const deleted = commentModel.delete(id);

        if (!deleted) {
            return res.status(404).json({ message: "Comment not found" });
        }

        res.status(204).send();
    }
}

module.exports = new CommentController();
