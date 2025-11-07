var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    Person.prototype.greet = function () {
        return "Hello, my name is ".concat(this.name, " and I am ").concat(this.age, " years old");
    };
    return Person;
}());
var Car = /** @class */ (function () {
    function Car(brand, model, year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
    Car.prototype.getinfo = function () {
        return "This car is a ".concat(this.year, " ").concat(this.brand, " ").concat(this.model);
    };
    return Car;
}());
var ElectricCar = /** @class */ (function (_super) {
    __extends(ElectricCar, _super);
    function ElectricCar(brand, model, year, batteryLevel) {
        var _this = _super.call(this, brand, model, year) || this;
        _this.batteryLevel = batteryLevel;
        return _this;
    }
    return ElectricCar;
}(Car));
var person1 = new Person("Mostafa", 22);
console.log(person1.greet());
var car1 = new Car("Toyota", "Camry", 2020);
console.log(car1.getinfo());
var electricCar1 = new ElectricCar("Tesla", "Model 3", 2021, 85);
console.log(electricCar1.getinfo());
console.log("Battery level: ".concat(electricCar1.batteryLevel, "%"));
