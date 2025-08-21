// Array

//2d arr
let arr1 : Array<Array<string>>;
let arr2 : string[][] 

// obj

let obj = {
    id : 1,
    name : "abc",
}

type Student = { // type Alias
    id : number,
    name : string
};
let obj2 : Student;

// class
class Person{
    id : number;
    name : string;
    constructor (id : number, name : string){
        this.id = id;
        this.name = name;
    }
}
let person1 : Person;

// interface
interface IStudent{
    id : number,
    name : string,
    per ?: Person // optional property
}

const student : IStudent = {
    id : 1,
    name : "Alice"
}
 
// Union type

let id : number | string;
id = 1;
id = "one";

let values : (string | number)[];
values = [1, "one"];
values = [1, 2, "three"];

const printId = (id : number | string) =>{
    if(typeof id === "string"){
        console.log("id is string");
    } else {
        console.log("id is number");
    }
}
printId(id);

// popular use for union type

const processInput = (input : string | number) =>{
    //....
}
type StatusLoading = "loading" | "success" | "error";
let pageStatus : StatusLoading;
pageStatus = "loading";
// pageStatus = "pending"; //error

// type alias

type age = number;
let userAge : age = 20;

type User = {
    name : string,
    age : age,
};
const studentA : User = {
    name : "Alice",
    age : 22,
};

type status = "done" | "pending";
let statsJob : status;

// intersection type

type A = {
    name : string,
}

type B = {
    age : number,
    // if name : number -> error
}

type C = A & B; // C is now {name : string, age : number}

const userC : C = {
    name : "Alice",
    age : 22,
}

interface Admin {
    role : "Admin",
    canAccessSettings : boolean;
}

interface AuthenticatedUser{
    username : string;
    token : string;
}

type AdminUser = Admin & AuthenticatedUser;

const adminUser : AdminUser = {
    role : "Admin",
    canAccessSettings: true,
    username: "admin01",
    token: "abc1234",
}

// type guard

function logValue(val : string | number){
    if(typeof val === "string"){
        console.log("chuoi: ", val.toUpperCase());
    } else{
        console.log("number: ", val.toFixed(2));
        
    }
}

//typeof chỉ hoạt động với:"string", "number", "boolean", "bigint",
//  "symbol", "undefined", "function" và "object"

// instance of in type guard

class Animal{
    speak(){
        
    }
}

class Dog extends Animal{
    bark(){
        console.log("bark");
    }
}

function handlePet(pet : Animal){
    if(pet instanceof Dog){
        pet.bark();
    }
    else{
        pet.speak();
    }
}

handlePet(new Dog());

// in
type Cat = {
    meow : ()=>void;
    
}
type Fish = {
    swim : ()=>void;
    
}

function handlePet2(pet : Cat | Fish){
    if("swim" in pet){
        pet.swim();
    }
    else{
        pet.meow();
    }
}

handlePet2({meow : () => {}});