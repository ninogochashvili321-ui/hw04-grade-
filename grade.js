// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
    grade = "C";
} else if (score >= 61) {
    grade = "D";   
} else if (score >= 51) {
    grade = "E";
} else {
    grade = "F";
}

// Check if the student passed
const result = score >= 51 ? "passed" : "not passed";

// Print a message and result
console.log("Score:", score);
console.log("Grade:", grade);
console.log("Result:", result);

// Print a message using switch
switch (grade) {
    case "A":
        console.log("Excellent work!");
        break;
        case "B":
            console.log("Very good!");
            break;
            case "C":
                console.log("Good job!");
                break;
                case "D":
                    console.log ("You can do Better!");
}