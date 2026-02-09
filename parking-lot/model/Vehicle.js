class Vehicle {
  constructor(VehicleRegNumber, type) {
    this.VehicleRegNumber = VehicleRegNumber;
    this.type = type;
  }

  getVehicleRegNumber() {
    return this.VehicleRegNumber;
  }

  getType() {
    return this.type;
  }
}

module.exports = Vehicle;
