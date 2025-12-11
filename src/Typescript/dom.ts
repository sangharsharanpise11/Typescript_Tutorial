// Dom Handling : use ! or ? and use typecasting with HTMLAnchorElement

var headingEl = document.querySelector('h1')!;
var anchorEl = document.querySelector('a')!;
var anchorElClass = document.querySelector('.anchorStyle') ! as HTMLAnchorElement;
var headingElClass = document.querySelector('.headingStyle')! as HTMLHeadingElement;

// console.log(headingEl.classList);
// console.log(anchorEl.href);
// console.log(anchorElClass.href);
// console.log(headingElClass.classList);

const anchor = document.querySelector('a') as HTMLAnchorElement;
console.log(anchor.href); // Works!

// what is typecasting ?
// Typecasting in TypeScript is the process of manually telling the compiler the specific type of a value when TypeScript isn’t able to infer it correctly.