/**
 * @interface
 */
class SlotAllocationStrategy {
  /**
   * @param {Vehicle} vehicle
   * @returns {ParkingSlot|null}
   */
  selectSlots(slots, vehicle) {
    throw new Error("Method not implemented.");
  }
}

module.exports = SlotAllocationStrategy;
