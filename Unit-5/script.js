// Read the student details from student.json and show them on the page
fetch("student.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (student) {
        document.getElementById("name").textContent = student.name;
        document.getElementById("roll").textContent = student.rollNumber;
        document.getElementById("aboutText").textContent = student.about;
        document.getElementById("email").textContent = student.email;

        showList("educationList", student.education);
        showList("skillList", student.skills);
    })
    .catch(function () {
        // If the file cannot be read, the details written in HTML stay on the page
        console.log("Could not load student.json");
    });

// Makes list items from an array
function showList(id, items) {
    var list = document.getElementById(id);
    list.innerHTML = "";

    for (var i = 0; i < items.length; i++) {
        var li = document.createElement("li");
        li.textContent = items[i];
        list.appendChild(li);
    }
}
