import type React from "react";
import type { CheckboxMap } from "../../pages/NestedCheckboxesPage";

const Checkboxes = ({
  parentId,
  checkboxes,
  handleChange,
}: {
  parentId: string;
  checkboxes: CheckboxMap;
  handleChange:(id:string)=>void;
}) => {
  const childItems = Object.keys(checkboxes).filter(
    (id) => checkboxes[id].parentId === parentId,
  );
  return (
    <div>
      <input
        type="checkbox"
        id={parentId}
        checked={checkboxes[parentId].isChecked}
        onChange={()=>handleChange(parentId)}
      />
      <label htmlFor={parentId}>{checkboxes[parentId].label}</label>

      {childItems.map((childId) => (
        <div
          style={{
            marginLeft: "20px",
          }}
          key={childId}
        >
          <Checkboxes parentId={childId} checkboxes={checkboxes} handleChange={handleChange} />
        </div>
      ))}
    </div>
  );
};
function NestedCheckboxes({ checkboxes , setCheckboxes }: { checkboxes: CheckboxMap , setCheckboxes: React.Dispatch<React.SetStateAction<CheckboxMap>> }) {
 
  const parentCheckboxes = Object.keys(checkboxes).filter(
    (checkboxId) => checkboxes[checkboxId].parentId === null,
  );
  console.log("parentCheckboxes", parentCheckboxes);

  

  const propogateDown = (id:string , value:boolean , next:CheckboxMap)=>{


    const descendants = Object.keys(checkboxes).filter(checkboxId => next[checkboxId].parentId === id);
    
    descendants.forEach((childId)=>{
      next[childId] = {...next[childId] , isChecked:value};
      propogateDown(childId , value , next);
    })
    

  }

  const propogateUp = (id:string , next:CheckboxMap)=>{
    let parentId = next[id].parentId;

    while(parentId!==null){
      const siblings = Object.keys(next).filter(checkboxId => next[checkboxId].parentId === parentId)

      const allSiblingsChecked = siblings.every((sib) => next[sib].isChecked);

      next[parentId] = {...next[parentId] , isChecked:allSiblingsChecked};
      parentId = next[parentId].parentId;
    }
  }

  const handleChange = (id:string)=>{
    console.log("id" , id);
    setCheckboxes((prev) => {
      const next = {...prev};
      const value = !next[id].isChecked;

      next[id] = {...next[id] , isChecked:value};

      propogateDown(id , value , next);
      propogateUp(id , next);


      return next;
    })
    
  }
  return (
    <div>
      {parentCheckboxes.map((checkboxId) => (
        <Checkboxes
          key={checkboxId}
          parentId={checkboxId}
          checkboxes={checkboxes}
          handleChange={handleChange}
        />
      ))}
    </div>
  );
}

export default NestedCheckboxes;
