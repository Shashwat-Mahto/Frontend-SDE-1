import { Fragment, useState } from "react";
import "./ToggleCell.css";
type GridType = string[][]

const dx = [-1 , 1 , 0 , 0];
const dy = [0 , 0 , 1, -1];


function ToggleCell({rows , cols}:{rows:number , cols:number}) {
  const config = Array.from({length:rows} , ()=>Array(cols).fill('white'));
  const [grid, setGrid] = useState<GridType>(config);
  
const isPossible = (row:number , col:number , grid:GridType ):boolean=>{
  if(row<0 || row>=grid.length || col<0 || col>=grid[0].length) return false;
  return true;
}
const toggleNeighbours = (row:number , col:number  , newGrid:GridType):GridType=>{

  // 0,1 -> bluue 
  // 1, 1 -> blue
  newGrid[row][col] = 'blue'

  for(let i = 0 ; i<4 ; i++){
    const nr = dx[i] + row;
    const nc = dy[i] + col;

    if(!isPossible(nr , nc , newGrid)) continue;

    newGrid[nr][nc] = newGrid[nr][nc] === 'white' ? "blue" : "white"
  }

  return newGrid;
}
  const handleClick = (row:number , col:number)=>{

    setGrid((prev) => {
      const newGrid = prev.map((r) => [...r]);

      toggleNeighbours(row , col , newGrid)

      return newGrid;
    })
  }

  return <div className="container"
  style={{
    gridTemplateColumns:`repeat(${grid[0].length} , 100px)`
  }}>
    {
      grid.map((row , rowIndx)=>{
        return <Fragment key={rowIndx}>
          {
            row.map((cellColor , colIndx)=>{
              return <div className="cell"
              style={{
                backgroundColor:`${cellColor}`
              }}
              onClick={()=>handleClick(rowIndx , colIndx)}>

              </div>
            })
          }
        </Fragment>
      })
    }
  </div>;
}

export default ToggleCell;
