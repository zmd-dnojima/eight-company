import React, { useState } from 'react'
import { Link } from "gatsby"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faEnvelope, faUser, faChevronRight } from "@fortawesome/free-solid-svg-icons"
import { faLine, faInstagram } from "@fortawesome/free-brands-svg-icons"
import { useLocation } from "@reach/router"
import * as style from "../styles/common.module.scss"

const NAV_LINKS = [
  { label: "私たちについて", to: "/aboutus" },
  { label: "事業内容", to: "/service" },
  { label: "お知らせ＆施工事例", to: "/articles" },
  { label: "セカンドオピニオン", to: "/secondopinion" },
  { label: "外壁洗浄専門店エイト", to: "/wallwash" },
];


const Menu = () => {

    const location = useLocation()
    const isCurrent = (to) => location.pathname.startsWith(to)

    const [active, setActive] = useState(false)
    const classToggle = () => {
      setActive(!active)
    }
    
    return (
        
      <menu className={style.menuWrapper}>
 
        <button
          onClick={classToggle}
          className={`${style.menuBtn} ${active ? style.active : ''}`}
          aria-label={active ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={active}
        ></button>
 
        <div className={`${style.menuInner} ${active ? style.menuShow : ''}`}>
  
          <nav className={style.drawerNav}>
            {NAV_LINKS.map(({ label, to }) => {
              // 記事詳細(/blog/…)も「お知らせ＆施工事例」の中とみなす
              const current = isCurrent(to) || (to === "/articles" && isCurrent("/blog"))
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={classToggle}
                  className={`${style.drawerNavLink} ${current ? style.active : ""}`}
                  aria-current={current ? "page" : undefined}
                >
                  <span>{label}</span>
                  <FontAwesomeIcon icon={faChevronRight} />
                </Link>
              )
            })}
          </nav>
 
          <div className={style.drawerBottom}>
            <Link
              to="/contact"
              onClick={classToggle}
              className={`${style.drawerContactBtn} ${isCurrent("/contact") ? style.selected : ""}`}
              aria-current={isCurrent("/contact") ? "page" : undefined}
            >
              <FontAwesomeIcon icon={faEnvelope} />
              <span>お問い合わせ</span>
            </Link>
            <Link
              to="/recruit"
              onClick={classToggle}
              className={`${style.drawerContactBtn} ${style.drawerRecruitBtn} ${isCurrent("/recruit") ? style.selected : ""}`}
              aria-current={isCurrent("/recruit") ? "page" : undefined}
            >
              <FontAwesomeIcon icon={faUser} />
              <span>採用情報</span>
            </Link>
  
            <div className={style.drawerSns}>
              <a
                href="https://lin.ee/hcoA4qn"
                target="_blank"
                rel="noopener noreferrer"
                className={`${style.drawerSnsBtn} ${style.snsLine}`}
                aria-label="LINE"
              >
                <FontAwesomeIcon icon={faLine} />
                <span>LINE</span>
              </a>
              <a
                href="https://www.instagram.com/eight.company8?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className={`${style.drawerSnsBtn} ${style.snsInsta}`}
                aria-label="Instagram"
              >
                <FontAwesomeIcon icon={faInstagram} />
                <span>Instagram</span>
              </a>
            </div>
          </div>
 
        </div>
      </menu>
    )
}

export default Menu