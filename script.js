let Battery = function () {
    this.setEnergy = function (energy) {
        this.energy = energy;
    };
    this.getEnergy = function () {
        return this.energy;
    };
    this.decreaseEnergy = function () {
        if (this.energy > 0) {
            this.energy--;
        }
    }
};

let FlashLamp = function () {
    this.setBatery = function (batery) {
        this.batery = batery;
    };
    this.getBatteryInfo = function () {
        return this.batery.getEnergy();
    };
    this.light = function () {
        if (this.status) {
            alert("Lighting");
        }else {
            alert("Not lighting");
        }
    };
    this.return = function () {
        this.status = true;
    };
    this.turnOff = function () {
        this.status = false;
    }
}
let batery = new Battery();
batery.setEnergy(10);
let flashLamp = new FlashLamp();
flashLamp.setBatery(batery);
document.write("Battery info: " + flashLamp.getBatteryInfo() + "</br>");
flashLamp.light();
document.write("Turn on <br/>")
flashLamp.turnOn();
flashLamp.light();
document.write("Battery info: " + flashLamp.getBatteryInfo() + "</br>");
document.write("Turn off <br/>")
flashLamp.turnOff();
flashLamp.light();
