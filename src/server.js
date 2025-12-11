const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const mainRouter = require("./routes/main.router");

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use("/api", mainRouter);

async function bootstrap() {
    try {
        await mongoose.connect(process.env.dbUri);
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => console.log(`Server is running on http://127.0.0.1:${PORT}`));
    } catch (err) {
        console.log('Db connection error', err);
    }
}
bootstrap();