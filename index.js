"use strict";
// type Person = {
//   name: string;
//   class?: number;
// };
// interface user {
//   name: string;
//   age: number;
//   class?: number;
// }
// const person: Person = {
//   name: "aditya",
//    class: 29,
// };
// const userOne: user = {
//   name: "aditya",
//   age: 27,
// };
// enum WeatherConditions {
//     Sunny = "Sunny",
//     Winter = "Snowy",
//     Cloud = "Cloudy",
//     Summer = "Summery"
// }
// console.log(WeatherConditions.Cloud)
// function addOne(num: number = 0): number {
//   return num + 1;
// }
// const newAddOne = (num1: number, num2: number): number => {
//   return num1 + num2;
// };
// const fnadd = addOne(3);
// const fnadd1 = newAddOne(3, 2);
// console.log(person.name,person.class);
// console.log(userOne.name,userOne.class,userOne.age);
// console.log(fnadd);
// console.log(fnadd1);
///// OOPS
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
let person1 = new Person("Aditya", 24);
// console.log(person1.name);
// Generics fn
function genFnType(name, cl) {
    return [name, cl];
}
const f1 = genFnType(1020, 10);
// console.log(f1);
const f2 = genFnType("1020", "huxn");
let person2 = {
    name: "antra",
    id: 18,
    age: 32,
};
person2.age = 24;
const emp1 = {
    empId: true,
    empName: "Bakul",
    salary: 70000,
    detail(empName) {
        return `${empName} is cool bakool`;
    },
};
// console.log(emp1.detail("bakuul"))
let color; // litearal in typeScript
let myTuple = ["Bhopal no. ", 1];
// console.log(myTuple[0],myTuple[1])
// Generic fn //
function getRandomKey(obj) {
    let keys = Object.keys(obj);
    let randKey = keys[Math.floor(Math.random() * keys.length)];
    return { key: randKey, value: obj[randKey] };
}
let alpha = { a: "Apple", b: "Banana", c: "Cherry" };
let res = getRandomKey(alpha);
// console.log(res);
function filterArray(arr, condition) {
    return arr.filter((item) => condition(item));
}
const fruits = [
    { name: "apple", color: "red" },
    { name: "banana", color: "yellow" },
    { name: "cherry", color: "red" },
];
const fruitArr = filterArray(fruits, (fruit) => fruit.color === "red");
// console.log(fruitArr);
// const numArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// const numres = filterArray<number>(numArr, (num) => num % 2 === 0);
// console.log(numres);
// const aplArr = ["apple", "banana", "cherry", "pie"];
// const aplRes = filterArray<string>(aplArr, (num) => num.length < 6);
// console.log(aplRes);
// -------------------------------------------{Generic fn}----------------------------------------------
function uniqueDataTypesFn(item, defaultName) {
    return [item, defaultName];
}
const dog1 = uniqueDataTypesFn({ name: "Deepu", bread: "human" }, { name: "Adi", bread: "human" });
// console.log(dog1)
/// ----------------------------------- Nested Array Typescript logic
// type NestedNumberArray = (number | NestedNumberArray)[];
// const multiDimensionalArr : NestedNumberArray = [11, [22, 33], [44, [55, 66, [77, [88]], 99]]];
// function flatArray(arr : NestedNumberArray) : number[] {
//   // const newArr : any[] = [].concat(...arr);
//   // return newArr.some((item) => Array.isArray(item))
//   //   ? flatArray(newArr)
//   //   : newArr;
//    return arr.reduce<number[]>((acc, item) => {
//     if (Array.isArray(item)) {
//       acc.push(...flatArray(item));
//     } else {
//       acc.push(item);
//     }
//     return acc;
//   }, []);
// }
// const resArr = flatArray(multiDimensionalArr);
// console.log(resArr);
///////////-----------------Generic Class----------------
class Box {
    constructor(initialContent) {
        this.content = initialContent;
    }
    getContent() {
        return this.content;
    }
    setContent(newContent) {
        this.content = newContent;
    }
}
const stringBox = new Box("Hello, TypeScript");
const numBox = new Box(20);
// stringBox.setContent("Helo JS")
numBox.setContent(2 * 100);
function exampleFn(value) {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    }
    else {
        console.log(value.toFixed(1));
    }
}
// exampleFn("hello")
// exampleFn(22.323)
// ----------------- 2. the instanceof operator
class Dog {
    bark() {
        console.log("woff woff");
    }
}
class Cat {
    Meow() {
        console.log("Meow Meow Meow");
    }
}
function animalSound(animal) {
    if (animal instanceof Dog) {
        animal.bark();
    }
    else {
        animal.Meow();
    }
}
const myDog = new Dog();
const myCat = new Cat();
animalSound(myDog);
animalSound(myCat);
const manager = {
    name: "aditya Sen",
    managerName: "Neha Kushwaha",
    empId: '0o6',
    department: "Engineering",
    isTL_Also: true,
};
console.log(manager.managerName);
