import type { CheckboxNode, SelectedNodeType } from "../../pages/CheckboxesPage";

function Checkboxes({ node , level ,handleChange , selectedNode }: { node: CheckboxNode , level:number , handleChange:(node:CheckboxNode)=>void , selectedNode: SelectedNodeType }) {
  return (
    <>
      <div style={{paddingLeft: `${level*20}px `}}>
        <input type="checkbox" 
        checked={selectedNode.has(node.id)}
         onChange={()=>handleChange(node)}/>
        <span>{node.label}</span>
      </div>

      {node?.children && node.children.map((item) => <Checkboxes key={item.id} node={item} level={level+1} handleChange={handleChange} selectedNode={selectedNode}/>)}
    </>
  );
}

export default Checkboxes;
