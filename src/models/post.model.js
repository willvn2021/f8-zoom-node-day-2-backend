const { loadDB, saveDB } = require("../../utils/jsonDB");

class PostModel {
    constructor() {
        this.resourceName = "posts";
    }

    //Lấy All Posts
    getAll() {
        return loadDB(this.resourceName);
    }

    //Lấy Pots theo ID
    getById(id) {
        const posts = loadDB(this.resourceName);
        return posts.find((post) => post.id === id);
    }

    //Tạo post mới
    create(postData) {
        const posts = loadDB(this.resourceName);

        //Tạo Id tự động +1
        const newId =
            posts.length > 0 ? Math.max(...posts.map((p) => p.id)) + 1 : 1;

        const newPost = {
            id: newId,
            title: postData.title,
            content: postData.content,
            createdAt: new Date().toISOString(),
        };

        posts.push(newPost);
        saveDB(this.resourceName, posts);

        return newPost;
    }

    //Cập nhật
    update(id, postData) {
        const posts = loadDB(this.resourceName);
        const index = posts.findIndex((post) => post.id === id);

        if (index === -1) {
            return null;
        }

        posts[index] = {
            ...posts[index],
            title: postData.title,
            content: postData.content,
        };

        saveDB(this.resourceName, posts);
        return posts[index];
    }

    //Xóa post
    delete(id) {
        const posts = loadDB(this.resourceName);
        const index = posts.findIndex((post) => post.id === id);

        if (index === -1) {
            return false;
        }

        posts.splice(index, 1);
        saveDB(this.resourceName, posts);

        return true;
    }
}

module.exports = new PostModel();
