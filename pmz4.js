const readline = require("readline-sync");

class Cinema {
    constructor(size) {
        this.seats = new Array(size).fill(false);
    }

    reserve(seatNumber) {
        if (seatNumber < 1 || seatNumber > this.seats.length) {
            console.log("Neplatne cislo mista!");
            return;
        }

        if (this.seats[seatNumber - 1]) {
            console.log("Misto je jiz obsazeno!");
        } else {
            this.seats[seatNumber - 1] = true;
            console.log("Rezervace uspesna.");
        }
    }

    freeSeats() {
        console.log("Volna mista:");
        this.seats.forEach((s, i) => {
            if (!s) console.log(i + 1);
        });
    }
}

const cinema = new Cinema(10);

while (true) {
    console.log("\n1 - Rezervace\n2 - Volna mista\n0 - Konec");
    const choice = readline.question("Volba: ");

    if (choice === "1") {
        const seat = Number(readline.question("Cislo mista: "));
        cinema.reserve(seat);
    } else if (choice === "2") {
        cinema.freeSeats();
    } else if (choice === "0") {
        break;
    }
}