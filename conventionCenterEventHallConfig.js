// Pure, testable seating plans for the LAMBO CITY Convention Center event hall.
// Coordinates are inside the existing Convention Center shell; no district geometry moves.
export const EVENT_HALL_LAYOUTS = Object.freeze({
  concert: Object.freeze({ id: "concert", label: "Concert", implemented: true, seatCount: 98 }),
  fashion: Object.freeze({ id: "fashion", label: "Fashion show", implemented: true, seatCount: 70 }),
  premiere: Object.freeze({ id: "premiere", label: "Premiere / awards", implemented: false }),
  convention: Object.freeze({ id: "convention", label: "Convention / expo", implemented: false })
});

const ROWS = "ABCDEFG";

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
          x: -21.45 + column * 3.3,
          y: 2.42,
          z: 91 + row * 1.25,
          yaw: 0
        });
      }
    }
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
