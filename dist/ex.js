// Array
//2d arr
let arr1;
let arr2;
// obj
let obj = {
    id: 1,
    name: "abc",
};
let obj2;
// class
class Person {
    id;
    name;
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
}
let person1;
const student = {
    id: 1,
    name: "Alice"
};
// Union type
let id;
id = 1;
id = "one";
let values;
values = [1, "one"];
values = [1, 2, "three"];
const printId = (id) => {
    if (typeof id === "string") {
        console.log("id is string");
    }
    else {
        console.log("id is number");
    }
};
printId(id);
// popular use for union type
const processInput = (input) => {
    //....
};
let pageStatus;
pageStatus = "loading";
let userAge = 20;
const studentA = {
    name: "Alice",
    age: 22,
};
let statsJob;
const userC = {
    name: "Alice",
    age: 22,
};
const adminUser = {
    role: "Admin",
    canAccessSettings: true,
    username: "admin01",
    token: "abc1234",
};
// type guard
function logValue(val) {
    if (typeof val === "string") {
        console.log("chuoi: ", val.toUpperCase());
    }
    else {
        console.log("number: ", val.toFixed(2));
    }
}
//typeof chỉ hoạt động với:"string", "number", "boolean", "bigint",
//  "symbol", "undefined", "function" và "object"
// instance of in type guard
class Animal {
    speak() {
    }
}
class Dog extends Animal {
    bark() {
        console.log("bark");
    }
}
function handlePet(pet) {
    if (pet instanceof Dog) {
        pet.bark();
    }
    else {
        pet.speak();
    }
}
handlePet(new Dog());
function handlePet2(pet) {
    if ("swim" in pet) {
        pet.swim();
    }
    else {
        pet.meow();
    }
}
handlePet2({ meow: () => { } });
export {};
//# sourceMappingURL=ex.js.map