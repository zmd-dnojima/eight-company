import React from "react"
import * as style from "../styles/sectionbubbles.module.scss"

// 文章に重ならないよう、左右の端に置くシャボン玉 [左右, 端からの位置%, 上からの位置%, 大きさpx, 秒, 開始のずれ秒]
const bubbles = [
    ["left", 3, 10, 110, 9, 0],
    ["left", 9, 26, 34, 7, 3],
    ["left", 1, 68, 64, 8, 5],
    ["left", 11, 86, 22, 6, 1],
    ["right", 5, 16, 56, 8, 2],
    ["right", 1, 46, 130, 11, 4],
    ["right", 10, 74, 30, 7, 6],
    ["right", 4, 89, 48, 9, 1],
]

const SectionBubbles = () => (
    <div className={style.bubbles} aria-hidden="true">
        {bubbles.map(([side, x, top, size, duration, delay], index) => (
            <span
                key={index}
                className={style.bubble}
                style={{
                    [side]: `${x}%`,
                    top: `${top}%`,
                    "--size": `${size}px`,
                    animationDuration: `${duration}s`,
                    animationDelay: `-${delay}s`,
                }}
            />
        ))}
    </div>
)

export default SectionBubbles
