function Person(name, age, city) {
    this.name = name;
    this.age = age;
    this.city = city;

    this.man = function () {
        console.log("Hello, my name is " + this.name);
    };
}

let person1 = new Person("Manoj", 23, "Mumbai");
let person2 = new Person("tejas", 30, "Pune");

console.log(person1);
console.log(person2);

person1.man();


