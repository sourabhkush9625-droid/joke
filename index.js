import express from "express";
import axios from "axios";



const app = express();
const port = 3000;

app.use(express.static("public"))
app.set("view engine", "ejs");



app.get("/", async (req,res) => {
    try{
        const response = await axios.get("https://official-joke-api.appspot.com/jokes/random");
        res.render("index.ejs",{
            setup: response.data.setup,
            punchline:response.data.punchline
        })
    }catch (error){
        console.log(error.response.data);
        res.status(500);
    }
})

app.listen(port, () => {
    console.log(`server is running on port: ${port}`)
});