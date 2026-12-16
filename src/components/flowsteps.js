import React, { useState } from "react"
import * as style from "../styles/flowsteps.module.scss"

// PCは左にステップ、押すと右側に詳細。スマホはQ&Aと同じ開閉式
const FlowSteps = ({ steps }) => {
    const [open, setOpen] = useState(0) // 最初はSTEP 1を開いておく

    return (
        <div className={`${style.wrap} ${open === null ? "" : style.opened}`}>
            {steps.map((item, index) => {
                const isOpen = open === index
                return (
                    <React.Fragment key={item.step}>
                        <button
                            type="button"
                            id={`flow-button-${index}`}
                            className={style.button}
                            style={{ "--row": index + 1 }}
                            aria-expanded={isOpen}
                            aria-controls={`flow-panel-${index}`}
                            onClick={() => setOpen(isOpen ? null : index)}
                        >
                            <img className={style.icon} src={item.icon} alt="" />
                            <span className={style.heading}>
                                <span className={style.num}>{item.step}</span>
                                <span className={style.title}>{item.title}</span>
                            </span>
                            <span className={style.mark} aria-hidden="true" />
                        </button>
                        <div
                            id={`flow-panel-${index}`}
                            className={style.panel}
                            role="region"
                            aria-labelledby={`flow-button-${index}`}
                            hidden={!isOpen}
                        >
                            {item.image ? (
                                <img className={`${style.photo} ${item.contain ? style.contain : ""}`} loading="lazy" decoding="async" src={item.image} alt={item.imageAlt} />
                            ) : (
                                <div className={style.dummy}>画像(アタリ)</div>
                            )}
                            <p>{item.desc}</p>
                        </div>
                    </React.Fragment>
                )
            })}
        </div>
    )
}

export default FlowSteps
