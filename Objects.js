
// 1

// const user = {
//     fullname : "abduallah",
//     age : "20",
//     email : "khan12@gmail.com",
//     hobbies : ["cricket" , "football" , "gaming"],
//     greetuser : function(){
//         console.log("hello" + this.fullname); 
//     }

// }
// console.log(user);
// console.log(user.fullname);
// user.greetuser()
// user.fullname = "imran";
// delete user.age
// user.fathername = "umar"

// 2

// const things = {

//     Book : ["bio" , "chmisrty" , "histy" , "english"],

//     Pen : "inkpen" ,

//     Pencil : "dolarpencil" ,

//     Table : "foodtable" ,

//     Chair : "wood Chair",

//     Mobilephone : "mobilephone",

//     Laptop : "lenovo" ,

//     Bag : "bag",

 
// }
// console.log(things);




const div = document.querySelector(".conectore");

// const objects = [
//     { id: 1, name: "Book", color: "Red" },
//     { id: 2, name: "Pen", color: "Blue" },
//     { id: 3, name: "Pencil", color: "Yellow" },
//     { id: 4, name: "Table", color: "Brown" },
//     { id: 5, name: "Chair", color: "Black" },
//     { id: 6, name: "Mobile", color: "White" },
//     { id: 7, name: "Laptop", color: "Silver" },
//     { id: 8, name: "Bag", color: "Green" },
//     { id: 9, name: "Bottle", color: "Pink" },
//     { id: 10, name: "Glass", color: "Transparent" },
//     { id: 11, name: "Plate", color: "White" },
//     { id: 12, name: "Spoon", color: "Silver" },
//     { id: 13, name: "Fork", color: "Silver" },
//     { id: 14, name: "Clock", color: "Black" },
//     { id: 15, name: "Watch", color: "Gold" },
//     { id: 16, name: "Fan", color: "White" },
//     { id: 17, name: "Television", color: "Black" },
//     { id: 18, name: "Door", color: "Brown" },
//     { id: 19, name: "Window", color: "Blue" },
//     { id: 20, name: "Shoes", color: "Black" },
//     { id: 21, name: "Car", color: "Red" },
//     { id: 22, name: "Bike", color: "Black" },
//     { id: 23, name: "Bus", color: "Yellow" },
//     { id: 24, name: "Train", color: "Blue" },
//     { id: 25, name: "Airplane", color: "White" },
//     { id: 26, name: "Ball", color: "Orange" },
//     { id: 27, name: "Bat", color: "Brown" },
//     { id: 28, name: "Football", color: "White" },
//     { id: 29, name: "Helmet", color: "Black" },
//     { id: 30, name: "Gloves", color: "Green" },
//     { id: 31, name: "Shirt", color: "Blue" },
//     { id: 32, name: "Pants", color: "Black" },
//     { id: 33, name: "Jacket", color: "Brown" },
//     { id: 34, name: "Cap", color: "Red" },
//     { id: 35, name: "Socks", color: "White" },
//     { id: 36, name: "Towel", color: "Pink" },
//     { id: 37, name: "Pillow", color: "White" },
//     { id: 38, name: "Blanket", color: "Blue" },
//     { id: 39, name: "Bed", color: "Brown" },
//     { id: 40, name: "Sofa", color: "Grey" },
//     { id: 41, name: "Mirror", color: "Silver" },
//     { id: 42, name: "Comb", color: "Black" },
//     { id: 43, name: "Brush", color: "Pink" },
//     { id: 44, name: "Soap", color: "Green" },
//     { id: 45, name: "Shampoo", color: "Blue" },
//     { id: 46, name: "Toothbrush", color: "White" },
//     { id: 47, name: "Toothpaste", color: "Red" },
//     { id: 48, name: "Bucket", color: "Yellow" },
//     { id: 49, name: "Mug", color: "Purple" },
//     { id: 50, name: "Kettle", color: "Silver" },
//     { id: 51, name: "Refrigerator", color: "White" },
//     { id: 52, name: "Washing Machine", color: "Grey" },
//     { id: 53, name: "Microwave", color: "Black" },
//     { id: 54, name: "Oven", color: "Silver" },
//     { id: 55, name: "Spoon", color: "Gold" },
//     { id: 56, name: "Knife", color: "Silver" },
//     { id: 57, name: "Pan", color: "Black" },
//     { id: 58, name: "Pot", color: "Red" },
//     { id: 59, name: "Frying Pan", color: "Brown" },
//     { id: 60, name: "Tray", color: "Silver" },
//     { id: 61, name: "Apple", color: "Red" },
//     { id: 62, name: "Banana", color: "Yellow" },
//     { id: 63, name: "Orange", color: "Orange" },
//     { id: 64, name: "Mango", color: "Green" },
//     { id: 65, name: "Grapes", color: "Purple" },
//     { id: 66, name: "Watermelon", color: "Green" },
//     { id: 67, name: "Strawberry", color: "Red" },
//     { id: 68, name: "Pineapple", color: "Yellow" },
//     { id: 69, name: "Cherry", color: "Red" },
//     { id: 70, name: "Peach", color: "Pink" },
//     { id: 71, name: "Carrot", color: "Orange" },
//     { id: 72, name: "Potato", color: "Brown" },
//     { id: 73, name: "Tomato", color: "Red" },
//     { id: 74, name: "Onion", color: "Purple" },
//     { id: 75, name: "Cucumber", color: "Green" },
//     { id: 76, name: "Cabbage", color: "Green" },
//     { id: 77, name: "Cauliflower", color: "White" },
//     { id: 78, name: "Chili", color: "Green" },
//     { id: 79, name: "Pumpkin", color: "Orange" },
//     { id: 80, name: "Garlic", color: "White" },
//     { id: 81, name: "Rose", color: "Red" },
//     { id: 82, name: "Sunflower", color: "Yellow" },
//     { id: 83, name: "Tulip", color: "Pink" },
//     { id: 84, name: "Lotus", color: "White" },
//     { id: 85, name: "Jasmine", color: "White" },
//     { id: 86, name: "Tree", color: "Green" },
//     { id: 87, name: "Leaf", color: "Green" },
//     { id: 88, name: "Grass", color: "Green" },
//     { id: 89, name: "Stone", color: "Grey" },
//     { id: 90, name: "Sand", color: "Brown" },
//     { id: 91, name: "Umbrella", color: "Blue" },
//     { id: 92, name: "Key", color: "Gold" },
//     { id: 93, name: "Lock", color: "Silver" },
//     { id: 94, name: "Wallet", color: "Black" },
//     { id: 95, name: "Camera", color: "Black" },
//     { id: 96, name: "Headphones", color: "White" },
//     { id: 97, name: "Speaker", color: "Black" },
//     { id: 98, name: "Charger", color: "White" },
//     { id: 99, name: "Mouse", color: "Grey" },
//     { id: 100, name: "Keyboard", color: "Black" }
//   ];
  
//   console.log(objects);

// for (let i = 0; i < objects.length; i++){
//     console.log(objects[i]);
//     div.innerHTML += `
// <ul class="child">

// <li>id : ${objects[i].id}</li>
// <li>name : ${objects[i].name} </li>
// <li>name : ${objects[i].color} </li>

// </ul>


//     `

// }



// //
// obj banana haa name,email,age,greetuser uska baad firstname and lastname baad ma add krna haa or name delete krna ha. greet user ka function jab bhi call hoo to wo return kraa hello '${name}'

const object = {
    name : "Ali",
    Age : " 21" , 
    Email : "example@gmail.com",
    greetuser : function(){
        return `hello ${this.firstname} ${this.lastname}`;
    }
}
// console.log(object)

object.firstname = "Shoaib"
object.lastname = "MuhammadShoaib"
delete object.name
console.log(object.greetuser());

    
// // 4 formfields banaingi name , email , age, city jaisa hi user submit pa click kraiga mera pass console ma aik object ajayega jiska undar values form wali hongi

const form = document.querySelector("Form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const user = {
        name: document.querySelector("name").value,
        email: document.querySelector("email").value,
        age: Number(document.querySelector("age").value),
        city: document.querySelector("city").value
    };

    console.log(user);
});