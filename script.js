 
let yourScore = Number(prompt("Enter Your Score"));
if (yourScore >= 40) {
    if (yourScore >= 95 && yourScore <= 100) {
        console.log("Grade : A+");
    } else if (yourScore >= 80 && yourScore < 95) {
        console.log("Grade : A");
    } else if (yourScore >= 70 && yourScore < 80) {
        console.log("Grade: B")
    } else if (yourScore >= 60 && yourScore < 70) {
        console.log("Grade : C")
    } else if (yourScore >= 50 && yourScore < 60) {
        console.log("Grade : D")
    } else {
        console.log("Grade: E")
    }
}
else {
    console.log("Fail")
}