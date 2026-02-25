import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import employeeRoutes from "./routes/employeeRoutes.js";
import { initializeDB } from "./Database/db.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/employees", employeeRoutes);

app.get("/", (req, res) => res.send("Employee API running"));

initializeDB().then(() => {
    app.listen(process.env.PORT || 5008, () => {
        console.log(`Server running on port ${process.env.PORT || 5008}`);
    });
});