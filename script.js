// let a=5;
// let b=2;

// console.log(a+b);
// console.log(a-b);
// console.log(a*b);
// console.log(a/b);
// console.log(a%b);

// a+=2;
// b*=2;
// console.log(a);
// console.log(b);

// let isMale = true;
// let isAdult = false;

// console.log(isMale && isAdult);
// console.log(isMale || isAdult);
// console.log(!isAdult);


let score = 71;
// if(score >= 90){
//     console.log("Grade: A");
// }
// else if(score >= 80){
//     console.log("Grade: B");
// }
// else if(score >=70){
//     console.log("Grade: C");
// }
// else if(score >=50){
//     console.log("Grade: D");
// }
// else{
//     console.log("Grade: F");
// }

// switch (true) {
//     case score >= 90:
//         console.log("Grade: A");
//         break;
//     case score >= 80:
//         console.log("Grade: B");
//         break;
//     case score >= 70:
//         console.log("Grade: C");
//         break;
//     case score >= 50:
//         console.log("Grade: D");
//         break;
//     default:
//         console.log("Grade: F");
// }

const grade = (score >= 90) ? "A" : (score >= 80) ? "B" : (score >= 70) ? "C" : (score >= 50) ? "D" : "F";
// console.log(`Grade: ${grade}`);


const students = ["John", "Jane", "Jim", "Jill", "Jack", "Jenny", "Joe", "Jessica", "Jacob", "Julia"];
// students[0] = "John Cena";
// students.push("Jack");
// students.pop();
// students.shift();
// students.unshift("Asad");
// console.log(students);

// for (let i=9; i<students.length; i++){
//     console.log(students[i]);
// }

// for (const student of students){
//     console.log(student);
// }

let i = 0;
// while (i < students.length){
//     console.log(students[i]);
//     i++;
// }

// do {
//     console.log(students[i]);
//     i++;
// }
// while (i < students.length);

// function calculateGrade(score) {
//     if (score >= 90) {
//         return "Grade: A";
//     }
//     else if (score >= 80) {
//         return "Grade: B";
//     }
//     else if (score >= 70) {
//         return "Grade: C";
//     }
//     else if (score >= 50) {
//         return "Grade: D";
//     }
//     else {
//         return "Grade: F";
//     }
// }

// const grade1 = calculateGrade(73);
// console.log(grade1);

const calculateGrade = (score) => {
    if (score >= 90) {
        return "Grade: A";
    }
    else if (score >= 80) {
        return "Grade: B";
    }
    else if (score >= 70) {
        return "Grade: C";
    }
    else if (score >= 50) {
        return "Grade: D";
    }
    else {
        return "Grade: F";
    }
}

const grade1 = calculateGrade(73);
// console.log(grade1);

const getStudentInfo = (name, score) => {
    const grade = calculateGrade(score);
    return { Name: name, Score: score, Grade: grade };
}

const studentInfo = getStudentInfo("John", 73);
const stduentinfo2 = getStudentInfo("Jane", 85);
// console.log(studentInfo);
// console.log(stduentinfo2);

const createReport = (name, score, passing = 50) => {
    const grade = calculateGrade(score);
    const status = score >= passing ? "Pass" : "Fail";
    return { Name: name, Grade: grade, Status: status };
}
// const report1 = createReport("Asad", 73);
// console.log(createReport("Asad", 73));

function makeCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    }
}

const counter = makeCounter();
// console.log(counter());
// console.log(counter());
// console.log(counter());


// function createBankAccount(initialBalance) {
//     let balance = initialBalance;
//     return {
//         Deposit: function (amount) {
//             balance += amount;
//             console.log(`$${amount} Deposited Successfully`);
//             return balance;
//         },
//         Withdraw: function (amount) {
//             if (amount > balance) {
//                 console.log("Insufficient funds");
//                 return "Insufficient funds";
//             }
//             balance -= amount;
//             console.log(`$${amount} Withdrawn Successfully`);
//             return balance;
//         },
//         getBalance: function () {
//             console.log(`Current Balance: $${balance}`);
//             return balance;
//         }
//     };
// }

// const MyAccount = createBankAccount(1000);
// console.log(`Your balance is: ${MyAccount.getBalance()}`);
// console.log(`$amountbeingdeposited Deposited Succesfully: ${MyAccount.Deposit(500)}`);
// console.log(`Your balance is: ${MyAccount.getBalance()}`);
// MyAccount.getBalance();
// MyAccount.Deposit(500);
// MyAccount.getBalance();
// MyAccount.Withdraw(200);
// MyAccount.getBalance();
// MyAccount.Withdraw(1500);
// MyAccount.getBalance();


const studentsData = [{ name: "John", score: 73 }, { name: "Jane", score: 85 }, { name: "Jim", score: 45 }, { name: "Jill", score: 92 }, { name: "Jack", score: 67 },
{ name: "Jenny", score: 88 }, { name: "Joe", score: 55 }, { name: "Jessica", score: 79 }, { name: "Jacob", score: 82 }, { name: "Julia", score: 60 }];

const nameswithGrade = studentsData.map((s) => {
    return{
        name: s.name,
        grade: calculateGrade(s.score)
    };
});
// console.log(nameswithGrade);

// const passedStudents = studentsData.filter(s => s.score >= 50);
const passedGrade = nameswithGrade.filter(s => s.grade !== "Grade: F").map(s => s.name);
// console.log(passedStudents);
// console.log(passedGrade);

const john = studentsData.find(s => s.name === "John");
// console.log(john);

const totalScore = studentsData.reduce((sum, s) => sum + s.score, 0);
console.log(totalScore / studentsData.length);