const readline = require("readline-sync");

class Task {
    constructor(text) {
        this.text = text;
        this.done = false;
    }

    markDone() {
        this.done = true;
    }
}

const tasks = [];

while (true) {
    console.log("\n1 - Pridat ukol\n2 - Oznacit splneny\n3 - Vypsat ukoly\n0 - Konec");
    const choice = readline.question("Volba: ");

    if (choice === "1") {
        const text = readline.question("Text ukolu: ");
        tasks.push(new Task(text));
    } 
    else if (choice === "2") {
        tasks.forEach((t, i) =>
            console.log(`${i}: ${t.text} (${t.done ? "Splneno" : "Nesplneno"})`)
        );
        const index = Number(readline.question("Cislo ukolu: "));
        if (tasks[index]) tasks[index].markDone();
    } 
    else if (choice === "3") {
        tasks.forEach((t, i) =>
            console.log(`${i}: ${t.text} (${t.done ? "Splneno" : "Nesplneno"})`)
        );
    } 
    else if (choice === "0") {
        break;
    }
}