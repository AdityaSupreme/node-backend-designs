const ParkingLot = require("./core/ParkingLot");
const ParkingSlot = require("./model/ParkingSlot");
const VehicleType = require("./model/VehicleType");
const Vehicle = require("./model/Vehicle");
const FirstSlotAllocation = require("./core/FirstSlotAllocation");

const slots = [
  new ParkingSlot("S1", VehicleType.CAR),
  new ParkingSlot("S2", VehicleType.BIKE),
  new ParkingSlot("S3", VehicleType.TRUCK),
];
const car = new Vehicle("KA-01-1234", VehicleType.CAR);

const strategy = new FirstSlotAllocation(slots, car);
const parkingLot = new ParkingLot(slots, strategy);

const ticket = parkingLot.parkVehicle(car);

console.log("Ticket ID:", ticket.getTicketId());

parkingLot.unparkVehicle(ticket.getTicketId());
console.log("Vehicle unparked");
