const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

//Import routes
const apiRoutes = require("./src/routes/index");

const corsOptions = {
    origin: ["http://localhost:5173", "https://willvn2021.github.io"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(express.json());

//Mount API
app.use("/api", apiRoutes);

app.get("/", (req, res) => {
    res.send("Hello  World ! Server chạy thành công");
});

app.listen(PORT, () => {
    console.log(`Server chạy trên http://localhost:${PORT}`);
});
