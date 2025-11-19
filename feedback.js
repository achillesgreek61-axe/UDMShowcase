function validateForm() {
let name = document.getElementById("fname").value;
let nameError = document.getElementById("nameError");
if (!/^[A-Za-z ]+$/.test(name)) {
    nameError.style.display = "block";
    return false;
} else {
    nameError.style.display = "none";
    return true;
}
}