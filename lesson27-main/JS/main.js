// // function showMessage(){
// //     alert("This message is inside the fuction");
// // }

// // showMessage();

// function sum(number1,number2){
//     return number1 + number2;
// }

// console.log(sum(7,24));


// function toCelsius(f){
//     return (5/9) * (f-32);
// }

// console.log("54 fahrenheit is equal to " + toCelsius(54));

// var result= toCelsius(54);

// console.log("54 fahrenheit is equal to " + result);

// function toSeconds(m){
//     return (m*60);
// }

// console.log("5 minutes are " + toSeconds(5) + " Seconds");

// function dsFunction(){
//     var localVAr = "Digital School";
//     alert(localVAr);
// }

// dsFunction();
// // alert(localVAr);

// var car = {
//     name:"Mercedes",
//     color:"Red",
//     year:2020,
//     km:0,
//     startEngine: function(){
//         alert("Vroooom");
//     },
//     get getKm(){
//         return this.km;
//     },
//     set setkm(kilometres){
//         this.km= kilometres;
//     }
// }

// alert(car.name);
// alert(car['color']);
// car.startEngine();

// console.log(car.getKm);

// car.setkm = 100;

// console.log(car.getKm);

var computer= new Object();

computer.name="Lenovo";
computer.CPU="Intel Core I7";
computer.RAM ="16GB";
computer.GPU ="GeForce GT730 2GB Dual Dp HP"

computer.type = function(){
    return this.name + "," + this.CPU +"," + this.RAM + "," + this.GPU ;
}

console.log(computer.type());
delete computer.GPU;
console.log(computer.type());

function Computer(name,CPU,RAM,GPU){
    this.name=name;
    this.CPU=CPU;
    this.RAM=RAM;
    this.GPU=GPU;
}

var computer1 = new Computer("Macbook","M1","16GB","Integrated");

var computer2 = new Computer("Dell","Intel","16GB","Integrated");

var computer3 = new Computer("Hp","AMD","16GB","Integrated");

console.log(computer1,computer2,computer3);




function Diff(n1,n2){
    return n1-n2;
}

console.log(Diff(27,12));


var person = {
    firstName : "Orgesa ",
    lastName : "Podrimaj",
    age : 17,

    fullName:function(){
        return this.firstName + this.lastName;
    }

}

console.log(person.fullName());

function Book(title,author,pages){
    this.title=title;
    this.author=author;
    this.pages=pages;
}


var book1 = new Book("Skenderbeu","Naim Frasheri",170);
var book2 = new Book("Kosova","Sami Frasheri",200);
var book3 = new Book("Shqiperia","Ismail Kadare",230);

function print(){
    return (book1.title + " by " + book1.author + " and has " + book1.pages + "pages");
}

console.log(print());