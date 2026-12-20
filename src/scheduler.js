'use strict';

function bookAppointment(state, booking) {
  if (!state || typeof state !== 'object') {
    return { ok: false, state, error: 'Invalid state' };
  }
  if (!booking || typeof booking !== 'object') {
    return { ok: false, state, error: 'Invalid booking' };
  }

  const requiredFields = ['id', 'patient', 'doctorId', 'roomId', 'date', 'slot'];
  for (const field of requiredFields) {
    if (booking[field] === undefined || booking[field] === null || booking[field] === '') {
      return { ok: false, state, error: `Missing required field: ${field}` };
    }
  }

  const doctors = Array.isArray(state.doctors) ? state.doctors : [];
  const rooms = Array.isArray(state.rooms) ? state.rooms : [];
  const bookings = Array.isArray(state.bookings) ? state.bookings : [];

  if (!doctors.some((doctor) => doctor.id === booking.doctorId)) {
    return { ok: false, state, error: 'Invalid doctor' };
  }

  const room = rooms.find((item) => item.id === booking.roomId);
  if (!room) {
    return { ok: false, state, error: 'Invalid room' };
  }

  if (
    typeof booking.date !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(booking.date) ||
    (state.today && booking.date < state.today)
  ) {
    return { ok: false, state, error: 'Invalid date' };
  }

  if (
    bookings.some(
      (item) =>
        item.id === booking.id ||
        (item.doctorId === booking.doctorId &&
          item.date === booking.date &&
          item.slot === booking.slot)
    )
  ) {
    return {
      ok: false,
      state,
      error: bookings.some((item) => item.id === booking.id)
        ? 'Duplicate booking id'
        : 'Doctor is already booked for this date and slot',
    };
  }

  const roomBookings = bookings.filter(
    (item) =>
      item.roomId === booking.roomId &&
      item.date === booking.date &&
      item.slot === booking.slot
  );

  if (roomBookings.length >= room.capacity) {
    return { ok: false, state, error: 'Room capacity exceeded' };
  }

  return {
    ok: true,
    state: { ...state, bookings: [...bookings, { ...booking }] },
    error: null,
  };
}

function cancelAppointment(state, id) {
  if (!state || typeof state !== 'object') {
    return { ok: false, state, error: 'Invalid state' };
  }
  if (id === undefined || id === null || id === '') {
    return { ok: false, state, error: 'Missing booking id' };
  }

  const bookings = Array.isArray(state.bookings) ? state.bookings : [];
  if (!bookings.some((booking) => booking.id === id)) {
    return { ok: false, state, error: 'Booking not found' };
  }

  return {
    ok: true,
    state: { ...state, bookings: bookings.filter((booking) => booking.id !== id) },
    error: null,
  };
}

const MedSlot = { bookAppointment, cancelAppointment };

if (typeof module !== 'undefined' && module.exports) {
  module.exports = MedSlot;
}
if (typeof window !== 'undefined') {
  window.MedSlot = MedSlot;
}
