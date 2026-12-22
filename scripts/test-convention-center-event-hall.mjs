import test from "node:test";
import assert from "node:assert/strict";
import { EVENT_HALL_LAYOUTS, getEventHallSeats, getEventHallSeatView } from "../conventionCenterEventHallConfig.js";

test("concert plan has 98 uniquely identified seats inside the existing hall", () => {
  const seats = getEventHallSeats("concert");
  assert.equal(seats.length, EVENT_HALL_LAYOUTS.concert.seatCount);
  assert.equal(new Set(seats.map(seat => seat.id)).size, seats.length);
  assert.ok(seats.every(seat => Math.abs(seat.x) <= 22 && seat.z >= 91 && seat.z <= 99));
});

test("fashion plan has two clear seating banks beside the runway", () => {
  const seats = getEventHallSeats("fashion");
  assert.equal(seats.length, EVENT_HALL_LAYOUTS.fashion.seatCount);
  assert.equal(new Set(seats.map(seat => seat.id)).size, seats.length);
  assert.ok(seats.every(seat => Math.abs(seat.x) >= 6.2 && Math.abs(seat.x) <= 12.4));
  assert.ok(seats.every(seat => seat.side === "L" ? seat.yaw > 0 : seat.yaw < 0));
});

test("technology and creator summit has a stable central audience plan", () => {
  const seats = getEventHallSeats("innovation");
  assert.equal(EVENT_HALL_LAYOUTS.innovation.implemented, true);
  assert.equal(seats.length, 72);
  assert.equal(new Set(seats.map(seat => seat.id)).size, seats.length);
  assert.ok(seats.every(seat => Math.abs(seat.x) <= 9.91 && seat.z >= 90 && seat.z <= 97.5));
});

test("seat camera previews sit behind the selected seat and face the event", () => {
  const concertSeat = getEventHallSeats("concert")[0];
  const concertView = getEventHallSeatView(concertSeat, "concert");
  assert.ok(concertView.position.z < concertSeat.z);
  assert.ok(concertView.target.z > concertSeat.z);

  const innovationSeat = getEventHallSeats("innovation")[0];
  const innovationView = getEventHallSeatView(innovationSeat, "innovation");
  assert.ok(innovationView.position.z < innovationSeat.z);
  assert.equal(innovationView.target.z, 105);

  const fashionSeat = getEventHallSeats("fashion").find(seat => seat.side === "L");
  const fashionView = getEventHallSeatView(fashionSeat, "fashion");
  assert.ok(fashionView.position.x < fashionSeat.x);
  assert.equal(fashionView.target.x, 0);
});

test("unimplemented layouts are explicitly marked rather than simulated", () => {
  assert.equal(EVENT_HALL_LAYOUTS.premiere.implemented, false);
  assert.equal(EVENT_HALL_LAYOUTS.convention.implemented, false);
  assert.deepEqual(getEventHallSeats("premiere"), []);
});
