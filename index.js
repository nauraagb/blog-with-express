import express from "express";
import bodyParser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;
let blog = [];

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("index.ejs");
});

app.post("/addBlog", (req, res) => {
    res.render("addBlog.ejs");
});

app.post("/create", (req, res) => {
    const {title, content} = req.body;
    blog.push({title, content});
    res.redirect("/");
});

app.post("/showBlog", (req, res) => {
    const {title, content} = req.body;
    blog.push({title, content});
    res.render("showBlog.ejs", {
        blog: blog,
        title: title,
        content: content,
    });
    console.log(blog);
})

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});