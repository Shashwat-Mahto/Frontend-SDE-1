import { useEffect, useState } from "react";
import NestedCheckboxes from "../components/NestedCheckboxes/NestedCheckboxes";

/**
 *  "cb-1" : {
 *  id:"cb-1",
 *  label: "Electronics",
 *  parentId: null,
 * }
 *
 * "cb-2" : {
 *  id:"cb-2",
 *  label: "Mobiles",
 *  parentId: "cb-1",
 * }
 *
 *  "cb-3" : {
 *  id:"cb-3",
 *  label: "Apple",
 *  parentId: cb-2,
 * }
 *
 * "cb-4" : {
 *  id:"cb-4,
 *  label: "iphone 15",
 *  parentId: "cb-3",
 * }
 *
 * "cb-5" : {
 *  id:"cb-5",
 *  label: "Iphone 16",
 *  parentId: "cb-3",
 * }
 *
 *
 */


export type CheckboxNode = {
  id: string,
  label:string,
  parentId:string | null,
  isChecked:boolean
}

export type CheckboxMap = Record<string, CheckboxNode>;
export const checkboxConfig: any = [
  {
    id: "cb-1",
    label: "Electronics",
    isChecked:false,
    children: [
      {
        id: "cb-2",
        label: "Mobiles",
        isChecked:false,
        children: [
          {
            id: "cb-3",
            label: "Apple",
            isChecked: false,
            children: [
              { id: "cb-4", label: "iPhone 15", isChecked: false },
              { id: "cb-5", label: "iPhone 16", isChecked: false },
            ],
          },
          { id: "cb-6", label: "Samsung", isChecked: false },
        ],
      },
      {
        id: "cb-7",
        label: "Laptops",
        isChecked: false,
        children: [
          { id: "cb-8", label: "MacBook", isChecked: false },
          { id: "cb-9", label: "Windows", isChecked: false },
        ],
      },
    ],
  },
  {
    id: "cb-10",
    label: "Clothing",
    isChecked: false,
    children: [
      {
        id: "cb-11",
        label: "Men",
        isChecked: false,
        children: [
          { id: "cb-12", label: "Shirts", isChecked: false },
          { id: "cb-13", label: "Jeans", isChecked: false },
        ],
      },
      { id: "cb-14", label: "Women", isChecked: false },
    ],
  },
];

function normalizeData(config:any , parentId: string | null = null , result: CheckboxMap = {}): CheckboxMap{

  return config.reduce((acc: CheckboxMap , item:any)=>{
    acc[item.id] = {
      id:item.id,
      label: item.label,
      parentId,
      isChecked: item.isChecked,
    }

    if(item.children && item.children.length > 0){
      normalizeData(item.children , item.id , acc);
    }

    return acc;
  } , result)
  
}

const data: CheckboxMap = normalizeData(checkboxConfig);
function NestedCheckboxesPage() {
  const [checkboxes, setCheckboxes] = useState<CheckboxMap>(data);
  
  return <NestedCheckboxes checkboxes={checkboxes} setCheckboxes={setCheckboxes} />;
}

export default NestedCheckboxesPage;
