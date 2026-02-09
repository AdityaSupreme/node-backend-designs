class ParkingTicket {
  ticketId;
  SlotId;
  vehicleRegNumber;
  constructor(ticketId, SlotId, vehicleRegNumber) {
    this.ticketId = ticketId;
    this.SlotId = SlotId;
    this.vehicleRegNumber = vehicleRegNumber;
  }

  getTicketId() {
    return this.ticketId;
  }

  getSlotId() {
    return this.SlotId;
  }

  getVehicleRegNumber() {
    return this.vehicleRegNumber;
  }
}
module.exports = ParkingTicket;
