const exerciseForm = document.getElementById("exercise-form");
const usersul = document.getElementById("usersul")

exerciseForm.addEventListener("submit", () => {
    const userId = document.getElementById("uid").value;
    exerciseForm.action = `/tracker/api/users/${userId}/exercises`;

    exerciseForm.submit();
});

const moreUsefull = (user) => {
    let eachUser = document.createElement("li")
    let ptag = document.createElement("p")
    eachUser.append(ptag)
    ptag.innerText = user.username
    let btn = document.createElement("button")
    btn.innerText = "copy user id to clipboard"
    btn.addEventListener("click", () => {
        navigator.clipboard.writeText(user._id)
    })
    ptag.append(btn)
    let anchor = document.createElement("a")
    anchor.innerText = "GO TO LOGS"
    anchor.setAttribute("href", `/tracker/api/users/${user._id}/logs`)
    ptag.append(anchor)
    return eachUser
}

let showUsers = (data) => {
    data.forEach(user => usersul.append(moreUsefull(user)))
}

axios
    .get("http://127.0.0.1:8000/tracker/api/users/all")
    .then(res => showUsers(res.data))