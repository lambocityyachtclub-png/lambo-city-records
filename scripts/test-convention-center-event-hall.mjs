import test from "node:test";
import assert from "node:assert/strict";
import { EVENT_HALL_LAYOUTS, getEventHallSeats, getEventHallSeatView } from "../conventionCenterEventHallConfig.js";

test("concert plan has floor seating plus two selectable elevated balcony levels", () => {
  const seats = getEventHallSeats("concert");
  assert.equal(seats.length, EVENT_HALL_LAYOUTS.concert.seatCount);
  assert.equal(seats.length, 130);
  assert.equal(new Set(seats.map(seat => seat.id)).size, seats.length);
  const floor = seats.filter(seat => seat.y === 2.42);
  const balconies = seats.filter(seat => seat.y > 2.42);
  assert.equal(floor.length, 98);
  assert.equal(balconies.length, 32);
  assert.deepEqual([...new Set(balconies.map(seat => seat.y))].sort((a, b) => a - b), [7.05, 11.05]);
  const leftGallery = balconies.filter(seat => seat.side === "left-balcony");
  assert.notEqual(leftGallery[0].x, leftGallery[3].x, "gallery seats should follow a curved bank");
  assert.ok(leftGallery.every(seat => seat.yaw > 0), "left gallery seats should face toward the stage");
  assert.ok(seats.every(seat => Math.abs(seat.x) <= 24 && seat.z >= 89 && seat.z <= 101));
  assert.ok(balconies.every(seat => seat.z <= 97), "balcony seats must remain in front of the existing upper-gallery slab");
});

test("fashion plan keeps runway-side floor seating and adds elevated side galleries", () => {
  const seats = getEventHallSeats("fashion");
  assert.equal(seats.length, EVENT_HALL_LAYOUTS.fashion.seatCount);
  assert.equal(seats.length, 102);
  assert.equal(new Set(seats.map(seat => seat.id)).size, seats.length);
  const floor = seats.filter(seat => seat.y === 2.42);
  assert.equal(floor.length, 70);
  assert.ok(floor.every(seat => Math.abs(seat.x) >= 6.2 && Math.abs(seat.x) <= 12.4));
  assert.equal(seats.filter(seat => seat.y > 2.42).length, 32);
});

test("technology and creator summit retains its floor plan and adds two balcony levels", () => {
  const seats = getEventHallSeats("innovation");
  assert.equal(EVENT_HALL_LAYOUTS.innovation.implemented, true);
  assert.equal(seats.length, 104);
  assert.equal(new Set(seats.map(seat => seat.id)).size, seats.length);
  const floor = seats.filter(seat => seat.y === 2.42);
  assert.equal(floor.length, 72);
  assert.ok(floor.every(seat => Math.abs(seat.x) <= 9.91 && seat.z >= 90 && seat.z <= 97.5));
  assert.equal(seats.filter(seat => seat.y > 2.42).length, 32);
});

test("balcony seats and their camera positions clear the existing upper-gallery slab", () => {
  // Existing concourse gallery begins at z=98; its underside is y=12.04.
  // Balcony chairs are kept fully south of that edge, and preview cameras start south of it.
  for (const mode of ["concert", "fashion", "innovation"]) {
    const balconies = getEventHallSeats(mode).filter(seat => seat.y > 2.42);
    assert.equal(balconies.length, 32);
    for (const seat of balconies) {
      assert.ok(seat.z + 0.41 < 98, mode + " balcony chair must clear existing gallery slab");
      const view = getEventHallSeatView(seat, mode);
      assert.ok(view.position.z < 98, mode + " seat camera must begin in front of existing gallery slab");
    }
  }
});

test("seat camera previews work from floor and elevated balcony positions", () => {
  const concertSeat = getEventHallSeats("concert")[0];
  const concertView = getEventHallSeatView(concertSeat, "concert");
  assert.ok(concertView.position.z < concertSeat.z);
  assert.ok(concertView.target.z > concertSeat.z);
  const upperSeat = getEventHallSeats("concert").find(seat => seat.y > 10);
  const upperView = getEventHallSeatView(upperSeat, "concert");
  assert.ok(upperView.position.y > 12);
  assert.equal(upperView.target.z, 105);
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
