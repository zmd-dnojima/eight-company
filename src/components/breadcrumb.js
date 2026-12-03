import * as React from "react"
import { Link } from "gatsby"
import * as style from "../styles/breadcrumb.module.scss"

// ヒーロー画像のすぐ下に置くと、次のセクションの上に背景なしで重なる
// items: トップより下の階層 [{ label, to }]。最後が現在のページ
// light: 濃い背景に重ねるときは白文字にする
const Breadcrumb = ({ items, light = false }) => (
    <nav className={light ? `${style.breadcrumb} ${style.light}` : style.breadcrumb} aria-label="パンくずリスト">
        <ol>
            <li><Link to="/">トップ</Link></li>
            {items.map(({ label, to }) => (
                <li key={label}>
                    <span aria-hidden="true">＞</span>
                    {to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}
                </li>
            ))}
        </ol>
    </nav>
)

export default Breadcrumb
