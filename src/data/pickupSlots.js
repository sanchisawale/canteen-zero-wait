/**
 * Pickup slots & canteen queue metadata structured for future backend API integration.
 */
export const CANTEEN_STATUS = {
  isOpen: true,
  canteenName: 'Central Campus Canteen',
  hoursLabel: '7:30 AM – 8:30 PM',
  currentAvgWaitMinutes: 7,
  activeCounters: 4,
  ordersInQueue: 11,
}

export const PICKUP_SLOTS = [
  {
    id: 'asap',
    label: 'Express ASAP',
    window: 'Ready in ~10–12 mins',
    crowdLevel: 'Fast',
    spotsLeft: 9,
  },
  {
    id: 'slot-1215',
    label: '12:15 PM – 12:30 PM',
    window: 'Midday Break',
    crowdLevel: 'Moderate',
    spotsLeft: 6,
  },
  {
    id: 'slot-1230',
    label: '12:30 PM – 12:45 PM',
    window: 'Peak Lunch Window',
    crowdLevel: 'Busy',
    spotsLeft: 3,
  },
  {
    id: 'slot-1245',
    label: '12:45 PM – 1:00 PM',
    window: 'Late Lunch',
    crowdLevel: 'Fast',
    spotsLeft: 12,
  },
  {
    id: 'slot-1300',
    label: '1:00 PM – 1:15 PM',
    window: 'Afternoon Slot',
    crowdLevel: 'Fast',
    spotsLeft: 14,
  },
]

export const ORDER_STAGES = [
  { key: 'PLACED', label: 'Order Placed', description: 'Pre-order confirmed' },
  { key: 'PREPARING', label: 'Preparing', description: 'Kitchen is cooking fresh' },
  { key: 'READY', label: 'Ready for Pickup', description: 'Waiting at express counter' },
  { key: 'COLLECTED', label: 'Collected', description: 'Picked up by student' },
]
