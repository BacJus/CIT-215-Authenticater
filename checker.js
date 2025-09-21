function checkLogin(){
    let userID = prompt("Enter username: ");
    let password = prompt("enter password: ");

    checkCredentials(userID, password);
}

function checkCredentials(userID, password){
    if (userID == "admin" && password == "secret"){
        console.log("Welcome admin!");
        document.querySelector('#output').textContent = "Welcome admin!";
    } else {
        console.log("BAD LOGIN CREDENTIALS");
        document.querySelector('#output').textContent = "BAD LOGIN CREDENTIALS";
    }
}