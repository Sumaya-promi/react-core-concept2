import { useState } from "react"

export default function Batsman(){
    const [runs,setRuns] = useState(0)
    const [six,setSix] = useState(0)

    const handleOne =()=>{
        const newRun=runs+1;
        setRuns(newRun);
    }
    const handleFour =()=>{
        const newRun=runs+4;
        setRuns(newRun);
    }
    const handleSix=()=>{
        const newRun = runs +6;
        const totalSix = six +1;
        setRuns(newRun);
        setSix(totalSix);
    }
    return(
        <div>
            <h3>Player : Bangla batsman</h3>
            <h2>Score : {runs} </h2>
            <h3>six : {six}</h3>
            <button onClick={handleOne}>one</button>
            <button onClick={handleFour}>four</button>
            <button onClick={handleSix}>six</button>
        </div>
    )
}