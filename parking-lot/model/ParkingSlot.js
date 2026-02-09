class ParkingSlot {
  SlotID;
  SlotType;
  isOccupied;

  constructor(SlotID, SlotType) {
    this.SlotID = SlotID;
    this.SlotType = SlotType;
    this.parkedVehicle = null;
  }

  isAvailable() {
    return this.parkedVehicle === null;
  }

  canPark(Vehicle) {
    return this.isAvailable() && this.SlotType === Vehicle.type;
  }

  park(Vehicle) {
    if (this.canPark(Vehicle)) {
      this.parkedVehicle = Vehicle;
      return true;
    }
    throw new Error("Cannot park vehicle in this slot");
  }

  unpark() {
    this.parkedVehicle = null;
  }

  getSlotID() {
    return this.SlotID;
  }
}

module.exports = ParkingSlot;
