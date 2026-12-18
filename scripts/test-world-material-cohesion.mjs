import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = path => readFile(new URL("../" + path, import.meta.url), "utf8");
const [palette, dock, pier, dockPath, estates, sidewalks, marina, district, stage, architecture] = await Promise.all([
  read("dockMaterialPalette.js"),
  read("dock.js"),
  read("grandStagePier.js"),
  read("dockPath.js"),
  read("dockLuxuryOverhaul.js"),
  read("sidewalkSurface.js"),
  read("marina.js"),
  read("conferenceCenterDistrict.js"),
  read("festivalStageUpgrade.js"),
  read("festivalStageArchitecture.js")
]);

assert.match(palette, /color: 0x8b5e3c/, "Original shared cabin structural timber tone must be preserved");
assert.match(palette, /marinaDeckWood: new THREE\.MeshStandardMaterial/, "The marina must use its own bright teak material without recoloring cabins");
assert.match(palette, /marinaWoodGrainTexture = createWoodGrainTexture\("#c69a66"\)/, "The dock must use a dedicated honey-teak grain texture");
assert.match(palette, /color: 0x80502f/, "Original shared cabin walkway timber tone must be preserved");
assert.doesNotMatch(palette, /#c8102e|burgundyRunner|burgundy/i, "The dock palette must not contain the rejected red runner");
assert.match(palette, /createLimestoneTexture/, "Villa stone must have a shared procedural travertine texture");
assert.match(palette, /createWoodGrainTexture/, "Shared dock timber must have procedural grain detail");
assert.match(palette, /bumpMap: woodGrainTexture/, "Timber must carry subtle surface relief");
for (const [name, source] of [["dock", dock], ["roundabout", pier], ["HQ dock path", dockPath], ["private estate entries", estates]]) {
  assert.match(source, /dockMaterialPalette\.js/, name + " must use the shared dock material palette");
}
assert.match(dock, /DOCK_MATERIALS\.marinaDeckWood/, "Main dock walking planks must use the brighter honey-teak finish");
assert.match(dock, /DOCK_MATERIALS\.marinaPileWood/, "Dock supports must use a separate weathered teak tone");
assert.match(pier, /DOCK_MATERIALS\.plankWood/, "Roundabout walking surface must match the main dock");
assert.match(pier, /lamboCitySignatureCheckerInlay/, "The roundabout must carry the original LAMBO CITY checker signature");
assert.match(pier, /new THREE\.InstancedMesh/, "Checker inlay tiles must be instanced");
assert.match(pier, /const checkerCount = 192/, "The roundabout checker should read as a broad signature band");
assert.match(pier, /const checkerRows = 4/);
assert.match(pier, /DOCK_MATERIALS\.espressoSignature/, "The roundabout signature must use the shared neutral espresso signature finish");
assert.match(dock, /lamboCityDockCheckerInlay/, "The main timber dock must share the LAMBO CITY checker signature");
assert.match(dock, /checkerColumns = \[-5\.15, -3\.85, 3\.85, 5\.15\]/);
assert.match(dock, /new THREE\.InstancedMesh/, "Dock checker details must remain instanced");
assert.match(dock, /lamboCityDockFineBoardJoints/, "Dock must show individual plank joints");
assert.match(dock, /lamboCityDockBrassDeckFasteners/, "Dock must include brass deck fasteners");
assert.match(dock, /lamboCityDockBrassPlankStraps/, "Dock must include brass plank joinery straps");
assert.match(pier, /checkerDummy\.rotation\.set\(0, Math\.PI \/ 2 - angle, 0\)/, "Checker tiles must follow the circular pier tangent");
assert.doesNotMatch(pier, /0xa0693a/, "The previous lighter roundabout plank material must not return");
assert.match(dockPath, /DOCK_MATERIALS\.plankWood/, "HQ dock spur must share the walking-surface material");
assert.match(dockPath, /lamboCityHQPathCheckerInlay/, "Records HQ approach must carry the signature checker inlay");
assert.match(dockPath, /DOCK_MATERIALS\.espressoSignature/, "The HQ approach signature must use the shared neutral espresso signature finish");
assert.match(estates, /lamboCityEstateWalkwayCheckerInlay/, "Every private estate walkway must carry the signature checker inlay");
assert.match(estates, /lamboCityEstateWalkwayBrassEdge_/, "Every cabin approach must have matching restrained brass edge trim");
assert.match(estates, /color: 0xb78a42/, "Cabin brass trim must retain its original finish");
assert.match(estates, /theme\.name !== "GAMING ESTATE"/, "Gaming Estate must retain its quieter accent-light treatment");
assert.doesNotMatch(estates, /new THREE\.PointLight/, "Villa realism must not add dynamic point lights");
assert.match(estates, /premiumWood: DOCK_MATERIALS\.plankWood/, "Private estate/cabin entrances must share the same plank material");

assert.match(sidewalks, /InstancedMesh/, "Sidewalk pavers must be instanced for performance");
assert.match(sidewalks, /_foundation/, "Sidewalk must retain a continuous foundation");
assert.match(sidewalks, /_paverPanels/, "Sidewalk must have individually jointed paver panels");
assert.match(sidewalks, /_roadsideCurb/, "Road-facing sidewalk edges must receive curb detail");
assert.doesNotMatch(sidewalks, /new THREE\.PointLight/, "Sidewalk details must not add dynamic lights");
assert.match(marina, /width: innerSquareSide \? STREET_LEN - 24 : STREET_LEN,[\s\S]*depth: 5/);
assert.match(marina, /position: \[innerSquareSide \? 0 : STREET_X_MID, 0\.55, STREET_Z \+ side \* 6\.5\]/,
  "Only the north boardwalk sidewalk ends may be shortened at the side-street junctions");
assert.match(district, /width: ROAD\.sidewalkWidth,[\s\S]*depth: innerVerticalDepth,[\s\S]*position: \[originX - innerSidewalkOffsetX, 0\.76, innerVerticalCenterZ\]/);
assert.match(district, /width: innerNorthLength/);
assert.match(district, /innerCornerReturns = \[/);
assert.match(district, /addSidewalkCornerReturn\(root/,
  "All four inner corners must use connected curved sidewalk returns");
assert.match(district, /position: \[originX, 0\.74, originZ \+ halfRoadZ \+ 1\.5\]/,
  "Convention Center outer sidewalk location must remain unchanged");
assert.match(district, /arenaDistrictBoardwalkPromenade", \[42, 0\.14, 15\]/,
  "The Convention Center pedestrian approach must stay narrow and must not cover the boardwalk street");
assert.match(district, /arenaSideLawnWest[\s\S]*arenaSideLawnEast[\s\S]*arenaRearLawn/,
  "The arena must have landscaped side and rear lawns while keeping its entrance paved");
assert.doesNotMatch(district, /arenaBoulevardCornerCurb_/,
  "Decorative corner blocks must not protrude into the boulevard lanes");
assert.match(district, /outerWidth: 110|ROAD\.outerWidth/, "The square boulevard geometry must remain driven by the approved map");

assert.match(stage, /color: 0x3a3f46/, "Speaker cabinets must have a visible graphite finish");
assert.match(stage, /color: 0x1b1e23/, "Speaker grilles must retain dark contrast");
assert.match(architecture, /color: 0x15181d/, "Speaker drivers must remain charcoal");
assert.match(architecture, /color: 0x858b94/, "Speaker surrounds must have visible steel contrast");

assert.match((await read("water.js")), /color: 0x24758a/, "Marina water must use the clearer blue coastal palette");
console.log("LAMBO CITY visual cohesion checks passed: bright dock-specific teak, unchanged cabin finishes, clearer coastal water, detailed joinery, segmented sidewalks, and two-tone stage speakers.");
