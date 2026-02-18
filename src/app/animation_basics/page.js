"use client"

import SquareAnimation from "@/components/SquareAnimation";
import TestAnimation from "../../components/SquareAnimation2.jsx";
import Windmill from "../../components/Windmill.jsx";
export default function AnmationPage(){
    return(
        <div>
            <p>sq. aniamtion basic </p>
            <SquareAnimation/>
            
            <p>windmill animation</p>
            <TestAnimation/>

            <p>Wind mill animation</p>
            <Windmill/>
        </div>
    )
}