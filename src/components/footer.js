import * as React from "react"
import { Link } from "gatsby"
import { useLocation } from "@reach/router"
import * as style from "../styles/common.module.scss"

import logo from '../images/logo.svg'

//fontswesome
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown,faChevronRight,faMinus,faPhone } from "@fortawesome/free-solid-svg-icons"
import { faEnvelope,faUser } from "@fortawesome/free-regular-svg-icons"

import { faLine,faInstagram } from "@fortawesome/free-brands-svg-icons"

import bnr from "../images/bnr.webp";

const FOOTER_LINKS = [
    { label: "ホーム", to: "/" },
    { label: "私たちについて", to: "/aboutus" },
    { label: "事業内容", to: "/service" },
    { label: "お知らせ＆施工事例", to: "/articles" },
    { label: "セカンドオピニオン", to: "/secondopinion" },
    { label: "外壁洗浄専門店エイト", to: "/wallwash" },
    { label: "採用情報", to: "/recruit" },
    { label: "お問い合わせ", to: "/contact" },
    { label: "プライバシーポリシー", to: "/privacy" },
];

const Footer = ({ isShortMode }) => {
    return (
        <footer className={style.footerWrapper}>


            {!isShortMode && (
                <div>
                
                <section className={style.contactSection}>
                    <div className={style.contactInner}>
                        <p className={style.contactSub}>CONTACT</p>
                        <h2 className={style.contactTitle}>お見積り無料で行います！</h2>
                        <p className={style.contactDesc}>お気軽にお問い合わせください</p>
                        <div className={style.contactBox}>
                            <div className={style.contactPhoneZone}>
                                <a href="tel:0551-30-9062" className={style.phoneLink}>
                                    <FontAwesomeIcon icon={faPhone} className={style.phoneIcon} />
                                    <span className={style.phoneNumber}>0551-30-9062</span>
                                </a>
                                <p className={style.businessHours}>受付時間: 08:30-17:30</p>
                            </div>

                            <div className={style.contactMailZone}>
                                <Link to="/contact/" className={style.mailButton}>
                                    <FontAwesomeIcon icon={faEnvelope} className={style.mailIcon} />
                                    <span>お問い合わせ</span>
                                </Link>
                                <Link to="https://lin.ee/hcoA4qn" target="_blank" className={`${style.drawerSnsBtn} ${style.snsLine}`}>
                                    <FontAwesomeIcon icon={faLine} />
                                    <span>LINE</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
                <div className={style.bannerZone}>
                    <Link to="/wallwash/" className={style.bannerLink}>
                        <img loading="lazy" decoding="async" src={bnr} alt="塗装よりも安く早く外壁をキレイに 外壁洗浄専門店エイト" />
                    </Link>
                </div>
                </div>
            )}

            
            
            <div className={style.footerBottom}>
            <div className={style.contentWrap}>
                <div className={style.footerInfo}>
                <div className={style.logo}><img loading="lazy" decoding="async" src={logo} alt="株式会社エイトカンパニー" /></div>
                <div className={style.infoT}>
                    <div>〒400-0104<br/>山梨県甲斐市龍地556-1</div>
                    <div>TEL : 0551-30-9062<br/>FAX : 0551-30-9063<br/>Phone : 070-3815-0008<br/>受付時間 : 08:30-17:30</div>
                </div>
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
                <nav className={style.footerNav} aria-label="フッターメニュー">
                    <ul>
                        {FOOTER_LINKS.map((link) => (
                            <li key={link.to}>
                                <Link to={link.to}>
                                    {link.label}
                                    <FontAwesomeIcon icon={faChevronRight} />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div> 
            <div className={style.copyright}>©{new Date().getFullYear()} 株式会社エイトカンパニー All Rights Reserved.</div>
            </div>
        </footer>
    )
}

export default Footer