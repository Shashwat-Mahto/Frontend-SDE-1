import { useState } from "react";
import Checkboxes from "../components/Checkboxes/Checkboxes";

export type CheckboxNode = {
  id: number;
  label: string;
  children?: CheckboxNode[];
};

export type SelectedNodeType = Set<number>;

export const checkboxConfig: CheckboxNode[] = [
  {
    id: 1,
    label: "Electronics",
    children: [
      {
        id: 2,
        label: "Mobiles",
        children: [
          {
            id: 3,
            label: "Apple",
            children: [
              { id: 4, label: "iPhone 15" },
              { id: 5, label: "iPhone 16" },
            ],
          },
          { id: 6, label: "Samsung" },
        ],
      },
      {
        id: 7,
        label: "Laptops",
        children: [
          { id: 8, label: "MacBook" },
          { id: 9, label: "Windows" },
        ],
      },
    ],
  },
  {
    id: 10,
    label: "Clothing",
    children: [
      {
        id: 11,
        label: "Men",
        children: [
          { id: 12, label: "Shirts" },
          { id: 13, label: "Jeans" },
        ],
      },
      { id: 14, label: "Women" },
    ],
  },
];


function CheckboxesPage() {

  const [selectedNode , setSelectedNode] = useState<SelectedNodeType>(new Set());
  const getAllDesendants = (node: CheckboxNode)=>{
    const ids = [node.id];

    node.children?.forEach((child) => ids.push(...getAllDesendants(child)))

    return ids


  }
  const handleChange = (node:CheckboxNode)=>{
    const ids = getAllDesendants(node);


    setSelectedNode((prev) => {
      const updated : SelectedNodeType = new Set(prev);


      ids.forEach((id)=> {
        const isChecked = updated.has(id);

        if(isChecked) updated.delete(id);
        else updated.add(id);
      });

      return updated;

    })
    
  }
  return (
    <div>
      {checkboxConfig.map((curr) => (
        <Checkboxes key={curr.id} node={curr} level={0} handleChange={handleChange} selectedNode={selectedNode}/>
      ))}
    </div>
  )
}

export default CheckboxesPage;
