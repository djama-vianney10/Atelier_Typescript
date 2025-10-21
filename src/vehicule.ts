interface Vehicule {
    make: string;
    model: string;
    year: number;
    start(): void;
}

class Voiture implements Vehicule {
    make: string;
    model: string;
    year: number;

    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    start(): void {
        console.log("Moteur de la voiture démarré");
    }
}

const maVoiture = new Voiture("Toyota", "Corolla", 2020);
console.log(`Marque: ${maVoiture.make}, Modèle: ${maVoiture.model}, Année: ${maVoiture.year}`);
maVoiture.start();
