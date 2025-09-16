1. What is the difference between var, let, and const?

ans:
var: var is function scoped, allows re-declaration and re-assignment.
let: let is block scoped, allows re-assignment only.
const: const is block-scoped as well, it doesn't allow re-declaration or re-assignment. 2) What is the difference between map(), forEach(), and filter()?

ans:
map(): map iterates over the elements of an array, take a callback function which mutates the elements and finally it returns a new array with the mutated elements.

forEach(): forEach iterates over each elements of an array and executes defined logics, functions or tasks. It doesn't return anything

filter(): filter takes condition inside a callback function and filters the matching elements out of the array and returns those elements as an array.

3. What are arrow functions in ES6?

arrow function: arrow functions are a unique way to write functions in ES6, using => syntax. they don't have their own this property, they are ideal for callbacks.

4.  How does destructuring assignment work in ES6?

ans:
destructuring assignment in ES6 allows us to unpack values from array or properties from objects into custom variables using this syntax:

const [a, b, c] = [1, 2, 3]; //here a = 1, b = 2, c = 3;

or,
const {name, age} = {name: "amin", age:86} // here name = 'amin' and age = 86;

5. Explain template literals in ES6. How are they different from string concatenation?

template literals: template literals are backticks ` ` to define strings and allow to insert variable or expression with ${};

difference:

const name = 'amin';

string concatenation: "Welcome" + name

template literals: `Welcome ${name}`

template literals is cleaner and more readable
