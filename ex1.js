var nom = "Mostafa";
console.log(nom);
var age = 22;
console.log(age);
var bol = true;
console.log(bol);
var tab = [1, 2, 3, 4, 5];
console.log(tab);
function Somme(a, b) {
    return a + b;
}
console.log(Somme(5, 10));
function donner(nom, age) {
    return "Hello, my name is ".concat(nom, " and I am ").concat(age, " years old");
}
console.log(donner("Mostafa", 22));
var Etudiant = /** @class */ (function () {
    function Etudiant(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    return Etudiant;
}());
var etudiant1 = new Etudiant("Mostafa", 22, "mostafa@gmail.com");
console.log(etudiant1);
var tuple = ["Mostafa", 22, true];
console.log(tuple);
var Role;
(function (Role) {
    Role[Role["Admin"] = 0] = "Admin";
    Role[Role["User"] = 1] = "User";
    Role[Role["Guest"] = 2] = "Guest";
})(Role || (Role = {}));
var role = Role.Admin;
console.log(role);
console.log(Role[role]);
