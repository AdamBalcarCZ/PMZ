const readline = require("readline-sync");

class Account {
    constructor(balance) {
        this.balance = balance;
        this.history = [];
    }

    deposit(amount) {
        this.balance += amount;
        this.history.push(`Vklad: +${amount}`);
    }

    withdraw(amount) {
        if (amount > this.balance) {
            console.log("Nedostatek prostredku!");
            return;
        }
        this.balance -= amount;
        this.history.push(`Vyber: -${amount}`);
    }

    printHistory() {
        console.log("Historie transakci:");
        this.history.forEach(h => console.log(h));
    }
}

const account = new Account(Number(readline.question("Pocatecni zustatek: ")));

while (true) {
    console.log("\n1 - Vklad\n2 - Vyber\n3 - Historie\n0 - Konec");
    const choice = readline.question("Volba: ");

    if (choice === "1") {
        account.deposit(Number(readline.question("Castka: ")));
    } else if (choice === "2") {
        account.withdraw(Number(readline.question("Castka: ")));
    } else if (choice === "3") {
        account.printHistory();
    } else if (choice === "0") {
        break;
    }

    console.log("Aktualni zustatek:", account.balance);
}