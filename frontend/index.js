const users = [
    {
        name: "John Doe",
        gender: "Male",
        image: "john.png"
    },
    {
        name: "Jane Smith",
        gender: "Female",
        image: "jane.png"
    }
]; 
var currentid = 0;

function toggleUser() {
    if(currentid === 0)
        currentid = 1;
    else 
        currentid = 0;

const userImage = document.getElementById("user-image");
userImage.src = users[currentid].image;

const userName = document.getElementById("user-name");
userName.innerText = users[currentid].name;

const userGender = document.getElementById("user-gender");
userGender.innerText = users[currentid].gender;
}


function randomUser()
{
    fetch("https://randomuser.me/api/")
    .then(function(res){
        return res.json();
    })
    .then(function(data){

        const userImage = document.getElementById("user-image");
        userImage.src = data.results[0].picture.medium;

        const userName = document.getElementById("user-name");
        userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;

        const userGender = document.getElementById("user-gender");
        userGender.innerHTML = data.results[0].gender;

    });
}