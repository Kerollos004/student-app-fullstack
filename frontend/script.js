
//get the variables
let id = document.getElementById("id")
let name = document.getElementById("name")
let age = document.getElementById("age")
let email = document.getElementById("email")
let img = document.getElementById("img")
let emailAlert = document.getElementById("email-alert")
let ageAlert = document.getElementById("age-alert")
let studentsDiv = document.querySelector(".students-wrapper")
let idBtn = document.getElementById("id-btn")
let addBtn = document.getElementById("add-btn")
//make student object
let students = []

//   fetching data and  mapping 
const getApiUrl = "http://localhost:5500/students"
window.addEventListener("DOMContentLoaded", async() => {
    try {
        let response = await fetch(getApiUrl)
        students = await response.json()
        displayStudents()
    }
    catch (err) {
        console.error(err)
    }
})
function displayStudents() {
    studentsDiv.innerHTML = "";
    students.forEach(student => {
        let studentArticle = document.createElement("article")
        studentArticle.classList.add("student")
    studentArticle.innerHTML = `
                <img src="${student.img || "../images/images (1).png"}" alt="img">
                <div>
                <h3>name:${student.name}</h3>
                <h3>age: ${student.age}</h3>
                <h3>email: ${student.email}</h3>
                </div>
    `
    studentsDiv.appendChild(studentArticle)
})
}


//auto id
idBtn.addEventListener("click", () => {
    let chars = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '@', '%', '*', 'a', 'b', 'c', 'u', 'z'];
    let generatedId = "";

    for (let i = 0; i < 8; i++) {
        let randomIndex = Math.floor(Math.random() * chars.length);        
        generatedId += chars[randomIndex];
    }
        if (id.value == "") {
            id.value = generatedId
        }
        else {
            generatedId = ""
        }
});
//add image
let userImg = ""
img.addEventListener("change", () => {
    let file = img.files[0];
    let reader = new FileReader();

    reader.onloadend = () => {
        userImg = reader.result; 
    };

    if (file) {
        reader.readAsDataURL(file);
    }
});

//validation
email.addEventListener("change" , validateMail)
function validateMail() {
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if ( email.value!=="" && !emailPattern.test(email.value)) {
        email.classList.add("warn");
        emailAlert.classList.add("active");
        return false; 
    } else {
        email.classList.remove("warn");
        emailAlert.classList.remove("active");
        return true;
    }
}
age.addEventListener("change" , validateAge)
function validateAge() {
    if (age.value > 25 || age.value < 0) {
        age.classList.add("warn")
        ageAlert.classList.add("active")
        return false
    }
    else {
        age.classList.remove("warn")
        ageAlert.classList.remove("active")
        return true
    }
}

//add student 
const postApiUrl = "http://localhost:5500/addStudent"
addBtn.addEventListener("click", async(e) => {
    e.preventDefault()
    
    if (name.value == "" || age.value == "" || email.value == "" ) {
        alert("please fill the inputs")
        return;
    }

    let studentData = {
        id: id.value ,
        age: age.value,
        email: email.value,
        img: userImg,
        name:name.value
    };

    try {
        let response = await fetch(postApiUrl, {
            method: 'POST', 
            headers: {
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(studentData)
        })

        let newStudent = await response.json()

        students.push(newStudent)

        displayStudents()
        clearInputs()
    }
    catch (err) {
        console.error(err)
    }
})
function clearInputs() {
    id.value = ""
    name.value = ""
    email.value = ""
    userImg = ""
    age.value=""
}