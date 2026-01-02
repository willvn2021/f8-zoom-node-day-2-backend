const { loadDB, saveDB } = require("../../utils/jsonDB");

class CommentModel {
    constructor() {
        this.resourceName = "comments";
    }

    //Lấy All cmt
    getAll() {
        return loadDB(this.resourceName);
    }

    //Lấy cmt theo ID
    getById(id) {
        const comments = loadDB(this.resourceName);
        return comments.find((comment) => comment.id === id);
    }

    //Tạo cmt mới
    create(commentData) {
        const comments = loadDB(this.resourceName);

        //Tạo ID tự động
        const newId =
            comments.length > 0
                ? Math.max(...comments.map((c) => c.id)) + 1
                : 1;

        const newComment = {
            id: newId,
            postId: commentData.postId,
            content: commentData.content,
            createdAt: new Date().toISOString(),
        };

        comments.push(newComment);
        saveDB(this.resourceName, comments);

        return newComment;
    }

    //Update cmt
    update(id, commentData) {
        const comments = loadDB(this.resourceName);
        const index = comments.findIndex((comment) => comment.id === id);

        if (index === -1) return null;

        comments[index] = {
            ...comments[index],
            content: commentData.content,
        };

        saveDB(this.resourceName, comments);
        return comments[index];
    }

    //Xóa cmt
    delete(id) {
        const comments = loadDB(this.resourceName);
        const index = comments.findIndex((comment) => comment.id === id);

        if (index === -1) {
            return false;
        }

        comments.splice(index, 1);
        saveDB(this.resourceName, comments);

        return true;
    }
}

module.exports = new CommentModel();
