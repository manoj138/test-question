let user = {
  name: "Manoj",
  age: 25
};


localStorage.setItem("user", JSON.stringify(user));


let data = JSON.parse(localStorage.getItem("user"));

console.log(data);
