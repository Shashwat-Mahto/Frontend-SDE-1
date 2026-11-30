import { useEffect } from "react";
import type { ConfigType } from "../../pages/ToastPage";
import "./Toast.css"
function Toast({item , handleRemove}:{item:ConfigType , handleRemove:(id:number)=>void}){

    useEffect(()=>{
        const timer = setTimeout(()=>{
            handleRemove(item.id)
        } , 3000)

        return ()=>{
            clearTimeout(timer);
        }
    } , [])
    const Icon = item?.icon;
    return <div className="item-container"
        style={{backgroundColor: item.bgColor, border: `2px solid ${item.borderColor}`}}>
        <div className={`desc`}>
            <span style={{marginTop:"3px", color: item.iconColor}}><Icon/></span>
            <span>{item?.message}</span>
        </div>
        <div>
            <span className="cross"
            onClick={()=>handleRemove(item.id)}>x</span>
        </div>
    </div>
}

export default Toast;