import express from "express";
import axios from "axios";
const app = express();
const PORT = 3000;

app.set("view engine", "ejs");

app.get('/', async (req, res) => {
    try {
        const apiResponse = await axios.get("https://api.oceandrivers.com:443/v1.0/getAemetStation/aeropuertopalma/lastdata/");
        console.log("API Response Data:", apiResponse.data);
        res.render("index", { temperature: apiResponse.data.TEMPERATURE });
    } catch (error) {
        console.error("Error: ", error.message);
        res.status(500).json({ error: "Internal server error" });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})