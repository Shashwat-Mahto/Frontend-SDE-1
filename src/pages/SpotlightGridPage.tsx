import SpotlightGrid from "../components/SpotlightGrid/SpotlightGrid";

const ROWS:number = 4; const COLS:number = 3;

export type GridConfigType = number[][];

function SpotlightGridPage() {

  const CONFIG: GridConfigType =Array.from({length:ROWS} , ()=>Array(COLS).fill(0));
  return <SpotlightGrid config={CONFIG}  />;
}

export default SpotlightGridPage;
