const readline = require("readline-sync");

class Student {
    constructor(name, grades) {
        this.name = name;
        this.grades = grades;
    }

    getAverage() {
        const sum = this.grades.reduce((a, b) => a + b, 0);
        return sum / this.grades.length;
    }

    hasPassed() {
        return this.getAverage() <= 4;
    }
}

const students = [];

function addStudent() {
    const name = readline.question("Zadej jmeno studenta: ");
    const grades = [];

    for (let i = 1; i <= 3; i++) {
        grades.push(Number(readline.question(`Zadej znamku ${i}: `)));
    }

    students.push(new Student(name, grades));
}

function printStudents() {
    students
        .sort((a, b) => a.getAverage() - b.getAverage())
        .forEach(s => {
            console.log(`${s.name} | Prumer: ${s.getAverage().toFixed(2)} | ${s.hasPassed() ? "Prospel" : "Neprospel"}`);
        });
}

addStudent();
addStudent();
printStudents();