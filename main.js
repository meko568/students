function sort(arr){
    if(arr.length > 1){
        let left = arr.slice(0, Math.ceil(arr.length/2));
        let right = arr.slice(Math.ceil(arr.length/2),arr.length);
        return merge(sort(left),sort(right));
    }
    return arr
}
function merge(left,right){
    let result = [];
    while(left.length > 0 && right.length > 0){
        if(left[0].grade > right[0].grade){
            result.push(left.shift())
        }else{
            result.push(right.shift())
        }
    }
    while(left.length > 0){
        result.push(left.shift())
    }
    while(right.length > 0){
        result.push(right.shift())
    }
    return result
}
function show(){
    students = sort(students);
    localStorage.setItem("students",JSON.stringify(students));
    tableBody.innerHTML = "";
    first.innerHTML = "";
    second.innerHTML = "";
    third.innerHTML = "";
    if (students.length === 0) {
        first.innerHTML = `<div class="not-found">No student found</div>`;
        second.innerHTML = `<div class="not-found">No student found</div>`;
        third.innerHTML = `<div class="not-found">No student found</div>`;
        
        tableBody.innerHTML = `
            <tr>
                <td colspan="3" style="text-align: center; color: #888;">No students found</td>
            </tr>
        `;
        
        return;
    }
    if(students.length === 1){
        second.innerHTML = `<div class="not-found">No student found</div>`;
        third.innerHTML = `<div class="not-found">No student found</div>`;
    }
    if(students.length === 2){
        third.innerHTML = `<div class="not-found">No student found</div>`;
    }
    students.forEach((e,index) => {
        if(index === 0){
            let badgeIcon = document.createElement("div")
            let icon = document.createElement("i");
            icon.classList.add("fa-solid","fa-trophy");
            badgeIcon.appendChild(icon);
            let studentName = document.createElement("h3");
            studentName.innerHTML = e.name
            studentName.classList.add("student-name");
            let studentGrade = document.createElement("span");
            studentGrade.innerHTML = e.grade;
            studentName.classList.add("student-grade");
            let position = document.createElement("div");
            position.innerHTML = "1st";
            position.classList.add("position");
            first.appendChild(badgeIcon);
            first.appendChild(studentName);
            first.appendChild(studentGrade);
            first.appendChild(position);
        }else if(index === 1){
            let badgeIcon = document.createElement("div")
            let icon = document.createElement("i");
            icon.classList.add("fa-solid","fa-medal");
            badgeIcon.appendChild(icon);
            let studentName = document.createElement("h3");
            studentName.innerHTML = e.name
            studentName.classList.add("student-name");
            let studentGrade = document.createElement("span");
            studentGrade.innerHTML = e.grade;
            studentName.classList.add("student-grade");
            let position = document.createElement("div");
            position.innerHTML = "2st";
            position.classList.add("position");
            second.appendChild(badgeIcon);
            second.appendChild(studentName);
            second.appendChild(studentGrade);
            second.appendChild(position);
        }else if(index === 2){
                let badgeIcon = document.createElement("div")
            let icon = document.createElement("i");
            icon.classList.add("fa-solid","fa-award");
            badgeIcon.appendChild(icon);
            let studentName = document.createElement("h3");
            studentName.innerHTML = e.name
            studentName.classList.add("student-name");
            let studentGrade = document.createElement("span");
            studentGrade.innerHTML = e.grade;
            studentName.classList.add("student-grade");
            let position = document.createElement("div");
            position.innerHTML = "3st";
            position.classList.add("position");
            third.appendChild(badgeIcon);
            third.appendChild(studentName);
            third.appendChild(studentGrade);
            third.appendChild(position); 
        }
        let row = document.createElement("tr");

        // 1. Name cell
        let nameCell = document.createElement("td");
        nameCell.innerHTML = e.name;
        row.appendChild(nameCell);

        // 2. Grade cell
        let gradeCell = document.createElement("td");
        gradeCell.innerHTML = e.grade;
        row.appendChild(gradeCell);

        // 3. Delete button cell
        let actionCell = document.createElement("td");
        let deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = "Delete";
        deleteBtn.classList.add("delete-btn");

        // 4. Delete functionality
        deleteBtn.onclick = function() {
            // Remove the student at this specific index
            students.splice(index, 1);
            show();
        };

        actionCell.appendChild(deleteBtn);
        row.appendChild(actionCell);

        // Append the whole row to the table body
        tableBody.appendChild(row);
    });
}
let name = document.getElementById("name");
let validName = false;
let grade = document.getElementById("grade");
let validGrade = false;
let addBtn = document.getElementById("add");
let first = document.getElementById("first");
let second = document.getElementById("second");
let third = document.getElementById("third");
let tableBody = document.getElementById("table-body")
let students = []
if(localStorage.getItem("students")){
    students = JSON.parse(localStorage.getItem("students"))
}
addBtn.addEventListener("click",add);
function add(){
    if(name.value.trim() === ""){
        name.parentElement.classList.add("empty")
        validName = false;
    }else if(students.some(student => student.name.toLowerCase() === name.value.toLowerCase())){
        name.parentElement.classList.add("exsits")
        validName = false;
    }else{
        name.parentElement.classList.remove("empty");
        name.parentElement.classList.remove("empty")
        validName = true;
    }
    if(grade.value.trim() === ""){
        grade.parentElement.classList.add("empty");
        validGrade = false
    }else if(+grade.value.trim() > 100 || +grade.value.trim() < 0){
        grade.parentElement.classList.add("invalid");
        validGrade = false
    }else{
        grade.parentElement.classList.remove("empty");
        grade.parentElement.classList.remove("invalid");
        validGrade = true;
    }
    if(validGrade && validName){
        students.push({name:name.value,grade:grade.value});
        localStorage.setItem("students",JSON.stringify(students))
        show()
        name.value = "";
        grade.value = "";
    }
}
show()