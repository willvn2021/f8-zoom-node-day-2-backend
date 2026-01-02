const fs = require("fs");
const path = require("path");

//Đọc data từ JSON
function loadDB(resourceName) {
    //Tạo đường dẫn
    const dbPatch = path.join(__dirname, "..", "db", `${resourceName}.json`);
    try {
        if (!fs.existsSync(dbPatch)) {
            //Không tồn tại thì tạo
            const dbDir = path.join(__dirname, "..", "db");
            if (!fs.existsSync(dbDir)) {
                fs.mkdirSync(dbDir, { recursive: true });
            }

            fs.writeFileSync(dbPatch, "[]", "utf8");
            return [];
        }

        //Đọc & parse JSON
        const data = fs.readFileSync(dbPatch, "utf8");
        return JSON.parse(data);
    } catch (error) {
        console.log(`Lỗi tải DB ${resourceName}:`, error.message);
        return [];
    }
}

//Ghi data vào JSON
function saveDB(resourceName, data) {
    try {
        const dbDir = path.join(__dirname, "..", "db");

        //Tạo thư mục db nếu chưa có
        if (!fs.existsSync(dbDir)) {
            fs.mkdirSync(dbDir, { recursive: true });
        }

        const dbPatch = path.join(dbDir, `${resourceName}.json`);
        fs.writeFileSync(dbPatch, JSON.stringify(data, null, 2), "utf8");

        return true;
    } catch (error) {
        console.error(`Lỗi lưu DB ${resourceName}:`, error.message);
        return false;
    }
}

module.exports = {
    loadDB,
    saveDB,
};
