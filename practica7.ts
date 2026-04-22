abstract class Device {
    constructor(public readonly id: string) {}
    abstract onTrigger(): void;
}


class Siren extends Device {
    onTrigger() {
        console.log(`[!] ${this.id}: RUIDO FUERTE - Sirena activa.`);
    }
}

class Sprinkler extends Device {
    onTrigger() {
        console.log(`[!] ${this.id}: Flujo de agua iniciado.`);
    }
}

class EmergencyLight extends Device {
    onTrigger() {
        console.log(`[!] ${this.id}: Luces estroboscópicas encendidas.`);
    }
}


class CentralHub {
    private queue: Device[] = [];

    addDevice(unit: Device) {
        this.queue.push(unit);
        console.log(`Config: ${unit.id} en línea.`);
    }

    panicButton() {
        console.log("\n--- PROTOCOLO DE INCENDIO ACTIVADO ---");
        
        if (this.queue.length === 0) {
            console.log("Error: No hay dispositivos configurados.");
            return;
        }

        this.queue.forEach(item => item.onTrigger());
    }
}


const control = new CentralHub();

control.addDevice(new Siren("Sirena_Pasillo_A"));
control.addDevice(new Sprinkler("Aspersor_Techo_01"));
control.addDevice(new EmergencyLight("Luz_Salida_Emergencia"));

control.panicButton();