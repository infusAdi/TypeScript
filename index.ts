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
  public name: string;
  public age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

let person1 = new Person("Aditya", 24);

// console.log(person1.name);

// Generics fn

function genFnType<T>(name: T, cl: T): [T, T] {
  return [name, cl];
}

const f1 = genFnType<number>(1020, 10);
// console.log(f1);
const f2 = genFnType<string>("1020", "huxn");
// console.log(f2);

interface user {
  name: string;
  id: number;
}

interface user {
  age?: number;
}

let person2: user = {
  name: "antra",
  id: 18,
  age: 32,
};
person2.age = 24;
// console.log(person2.age )

type office = {
  empId: boolean;
  empName: string;
  salary: number;
  detail: (empName: string) => string;
};

const emp1: office = {
  empId: true,
  empName: "Bakul",
  salary: 70000,
  detail(empName) {
    return `${empName} is cool bakool`;
  },
};

// console.log(emp1.detail("bakuul"))

let color: "red" | "blue" | "green"; // litearal in typeScript

let myTuple: [string, number] = ["Bhopal no. ", 1];
// console.log(myTuple[0],myTuple[1])

// Generic fn //

function getRandomKey<T>(obj: { [key: string]: T }): { key: string; value: T } {
  let keys = Object.keys(obj);
  let randKey = keys[Math.floor(Math.random() * keys.length)];
  return { key: randKey, value: obj[randKey] };
}
let alpha = { a: "Apple", b: "Banana", c: "Cherry" };
let res = getRandomKey<string>(alpha);
// console.log(res);

function filterArray<T>(arr: T[], condition: (item: T) => boolean): T[] {
  return arr.filter((item) => condition(item));
}

interface Fruit {
  name: string;
  color: string;
}

const fruits: Fruit[] = [
  { name: "apple", color: "red" },
  { name: "banana", color: "yellow" },
  { name: "cherry", color: "red" },
];

const fruitArr = filterArray<Fruit>(fruits, (fruit) => fruit.color === "red");
// console.log(fruitArr);

// const numArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// const numres = filterArray<number>(numArr, (num) => num % 2 === 0);
// console.log(numres);
// const aplArr = ["apple", "banana", "cherry", "pie"];
// const aplRes = filterArray<string>(aplArr, (num) => num.length < 6);
// console.log(aplRes);

// -------------------------------------------{Generic fn}----------------------------------------------
function uniqueDataTypesFn<T>(item: T, defaultName: T): [T, T] {
  return [item, defaultName];
}
interface dog {
  name: string;
  bread: string;
}

const dog1 = uniqueDataTypesFn<dog>(
  { name: "Deepu", bread: "human" },
  { name: "Adi", bread: "human" }
);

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

class Box<T> {
  private content: T;

  constructor(initialContent: T) {
    this.content = initialContent;
  }
  getContent(): T {
    return this.content;
  }
  setContent(newContent: T): void {
    this.content = newContent;
  }
}
const stringBox = new Box<string>("Hello, TypeScript");
const numBox = new Box<number>(20);
// stringBox.setContent("Helo JS")
numBox.setContent(2 * 100);
// console.log(stringBox.getContent());
// console.log(numBox.getContent());

/////// type narrowing /////////////////

// 1. Type guards
// 2. the instanceof operator
// 3. intersection types

// 1. Type guards
type myType = string | number;

function exampleFn(value: myType): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(value.toFixed(1));
  }
}
// exampleFn("hello")
// exampleFn(22.323)

// ----------------- 2. the instanceof operator

class Dog {
  bark(): void {
    console.log("woff woff");
  }
}
class Cat {
  Meow(): void {
    console.log("Meow Meow Meow");
  }
}

function animalSound(animal: Dog | Cat): void {
  if (animal instanceof Dog) {
    animal.bark();
  } else {
    animal.Meow();
  }
}
const myDog = new Dog();
const myCat = new Cat();
animalSound(myDog);
animalSound(myCat);

// ----------------------- 3. intersection types
// it means using two types together using "&" operator
type Employee = {
  name: string;
  empId: number | string;
};
type Manager = {
  managerName: string;
  department: string;
  isTL_Also: boolean;
};

type managerWithEmployee = Manager & Employee;

const manager: managerWithEmployee = {
  name: "aditya Sen",
  managerName: "Neha Kushwaha",
  empId: '0o6',
  department: "Engineering",
  isTL_Also: true,
};
console.log(manager.managerName)
