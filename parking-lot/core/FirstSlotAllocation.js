const SlotAllocationStrategy = require("./SlotAllocationStrategy");
class FirstSlotAllocation extends SlotAllocationStrategy {
  parkingSlots;
  Vehicle;
  constructor(parkingSlots, Vehicle) {
    super();
    this.parkingSlots = parkingSlots;
    this.Vehicle = Vehicle;
  }

  selectSlots(slots, vehicle) {
    for (let slot of slots) {
      if (slot.canPark(vehicle)) {
        return slot;
      }
    }
    return null;
  }
}

module.exports = FirstSlotAllocation;
