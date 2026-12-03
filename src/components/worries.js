import * as React from "react"
import { motion } from "framer-motion"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCheck } from "@fortawesome/free-solid-svg-icons"
import * as style from "../styles/worries.module.scss"
import person1 from "../images/pw_1.png"
import person2 from "../images/pw_2.png"
import person3 from "../images/pw_3.png"
import person4 from "../images/pw_4.png"

const WORRIES = [
    "家を建てたけど外構はドコに頼めばいいのか分からない",
    "駐車しやすく使いやすい外構にしたい",
    "予算内で理想の外構ができるか不安",
    "外からの視線が気になる。ダサくはしたくないけど、やりすぎも避けたい",
    "家に合う落ち着いた外構にしたい",
    "子どもが免許取得し駐車スペースが足りなくなった",
    "雑草やメンテナンスの手間を減らしたい",
    "住んでから「こうしておけばよかった」と後悔したくない",
    "相談できず、いわれるがままに進んでしまった",
    "こんな小さな仕事でも対応してくれるかな",
]

const PEOPLE = [person1, person2, person3, person4]

const Worries = () => (
    <section className={style.section}>
        <div className={style.inner}>
            <h2 className={style.heading}>
                <span>CHECK LIST</span>
                こんな<em>お悩み</em>ありませんか？
            </h2>

            <div className={style.sheetWrap}>
            <div className={style.people} aria-hidden="true">
                {PEOPLE.map((src, i) => (
                    <span key={i} className={style.person}>
                        <img loading="lazy" decoding="async" src={src} alt="" />
                    </span>
                ))}
            </div>

            <ul className={style.sheet}>
                {WORRIES.map((text, i) => (
                    <li key={text} className={style.row}>
                        <span className={style.box} aria-hidden="true">
                            {/* 画面に入ったら順にチェックが付く */}
                            <motion.span
                                initial={{ scale: 0, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={{ once: true, amount: 1, margin: "0px 0px -15% 0px" }}
                                transition={{ type: "spring", stiffness: 380, damping: 18, delay: 0.15 + (i % 2) * 0.2 }}
                            >
                                <FontAwesomeIcon icon={faCheck} />
                            </motion.span>
                        </span>
                        {text}
                    </li>
                ))}
            </ul>
            </div>

            <p className={style.closing}>
                <span>ひとつでも当てはまったら</span>
                その悩み<br className={style.spOnly} />エイトカンパニーが解決します！
            </p>
        </div>
    </section>
)

export default Worries
