let userName = prompt("Enter your name");
userName = userName ?? "Guest"; //agr user name enter nh krta tu guest show hoga
console.log(userName);

let menu;
let drink;

while (!drink) {
    menu = prompt("Choose a drink: Like coffee / tea / juice / water");
    // console.log(menu.toLowerCase());
    //yaha jo console kr rhe ya nh smjh arha

    switch (menu?.toLowerCase()) { //switch code ko clean rakhta h easy to read and ek condition ko check krte h
        case "coffee":
            drink = "hot coffee";
            break;
        case "tea":
            drink = "green tea";
            break;
        case "juice":
            drink = "fresh juice";
            break;
        case "water":
            drink = "cold water";
            break;
        default:
            alert("Oops! That drink isn't on the menu. Try again!");
    }
}
console.log(`Hey! ${userName}, your ${drink} is on the way.`);



