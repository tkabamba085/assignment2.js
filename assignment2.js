const adventurer = {
    name: "Robin",
    health: 10,
    inventory: ["sword", "potion", "artifact"],
    companion: {
        name: "Leo",
        type: "Cat",
        companion: {
            name: "Frank",
            type: "Flea",
            inventory: ["small hat", "sunglasses"]
        }
    },
    roll(mod = 0) {
        const result = Math.floor(Math.random() * 20) + 1 + mod;
        console.log(`${this.name} rolled a ${result}.`);
    }
};

// Loop through inventory
adventurer.inventory.forEach(item => console.log(`Robin has a ${item}`));

// Test the roll
adventurer.roll();

class Character {
    static MAX_HEALTH = 100;

    constructor(name) {
        this.name = name;
        this.health = Character.MAX_HEALTH;
        this.inventory = [];
    }

    roll(mod = 0) {
        const result = Math.floor(Math.random() * 20) + 1 + mod;
        console.log(`${this.name} rolled a ${result}.`);
        return result; // Return result for use in duels
    }
}

class Adventurer extends Character {
    static ROLES = ["Fighter", "Healer", "Wizard"];

    constructor(name, role) {
        super(name);
        // Part 4: Role Validation
        if (!Adventurer.ROLES.includes(role)) {
            throw new Error(`Invalid role: ${role}. Choose from ${Adventurer.ROLES.join(", ")}`);
        }
        this.role = role;
        this.inventory.push("bedroll", "50 gold coins");
    }

    scout() {
        console.log(`${this.name} is scouting ahead...`);
        return super.roll();
    }

    // Part 6: Developing Skills - The Duel
    duel(opponent) {
        console.log(`--- DUEL BEGUN: ${this.name} vs ${opponent.name} ---`);

        while (this.health > 50 && opponent.health > 50) {
            const myRoll = this.roll();
            const oppRoll = opponent.roll();

            if (myRoll > oppRoll) {
                opponent.health -= 1;
                console.log(`${this.name} wins the round! ${opponent.name} health: ${opponent.health}`);
            } else if (oppRoll > myRoll) {
                this.health -= 1;
                console.log(`${opponent.name} wins the round! ${this.name} health: ${this.health}`);
            } else {
                console.log("A tie! No damage dealt.");
            }
        }

        const winner = this.health > 50 ? this.name : opponent.name;
        console.log(`Winner: ${winner}!`);
    }
}

class Companion extends Character {
    constructor(name, type) {
        super(name);
        this.type = type;
    }

    cheer() {
        console.log(`${this.name} the ${this.type} cheers you on!`);
    }
}

class AdventurerFactory {
    constructor(role) {
        this.role = role;
        this.adventurers = [];
    }
    generate(name) {
        const newAdventurer = new Adventurer(name, this.role);
        this.adventurers.push(newAdventurer);
        return newAdventurer;
    }
}

const fighterFactory = new AdventurerFactory("Fighter");
const robin = fighterFactory.generate("Robin");
const lancelot = fighterFactory.generate("Lancelot");

// Initialize the party
const robinAdv = new Adventurer("Robin", "Fighter");
const leo = new Companion("Leo", "Cat");
const frank = new Companion("Frank", "Flea");

// Nesting them (Optional structure)
robinAdv.companion = leo;
leo.companion = frank;

// Create an opponent
const darkKnight = new Adventurer("Dark Knight", "Fighter");

// Start a duel
robinAdv.duel(darkKnight);


