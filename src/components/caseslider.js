import React, { useRef, useState } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons"
import * as style from "../styles/caseslider.module.scss"

// 自動では動かさず、＜＞で1件ずつ送る。写真は切らずに全体を見せる
const CaseSlider = ({ children }) => {
    const items = React.Children.toArray(children)
    const [current, setCurrent] = useState(0)
    const move = (step) => setCurrent((current + step + items.length) % items.length)

    // スワイプ(指・マウスで横に動かす)で前後に送る。縦のスクロールは邪魔しない
    const startRef = useRef(null)
    const onPointerDown = (e) => { startRef.current = { x: e.clientX, y: e.clientY } }
    const onPointerUp = (e) => {
        const start = startRef.current
        startRef.current = null
        if (!start) return
        const dx = e.clientX - start.x
        const dy = e.clientY - start.y
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1)
    }

    return (
        <div className={style.wrap}>
            <ul className={style.list} aria-live="polite" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => { startRef.current = null }}>
                {items.map((item, index) => (
                    <li key={index} className={index === current ? style.active : undefined} aria-hidden={index !== current}>
                        {item}
                    </li>
                ))}
            </ul>
            <button type="button" className={`${style.arrow} ${style.prev}`} onClick={() => move(-1)} aria-label="前の施工事例">
                <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            <button type="button" className={`${style.arrow} ${style.next}`} onClick={() => move(1)} aria-label="次の施工事例">
                <FontAwesomeIcon icon={faChevronRight} />
            </button>
        </div>
    )
}

export default CaseSlider
