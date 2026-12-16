import React, { useState } from "react"
import * as style from "../styles/beforeafter.module.scss"

// 左がBEFORE、右がAFTER。つまみを左右に動かして見比べる
const BeforeAfter = ({ before, after, alt }) => {
    const [pos, setPos] = useState(50)

    return (
        <div className={style.wrap} style={{ "--pos": `${pos}%` }}>
            <img className={style.img} src={after} alt={`${alt}(洗浄後)`} width="1440" height="900" />
            <img className={`${style.img} ${style.before}`} src={before} alt={`${alt}(洗浄前)`} width="1440" height="900" />
            <span className={`${style.label} ${style.labelBefore}`}>BEFORE</span>
            <span className={`${style.label} ${style.labelAfter}`}>AFTER</span>
            <input
                className={style.range}
                type="range"
                min="0"
                max="100"
                value={pos}
                onChange={(e) => setPos(Number(e.target.value))}
                aria-label="洗浄前と洗浄後の表示を切り替える"
            />
            <span className={style.line} aria-hidden="true">
                <span className={style.knob}>↔</span>
            </span>
        </div>
    )
}

export default BeforeAfter
