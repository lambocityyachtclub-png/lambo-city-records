// collision.js
// LAMBO CITY — Player Collision System
//
// Phase 1:
// - World collision preserved.
// - Records HQ uses architectural floor boundaries.
// - Floor 1 entrance remains open.
// - Elevator opening remains open.
// - Upper HQ floors are enclosed.
// - Floor 1 merch counter receives collision.
// - Rooftop perimeter receives collision.
// - Simple AABB collision.
// - X/Z movement collision.
// - Y-level filtering for HQ floors.
// - Designed for iPad/mobile performance.
//
// IMPORTANT:
// - Do NOT recreate visual geometry here.
// - This file handles player movement collision only.
// - Decorative objects should not receive collision unless
//   they materially block player movement.


const colliders = [];

// ============================================================
// WATERFRONT WALKABLE-SURFACE BOUNDARIES
// ============================================================
//
// Keep pedestrians on the existing connected surfaces:
// - Circular stage pier (center 0,-74; radius 44)
// - Central dock (x +/- 7; z -41 to 35)
// - Timber HQ approach spur (x 5.25 to 20.1; z 13.75)
// - HQ elevator threshold
// - The two existing shore/land plates
//
// This is movement-only collision. It does not add or move geometry.
// A small inset keeps the full character radius on the walking surface.
function isOutsideSafeWaterfrontSurface(x, z, radius) {
  const onLeftShore =
    x - radius >= -65 &&
    x + radius <= -21 &&
    z - radius >= 10 &&
    z + radius <= 45;

  const onRightShore =
    x - radius >= 21 &&
    x + radius <= 65 &&
    z - radius >= 10 &&
    z + radius <= 45;

  const onCircularPier =
    Math.hypot(x, z + 74) + radius <= 43.1;

  const onMainDock =
    Math.abs(x) + radius <= 6.2 &&
    z - radius >= -41 &&
    z + radius <= 35;

  // Connect the existing central dock to the existing boardwalk.
  // This is collision-only: no world geometry or layout is changed.
  const onDockBoardwalkConnector =
    Math.abs(x) + radius <= 6.2 &&
    z - radius >= 32.5 &&
    z + radius <= 42.5;

  const onHQDockSpur =
    x - radius >= 4.65 &&
    x + radius <= 20.7 &&
    Math.abs(z - 13.75) + radius <= 1.2;

  const atHQElevatorThreshold =
    x - radius >= 19.5 &&
    x + radius <= 25.3 &&
    Math.abs(z - 14.15) + radius <= 1.35;

  const onStreetWalkway =
    x - radius >= -45 &&
    x + radius <= 45 &&
    z - radius >= 37 &&
    z + radius <= 55;

  // The five existing waterfront estate approaches are physical timber
  // walkways built by dockLuxuryOverhaul.js. Their centers are aligned to
  // the five estate fronts; each walkway runs from the central dock toward
  // the east side of its building. Keep the player capsule on that visible
  // surface and allow entry into the existing estate footprint.
  const ESTATE_Z_CENTERS = [-50, -35, -20, -5, 10];
  const onEstateApproach = ESTATE_Z_CENTERS.some(centerZ =>
    x - radius >= -12.0 &&
    x + radius <= -5.0 &&
    z - radius >= centerZ - 1.0 &&
    z + radius <= centerZ + 1.0
  );

  // Existing estate shells occupy roughly 9 x 7 world units at x=-16.
  // This walkable allowance makes the side doorway/room reachable without
  // opening the surrounding water or changing any estate positions.
  const insideCreatorStudioInterior =
    x - radius >= -20.0 &&
    x + radius <= -11.2 &&
    z - radius >= -23.0 &&
    z + radius <= -17.0;

  const onConnectedSurface =
    onLeftShore ||
    onRightShore ||
    onCircularPier ||
    onMainDock ||
    onDockBoardwalkConnector ||
    onHQDockSpur ||
    atHQElevatorThreshold ||
    onStreetWalkway ||
    onEstateApproach ||
    insideCreatorStudioInterior;

  // Only enforce this boundary in the existing stage/marina zone.
  const withinWaterfrontZone =
    x >= -46 &&
    x <= 46 &&
    z >= -120 &&
    z <= 47;

  return withinWaterfrontZone && !onConnectedSurface;
}


// ============================================================
// RECORDS HQ FLOOR RANGES
// ============================================================

const HQ_FLOOR_RANGES = {

  floor1: {
    minY: 0.0,
    maxY: 8.0
  },

  floor2: {
    minY: 8.0,
    maxY: 16.2
  },

  floor3: {
    minY: 16.2,
    maxY: 23.8
  },

  rooftop: {
    minY: 23.8,
    maxY: 1000
  }

};


// ============================================================
// HQ ARCHITECTURAL CONSTANTS
// ============================================================
//
// Records HQ center:
//
// X = 28
// Z = 22
//
// Approximate architectural footprint:
//
// X = 19 → 37
// Z = 15 → 29
//
// Front / boardwalk side:
//
// Z ≈ 28.75
//
// Rear / Jumbotron / elevator side:
//
// Z ≈ 15.25
//
// Elevator opening:
//
// X ≈ 21.65 → 31.00 architectural opening
//
// Actual elevator:
//
// X ≈ 23
// Z ≈ 14.15
//
// Floor 1 front entrance:
//
// X ≈ 23 → 33
//
// Floor 2 / Floor 3 / Rooftop:
//
// Front entrance is CLOSED.
// ============================================================


const HQ = {

  left: 19.25,
  right: 36.75,

  frontZ: 28.75,
  backZ: 15.25,

  frontCenterX: 28,

  elevatorX: 23,
  elevatorZ: 14.15,

  rooftopLeft: 19.0,
  rooftopRight: 37.0,

  rooftopFrontZ: 29.15,
  rooftopBackZ: 14.65

};


// ============================================================
// GET HQ LEVEL
// ============================================================

function getHQLevel(y = 1.3) {

  if (
    y <
    HQ_FLOOR_RANGES.floor2.minY
  ) {

    return "floor1";

  }


  if (
    y <
    HQ_FLOOR_RANGES.floor3.minY
  ) {

    return "floor2";

  }


  if (
    y <
    HQ_FLOOR_RANGES.rooftop.minY
  ) {

    return "floor3";

  }


  return "rooftop";

}


// ============================================================
// COLLISION SYSTEM
// ============================================================

export default {

  init() {

    // ========================================================
    // GRAND STAGE
    // ========================================================

    this.registerBox(
      "stagePlatform",
      {
        x: 0,
        z: -74,
        width: 44,
        depth: 18
      }
    );


    this.registerBox(
      "stageBackstage",
      {
        x: 0,
        z: -88,
        width: 50,
        depth: 10
      }
    );


    this.registerBox(
      "stageBackWall",
      {
        x: 0,
        z: -83.5,
        width: 44,
        depth: 1.2
      }
    );

    // ========================================================
    // GRAND STAGE AUDIENCE-ZONE PHYSICAL BARRIERS
    // ========================================================
    // Match the visible modular barricades in festivalAudienceZone.js.
    // Keep the center openings clear so players can enter the audience
    // zone and continue along the existing central dock/security route.
    // These are low, walk-blocking barriers, not a new area boundary.

    [
      { name: "grandStageAudienceFrontBarrierLeft", x: -14.1, z: -57.4, width: 14.2, depth: 0.24 },
      { name: "grandStageAudienceFrontBarrierRight", x: 14.1, z: -57.4, width: 14.2, depth: 0.24 },
      { name: "grandStageAudienceRearBarrierLeft", x: -14.1, z: -45.4, width: 14.2, depth: 0.24 },
      { name: "grandStageAudienceRearBarrierRight", x: 14.1, z: -45.4, width: 14.2, depth: 0.24 },
      { name: "grandStageAudienceSideBarrierLeft", x: -21.0, z: -52.3, width: 0.24, depth: 7.2 },
      { name: "grandStageAudienceSideBarrierRight", x: 21.0, z: -52.3, width: 0.24, depth: 7.2 },
      { name: "grandStageSecurityGateFrontLeft", x: -7.15, z: -57.4, width: 0.24, depth: 0.24 },
      { name: "grandStageSecurityGateFrontRight", x: 7.15, z: -57.4, width: 0.24, depth: 0.24 },
      { name: "grandStageSecurityGateRearLeft", x: -7.15, z: -45.4, width: 0.24, depth: 0.24 },
      { name: "grandStageSecurityGateRearRight", x: 7.15, z: -45.4, width: 0.24, depth: 0.24 }
    ].forEach(barrier => {
      this.registerBox(barrier.name, {
        x: barrier.x,
        z: barrier.z,
        width: barrier.width,
        depth: barrier.depth,
        minY: 0,
        maxY: 2.4,
        level: "grand-stage-audience"
      });
    });


    // ========================================================
    // RECORDS HQ
    // ========================================================
    //
    // The HQ uses architectural wall collision.
    //
    // Floor 1:
    // - Front entrance OPEN
    // - Elevator opening OPEN
    //
    // Floor 2:
    // - Front entrance CLOSED
    // - Elevator opening OPEN
    //
    // Floor 3:
    // - Front entrance CLOSED
    // - Elevator opening OPEN
    //
    // Rooftop:
    // - Elevator access OPEN
    // - Perimeter railing CLOSED
    // ========================================================


    // ========================================================
    // LEFT EXTERIOR WALL
    // ========================================================

    this.registerBox(
      "recordsHQLeftWall",
      {
        x: HQ.left,
        z: 22,
        width: 0.5,
        depth: 14,

        minY:
          HQ_FLOOR_RANGES.floor1.minY,

        maxY:
          HQ_FLOOR_RANGES.rooftop.maxY,

        level: "hq"
      }
    );


    // ========================================================
    // RIGHT EXTERIOR WALL
    // ========================================================

    this.registerBox(
      "recordsHQRightWall",
      {
        x: HQ.right,
        z: 22,
        width: 0.5,
        depth: 14,

        minY:
          HQ_FLOOR_RANGES.floor1.minY,

        maxY:
          HQ_FLOOR_RANGES.rooftop.maxY,

        level: "hq"
      }
    );


    // ========================================================
    // BACK WALL — LEFT OF ELEVATOR
    // ========================================================

    this.registerBox(
      "recordsHQBackWallLeft",
      {
        x: 20.05,
        z: HQ.backZ,
        width: 1.6,
        depth: 0.5,

        minY:
          HQ_FLOOR_RANGES.floor1.minY,

        maxY:
          HQ_FLOOR_RANGES.rooftop.maxY,

        level: "hq"
      }
    );


    // ========================================================
    // BACK WALL — RIGHT OF ELEVATOR
    // ========================================================

    this.registerBox(
      "recordsHQBackWallRight",
      {
        x: 31.0,
        z: HQ.backZ,
        width: 12.0,
        depth: 0.5,

        minY:
          HQ_FLOOR_RANGES.floor1.minY,

        maxY:
          HQ_FLOOR_RANGES.rooftop.maxY,

        level: "hq"
      }
    );


    // ========================================================
    // EXTERIOR ELEVATOR CABIN BOUNDARIES
    // ========================================================
    // The west wall is split to preserve the dock-facing doorway.
    // The north side remains open to the HQ through its rear portal.
    // These shaft-side boundaries stop the character walking through
    // the glass cabin walls while keeping both entrances unobstructed.
    const elevatorMinY = 0;
    const elevatorMaxY = 27.6;

    [
      // West / dock-facing wall segments.
      { x: 20.10, z: 11.80, width: 0.12, depth: 0.40 },
      { x: 20.10, z: 16.50, width: 0.12, depth: 0.40 },
      // East / patio-facing wall segments leave a matching wider doorway.
      { x: 25.90, z: 12.05, width: 0.12, depth: 0.40 },
      { x: 25.90, z: 16.25, width: 0.12, depth: 0.40 },
      { x: 23.0, z: 11.85, width: 5.80, depth: 0.12 }
    ].forEach((wall, index) => {
      this.registerBox(
        "recordsHQElevatorCabinWall_" + index,
        {
          ...wall,
          minY: elevatorMinY,
          maxY: elevatorMaxY,
          level: "elevator"
        }
      );
    });

    // Interior cabin glass returns: block side-wall walk-through while
    // preserving the wide dock, HQ and patio passenger openings.
    [
      { x: 20.42, z: 12.35, width: 0.08, depth: 0.38 },
      { x: 20.42, z: 15.95, width: 0.08, depth: 0.38 },
      { x: 25.58, z: 12.35, width: 0.08, depth: 0.38 },
      { x: 25.58, z: 15.95, width: 0.08, depth: 0.38 },
      { x: 20.69, z: 16.11, width: 0.58, depth: 0.08 },
      { x: 25.31, z: 16.11, width: 0.58, depth: 0.08 },
      { x: 23.0, z: 12.19, width: 5.20, depth: 0.08 }
    ].forEach((wall, index) => {
      this.registerBox(
        "recordsHQElevatorInteriorGlass_" + index,
        {
          ...wall,
          minY: elevatorMinY,
          maxY: elevatorMaxY,
          level: "elevator"
        }
      );
    });


    // ========================================================
    // ELEVATOR OPENING
    // ========================================================
    //
    // INTENTIONALLY EMPTY.
    //
    // The elevator is on the rear / Jumbotron side of HQ.
    //
    // HERO must be able to move:
    //
    // elevator
    //    ↓
    // elevator landing
    //    ↓
    // HQ interior
    //
    // No collider is placed across this opening.
    // ========================================================


    // ========================================================
    // FRONT FACADE — LEFT OF FLOOR 1 ENTRANCE
    // ========================================================

    this.registerBox(
      "recordsHQFrontLeft",
      {
        x: 21,
        z: HQ.frontZ,
        width: 4,
        depth: 0.5,

        minY:
          HQ_FLOOR_RANGES.floor1.minY,

        maxY:
          HQ_FLOOR_RANGES.rooftop.maxY,

        level: "hq"
      }
    );


    // ========================================================
    // FRONT FACADE — RIGHT OF FLOOR 1 ENTRANCE
    // ========================================================

    this.registerBox(
      "recordsHQFrontRight",
      {
        x: 35,
        z: HQ.frontZ,
        width: 4,
        depth: 0.5,

        minY:
          HQ_FLOOR_RANGES.floor1.minY,

        maxY:
          HQ_FLOOR_RANGES.rooftop.maxY,

        level: "hq"
      }
    );


    // ========================================================
    // UPPER FLOOR FRONT WALL
    // ========================================================
    //
    // Floor 1 has the public entrance.
    //
    // Floors 2 and 3 do NOT have an open doorway to the
    // boardwalk.
    //
    // This collider closes the central opening beginning
    // above Floor 1.
    //
    // Rooftop has its own perimeter collision below.
    // ========================================================

    this.registerBox(
      "recordsHQUpperFrontWall",
      {
        x: 28,
        z: HQ.frontZ,
        width: 10,
        depth: 0.5,

        minY:
          HQ_FLOOR_RANGES.floor2.minY,

        maxY:
          HQ_FLOOR_RANGES.floor3.maxY,

        level: "upper-hq"
      }
    );


    // ========================================================
    // FLOOR 2 — PRIMARY PRODUCER DESK
    // ========================================================
    //
    // The desk is a solid physical obstacle, not decorative
    // walk-through geometry. Coordinates match the visible desk
    // in recordsHQFloor2Studio.js (HQ origin 28,22).
    //
    this.registerBox(
      "recordsHQFloor2ProducerDesk",
      {
        x: 29.1,
        z: 18.3,
        width: 5.35,
        depth: 1.55,
        minY: HQ_FLOOR_RANGES.floor2.minY,
        maxY: HQ_FLOOR_RANGES.floor2.maxY,
        level: "floor2"
      }
    );

    // ========================================================
    // DOCK-TO-ELEVATOR PATH — LOW BOLLARD COLLISION
    // ========================================================
    // The marble surface remains fully walkable. These compact
    // colliders only prevent the player from passing through the
    // decorative brass posts along the pathway edges.
    [
      [9.0, 11.8], [9.0, 16.5],
      [12.0, 11.8], [12.0, 16.5],
      [15.0, 11.8], [15.0, 16.5],
      [18.0, 11.8], [18.0, 16.5]
    ].forEach(([x, z], index) => {
      this.registerBox(
        "lamboCityDockPathBollard_" + index,
        {
          x,
          z,
          width: 0.42,
          depth: 0.42,
          minY: HQ_FLOOR_RANGES.floor1.minY,
          maxY: HQ_FLOOR_RANGES.floor1.maxY,
          level: "floor1"
        }
      );
    });


    // ========================================================
    // FLOOR 1 — MERCH COUNTER
    // ========================================================
    //
    // Small physical counter projecting into the room.
    //
    // World position:
    //
    // X ≈ 35.93
    // Z ≈ 25.25
    // ========================================================

    this.registerBox(
      "recordsHQFloor1MerchCounter",
      {
        x: 35.93,
        z: 25.25,
        width: 0.95,
        depth: 2.05,

        minY:
          HQ_FLOOR_RANGES.floor1.minY,

        maxY:
          HQ_FLOOR_RANGES.floor1.maxY,

        level: "floor1"
      }
    );


    // ========================================================
    // ROOFTOP PERIMETER
    // ========================================================
    //
    // The rooftop is a real destination.
    //
    // HERO should NOT be able to simply walk off the roof.
    //
    // The existing rooftop glass/gold railing is visual.
    // These colliders give that railing physical behavior.
    //
    // Elevator access remains open on the rear side.
    // ========================================================


    // --------------------------------------------------------
    // ROOFTOP LEFT RAILING
    // --------------------------------------------------------

    this.registerBox(
      "recordsHQRooftopLeftRail",
      {
        x: HQ.rooftopLeft,
        z: 22,
        width: 0.5,
        depth: 14.5,

        minY:
          HQ_FLOOR_RANGES.rooftop.minY,

        maxY:
          HQ_FLOOR_RANGES.rooftop.maxY,

        level: "rooftop"
      }
    );


    // --------------------------------------------------------
    // ROOFTOP RIGHT RAILING
    // --------------------------------------------------------

    this.registerBox(
      "recordsHQRooftopRightRail",
      {
        x: HQ.rooftopRight,
        z: 22,
        width: 0.5,
        depth: 14.5,

        minY:
          HQ_FLOOR_RANGES.rooftop.minY,

        maxY:
          HQ_FLOOR_RANGES.rooftop.maxY,

        level: "rooftop"
      }
    );


    // --------------------------------------------------------
    // ROOFTOP FRONT RAILING — LEFT SECTION
    // --------------------------------------------------------
    //
    // Leave the center area available for the elevator-side
    // circulation and rooftop access flow.
    // --------------------------------------------------------

    this.registerBox(
      "recordsHQRooftopFrontRailLeft",
      {
        x: 21.25,
        z: HQ.rooftopFrontZ,
        width: 4.5,
        depth: 0.5,

        minY:
          HQ_FLOOR_RANGES.rooftop.minY,

        maxY:
          HQ_FLOOR_RANGES.rooftop.maxY,

        level: "rooftop"
      }
    );


    // --------------------------------------------------------
    // ROOFTOP FRONT RAILING — RIGHT SECTION
    // --------------------------------------------------------

    this.registerBox(
      "recordsHQRooftopFrontRailRight",
      {
        x: 34.75,
        z: HQ.rooftopFrontZ,
        width: 4.5,
        depth: 0.5,

        minY:
          HQ_FLOOR_RANGES.rooftop.minY,

        maxY:
          HQ_FLOOR_RANGES.rooftop.maxY,

        level: "rooftop"
      }
    );


    // --------------------------------------------------------
    // ROOFTOP REAR RAILING — LEFT OF ELEVATOR ACCESS
    // --------------------------------------------------------
    //
    // Elevator is around X 23.
    //
    // Keep the elevator access area open.
    // --------------------------------------------------------

    this.registerBox(
      "recordsHQRooftopRearRailLeft",
      {
        x: 20.25,
        z: HQ.rooftopBackZ,
        width: 2.0,
        depth: 0.5,

        minY:
          HQ_FLOOR_RANGES.rooftop.minY,

        maxY:
          HQ_FLOOR_RANGES.rooftop.maxY,

        level: "rooftop"
      }
    );


    // --------------------------------------------------------
    // ROOFTOP REAR RAILING — RIGHT OF ELEVATOR ACCESS
    // --------------------------------------------------------

    this.registerBox(
      "recordsHQRooftopRearRailRight",
      {
        x: 30.5,
        z: HQ.rooftopBackZ,
        width: 12.5,
        depth: 0.5,

        minY:
          HQ_FLOOR_RANGES.rooftop.minY,

        maxY:
          HQ_FLOOR_RANGES.rooftop.maxY,

        level: "rooftop"
      }
    );


    // ========================================================
    // STORES
    // ========================================================

    [-20, -32, -44].forEach(
      x => {

        this.registerBox(
          `store_${x}`,
          {
            x,
            z: 31,
            width: 10,
            depth: 12
          }
        );

      }
    );


    // ========================================================
    // WATERFRONT ESTATES
    // ========================================================

    [-50, -35, -5].forEach(
      z => {
        this.registerBox(`estate_${z}`, {
          x: -16,
          z,
          width: 9,
          depth: 7
        });
      }
    );

    // Music Estate is the Preview candidate for the public Creator Studio.
    // Its existing east-side timber walkway reaches a real 2.2-unit doorway.
    // Register only the architectural wall segments so the character can
    // enter through that opening while remaining inside the cabin.
    this.registerBox("creatorStudioWestWall", {
      x: -20.25, z: -20, width: 0.5, depth: 7,
      minY: 0, maxY: 4.5, level: "creator-studio"
    });
    this.registerBox("creatorStudioNorthWall", {
      x: -16, z: -23.25, width: 9, depth: 0.5,
      minY: 0, maxY: 4.5, level: "creator-studio"
    });
    this.registerBox("creatorStudioSouthWall", {
      x: -16, z: -16.75, width: 9, depth: 0.5,
      minY: 0, maxY: 4.5, level: "creator-studio"
    });
    this.registerBox("creatorStudioEastWallFront", {
      x: -11.75, z: -22.3, width: 0.5, depth: 2.4,
      minY: 0, maxY: 4.5, level: "creator-studio"
    });
    this.registerBox("creatorStudioEastWallRear", {
      x: -11.75, z: -17.7, width: 0.5, depth: 2.4,
      minY: 0, maxY: 4.5, level: "creator-studio"
    });


    // ========================================================
    // FRONT WATERFRONT GLASS
    // ========================================================

    this.registerBox(
      "waterfrontGlassFrontLeft",
      {
        x: -43,
        z: 10,
        width: 44,
        depth: 1.4
      }
    );


    this.registerBox(
      "waterfrontGlassFrontRight",
      {
        x: 43,
        z: 10,
        width: 44,
        depth: 1.4
      }
    );


    // ========================================================
    // LEFT OUTER WATER EDGE
    // ========================================================

    this.registerBox(
      "waterfrontGlassWestSide",
      {
        x: -65,
        z: 27.5,
        width: 2.4,
        depth: 35.8
      }
    );


    // ========================================================
    // RIGHT OUTER WATER EDGE
    // ========================================================

    this.registerBox(
      "waterfrontGlassEastSide",
      {
        x: 65,
        z: 27.5,
        width: 2.4,
        depth: 35.8
      }
    );


    // ========================================================
    // RIGHT WATERFRONT CORNER
    // ========================================================

    this.registerBox(
      "waterfrontGlassRightCorner",
      {
        x: 64.5,
        z: 10.2,
        width: 2.8,
        depth: 1.8
      }
    );


    // ========================================================
    // LEFT WATERFRONT CORNER
    // ========================================================

    this.registerBox(
      "waterfrontGlassLeftCorner",
      {
        x: -64.5,
        z: 10.2,
        width: 2.8,
        depth: 1.8
      }
    );

  },


  // ==========================================================
  // COLLISION REGISTRATION
  // ==========================================================

  registerBox(
    name,
    {
      x,
      z,
      width,
      depth,
      halfWidth,
      halfDepth,
      minY = -Infinity,
      maxY = Infinity,
      level = null
    }
  ) {

    colliders.push({

      name,

      x,
      z,

      halfWidth:
        halfWidth ??
        width / 2,

      halfDepth:
        halfDepth ??
        depth / 2,

      minY,
      maxY,

      level

    });

  },


  // ==========================================================
  // UNREGISTER
  // ==========================================================

  unregister(name) {

    const index =
      colliders.findIndex(
        collider =>
          collider.name === name
      );

    if (
      index !== -1
    ) {

      colliders.splice(
        index,
        1
      );

    }

  },


  // ==========================================================
  // HQ LEVEL
  // ==========================================================

  getHQLevel(y = 1.3) {

    return getHQLevel(y);

  },


  // ==========================================================
  // GRAND STAGE / PIER
  // ==========================================================

  isOutsidePier(
    x,
    z,
    radius = 0.6
  ) {

    return false;

  },


  // ==========================================================
  // PLAYER COLLISION
  // ==========================================================

  isBlocked(
    x,
    z,
    radius = 0.6,
    y = 1.3
  ) {

    // Prevent the player from stepping off the roundabout, central dock,
    // or HQ dock spur into open water.
    if (isOutsideSafeWaterfrontSurface(x, z, radius)) {
      return true;
    }

    return colliders.some(
      collider => {

        // ----------------------------------------------------
        // VERTICAL FILTER
        // ----------------------------------------------------

        if (
          y <
          collider.minY ||

          y >
          collider.maxY
        ) {

          return false;

        }


        // ----------------------------------------------------
        // AABB + PLAYER RADIUS
        // ----------------------------------------------------

        return (

          x + radius >
          collider.x -
          collider.halfWidth &&

          x - radius <
          collider.x +
          collider.halfWidth &&

          z + radius >
          collider.z -
          collider.halfDepth &&

          z - radius <
          collider.z +
          collider.halfDepth

        );

      }
    );

  },


  // ==========================================================
  // DEBUG
  // ==========================================================

  getColliderCount() {

    return colliders.length;

  },


  // ==========================================================
  // UPDATE
  // ==========================================================

  update() {}

};
