import { Fragment, useState } from "react";
import type { GridConfigType } from "../../pages/SpotlightGridPage";
import "./SpotlightGrid.css";

type FocusedCellType = Set<string>
function SpotlightGrid({config}:{config: GridConfigType}) {
  const [focusedCell , setFocusedCell] = useState<FocusedCellType>(new Set([]));


  const addRowAndColumnCells = (row:number , col:number , updatedFocusedCell:FocusedCellType)=>{

    const cols = config[0]?.length ?? 0;
    for(let i = 0 ; i<cols ; i++){
      updatedFocusedCell.add(`${row}-${i}`);
    }

    for(let i = 0 ; i<config.length ; i++){
      updatedFocusedCell.add(`${i}-${col}`);
    }

  }
  const handleEnter = (row:number , col:number)=>{

  
    setFocusedCell((prev)=>{
      const updatedFocusedCell = new Set(prev);

      addRowAndColumnCells(row , col , updatedFocusedCell)
      return updatedFocusedCell;
    })
  }

  const handleLeave = ()=>{
    setFocusedCell(new Set([]));
  }
  return <div className="container"
   style={{gridTemplateColumns: `repeat(${config[0]?.length ?? 0} , 100px)`}}>
    {
      config.map((row , rowIndx)=>{
        return <Fragment key={rowIndx}>
          {row.map((_ , colIndx)=>{
            const key = `${rowIndx}-${colIndx}`
            return <div key={key} className={`cell ${focusedCell.has(key) ? "spotlight":""}`}
          
            onMouseEnter={()=>handleEnter(rowIndx , colIndx)}
            onMouseLeave={()=>handleLeave()}>
            
            </div>
          })}
        </Fragment>
      })
    }
  </div>;
}

export default SpotlightGrid;
