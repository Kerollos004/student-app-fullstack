import express from "express"
import cors from "cors"
let app = express()
app.use(
    express.json()
)
app.use(
    cors()
)


//api endpoints
let students = [
    { id: 1, name: "kero", age: 23, email: "kero@mail.com", img: "" },
    { id: 11, name: "kero melad", age: 25, email: "kero@mail.com" , img:"" }
];

app.get("/students", (req, res) => {
    try {
        res.json(students); 
    }
    catch (err) {
        console.error(err);
    }
});




app.post("/addStudent", (req, res) => {
    try {
        let id = req.body.id;
        let name = req.body.name;
        let age = req.body.age;
        let email = req.body.email;
        let img = req.body.img;
        let newStudent = { id, name, age, email, img };
        students.push(newStudent);
        res.json(newStudent);
    }
    catch (err) {
        console.error(err);
    }
});


app.listen(5500, () => {
    console.log("working on port 5500")
})