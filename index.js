const express=require("express");
const app=express();
const port=8080;
const path=require("path");
const { v4: uuidv4 } = require('uuid');
var methodOverride = require('method-override')
app.use(methodOverride('_method'))



app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.static(__dirname));

const posts = [
    { id:uuidv4(),
      username: "Tarun", 
      content: "This is my first post!" },
    { id:uuidv4(),
      username: "Raj", 
      content: "I love coding!" },
    { id:uuidv4(),
      username: "Ankit", 
      content: "I love Python!" },
    { id:uuidv4(),
      username: "Mohit", 
      content: "I love JavaScript!" },
    { id:uuidv4(),
      username: "Tarun", 
      content: "This is my first post!" },
    { id:uuidv4(),
      username: "Raj", 
      content: "I love coding!" },
    { id:uuidv4(),
      username: "Ankit", 
      content: "I love Python!" },
    { id:uuidv4(),
      username: "Mohit", 
      content: "I love JavaScript!" },
    { id:uuidv4(),
      username: "Tarun", 
      content: "This is my first post!" },
    { id:uuidv4(),
      username: "Raj", 
      content: "I love coding!" },
    { id:uuidv4(),
      username: "Ankit", 
      content: "I love Python!" },
    { id:uuidv4(),
      username: "Mohit", 
      content: "I love JavaScript!" }
    
]; 

app.get("/posts",(req,res)=>{
    res.render("index.ejs" , {posts});
});

app.get("/posts/new",(req,res)=>{
  
    res.render("new.ejs");
});

app.post("/posts",(req,res)=>{
    const {username,content}=req.body;
    const id = uuidv4();
    posts.push({id,username,content});
    res.redirect("/posts");
});
app.get("/posts/:id",(req,res)=>{
   let { id } = req.params;
   let post = posts.find((p) => id === p.id);
   if (!post) {
      return res.status(404).send('Post not found');
   }
   res.render("post.ejs", { post });
});

app.patch("/posts/:id",(req,res)=>{
    let { id } = req.params;
    let newcontent = req.body.content;
    let post = posts.find((p) => id === p.id);
    if (!post) {
        return res.status(404).send("Post not found");
    }
    post.content = newcontent;
    res.redirect("/posts");
});

app.get("/posts/:id/update",(req,res)=>{
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    if (!post) {
        return res.status(404).send("Post not found");
    }
    res.render("update.ejs", { post });
});

app.delete("/posts/:id",(req,res)=>{
    let { id } = req.params;
    let postIndex = posts.findIndex((p) => id === p.id);
    if (postIndex !== -1) {
        posts.splice(postIndex, 1);
    }
    res.redirect("/posts");
});

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
   
});
