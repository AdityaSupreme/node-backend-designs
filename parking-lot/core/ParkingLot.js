const RandomUUID = require("../utils/RandomUUID.js");
const ParkingTicket = require("../model/ParkingTicket.js");
class ParkingLot {
  availableSlots = [];
  strategy = null;
  occupiedSlots = new Map();
  constructor(availableSlots, strategy) {
    this.availableSlots = availableSlots;
    this.strategy = strategy;
  }

  parkVehicle(Vehicle) {
    const slot = this.strategy.selectSlots(this.availableSlots, Vehicle);
    if (slot) {
      slot.park(Vehicle);
      const ticketId = RandomUUID(); // Generate a unique ticket ID
      const ticket = new ParkingTicket(
        ticketId,
        slot.getSlotID(),
        Vehicle.getVehicleRegNumber()
      );
      this.occupiedSlots.set(ticketId, slot);
      return ticket;
    }
    throw new Error("No available slot");
  }

  unparkVehicle(ticketId) {
    const slot = this.occupiedSlots.get(ticketId);
    if (slot) {
      slot.unpark();
      this.occupiedSlots.delete(ticketId);
      return true;
    }
    return false; // Invalid ticket
  }
}

module.exports = ParkingLot;
