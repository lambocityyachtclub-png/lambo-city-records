// Pure, testable seating plans for the LAMBO CITY Convention Center event hall.
// Coordinates are inside the existing Convention Center shell; no district geometry moves.
export const EVENT_HALL_LAYOUTS = Object.freeze({
  concert: Object.freeze({ id: "concert", label: "Concert", implemented: true, seatCount: 130 }),
  fashion: Object.freeze({ id: "fashion", label: "Fashion show", implemented: true, seatCount: 102 }),
  innovation: Object.freeze({ id: "innovation", label: "Technology & creator summit", implemented: true, seatCount: 104 }),
  premiere: Object.freeze({ id: "premiere", label: "Premiere / awards", implemented: false }),
  convention: Object.freeze({ id: "convention", label: "Convention / expo", implemented: false })
});

const ROWS = "ABCDEFG";

function appendBalconySeats(seats, prefix) {
  for (let level = 0; level < 2; level += 1) {
    for (const side of [-1, 1]) {
      for (let row = 0; row < 8; row += 1) {
        // Keep every balcony seat in front of the existing upper-gallery slab (z >= 98).
        // The chair depth and camera offset also remain clear of its front edge.
        const z = 89 + row * 1.1;
        const x = side * (22.5 + 1.4 * Math.sin((row / 7) * Math.PI));
        seats.push({
          id: prefix + "-VIP-" + (level + 1) + "-" + (side < 0 ? "L" : "R") + "-" + (row + 1),
          row: "VIP-" + (level + 1),
          column: row + 1,
          side: side < 0 ? "left-balcony" : "right-balcony",
          x,
          y: level === 0 ? 7.05 : 11.05,
          z,
          yaw: Math.atan2(-x, 105 - z)
        });
      }
    }
  }
}

export function getEventHallSeats(mode) {
  const seats = [];
  if (mode === "concert") {
    for (let row = 0; row < 7; row += 1) {
      for (let column = 0; column < 14; column += 1) {
        seats.push({
          id: ROWS[row] + (column + 1),
          row: ROWS[row],
          column: column + 1,
          side: "center",
          x: -9.75 + column * 1.5,
          y: 2.42,
          z: 91 + row * 1.25,
          yaw: 0
        });
      }
    }
    appendBalconySeats(seats, "C");
    return seats;
  }

  if (mode === "fashion") {
    for (let row = 0; row < 7; row += 1) {
      for (const side of ["L", "R"]) {
        for (let column = 0; column < 5; column += 1) {
          const direction = side === "L" ? -1 : 1;
          seats.push({
            id: ROWS[row] + "-" + side + (column + 1),
            row: ROWS[row],
            column: column + 1,
            side,
            x: direction * (6.2 + column * 1.55),
            y: 2.42,
            z: 90 + row * 1.8,
            yaw: side === "L" ? Math.PI / 2 : -Math.PI / 2
          });
        }
      }
    }
    appendBalconySeats(seats, "F");
    return seats;
  }

  if (mode === "innovation") {
    for (let row = 0; row < 6; row += 1) {
      for (let column = 0; column < 12; column += 1) {
        seats.push({
          id: "I-" + ROWS[row] + (column + 1),
          row: ROWS[row],
          column: column + 1,
          side: "center",
          x: -9.9 + column * 1.8,
          y: 2.42,
          z: 90 + row * 1.5,
          yaw: 0
        });
      }
    }
    appendBalconySeats(seats, "I");
    return seats;
  }

  return seats;
}

export function getEventHallSeatView(seat, mode) {
  if (!seat || !Number.isFinite(seat.x) || !Number.isFinite(seat.z)) return null;
  const forwardX = Math.sin(seat.yaw || 0);
  const forwardZ = Math.cos(seat.yaw || 0);
  const target = mode === "fashion"
    ? { x: 0, y: 3.25, z: 96.5 }
    : mode === "innovation"
      ? { x: 0, y: 3.6, z: 105 }
      : { x: 0, y: 4.0, z: 105 };
  return {
    position: {
      x: seat.x - forwardX * 0.92,
      y: seat.y + 1.12,
      z: seat.z - forwardZ * 0.92
    },
    target
  };
}
