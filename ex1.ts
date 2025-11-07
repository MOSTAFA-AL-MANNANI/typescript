let nom:string="Mostafa";
console.log(nom);
let age:number=22;
console.log(age);
let bol:boolean=true;
console.log(bol);
let tab:number[]=[1,2,3,4,5];
console.log(tab);

function Somme(a:number , b:number):number{
    return a+b;
}

console.log(Somme(5,10));

function donner(nom:string, age:number):string{
    return `Hello, my name is ${nom} and I am ${age} years old`
}
console.log(donner("Mostafa",22));

interface Personne{
    name:string;
    age:number;
    email:string;
}
class Etudiant implements Personne{
    constructor(public name:string, public age:number, public email:string){}
}
let etudiant1:Etudiant=new Etudiant("Mostafa",22,"mostafa@gmail.com");
console.log(etudiant1);

let tuple:[string, number, boolean]=["Mostafa",22,true];
console.log(tuple);
enum Role{
    Admin,
    User,
    Guest
}
let role:Role=Role.Admin;
console.log(role);
console.log(Role[role]);
