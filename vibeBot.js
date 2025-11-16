let names = prompt("Enter your name");
let age = prompt("Enter your age");
let favcolor = prompt("Enter your favourite colour");
let mood = null;

names = names ?? "Guest";
while (isNaN(age) || age <=0){
    age = prompt("Please eneter a valid age:");
}

switch (favcolor.toLowerCase()){
    case "red":
        mood = "Energetic";
        break;
         case "blue":
        mood = "Calm";
        break;
         case "green":
        mood = "Fresh";
        break;
         case "black":
        mood = "Mysterious";
        break;
        default:
            mood = "unique";
}
console.log(`Hey ${names}! You're ${age} years old and your vibe is ${mood}.`);
