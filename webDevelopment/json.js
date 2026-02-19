const person = {
  name: "Mohan",
  age: 24,
};

let st = JSON.stringify(person);
('{"name":"Mohan","age":24}');
console.log(st);

let data = JSON.parse(st);
console.log(data);




//JSON: stringify, parse