import * as React from "react"
import { graphql, Link } from "gatsby"
import { useLocation } from "@reach/router"
import queryString from 'query-string'
import { GatsbyImage, StaticImage } from "gatsby-plugin-image"

import { motion, useAnimate, useMotionValueEvent, useScroll, useInView } from "framer-motion"
//import * as Scroll from 'react-scroll'

//fontswesome
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronRight, faPhone,faPlus } from "@fortawesome/free-solid-svg-icons"
import { faEnvelope,faUser } from "@fortawesome/free-regular-svg-icons"
import { faLine, faInstagram } from "@fortawesome/free-brands-svg-icons"

//bootstrap
//import Accordion from 'react-bootstrap/Accordion';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Accordion } from 'react-bootstrap';

import Layout from "../components/layout"
import Breadcrumb from "../components/breadcrumb"
import Seo from "../components/seo"
import Loader from "../components/loader"
import SwiperLoop from "../components/swiperloop"
import * as style from "../styles/aboutus.module.scss"  


const AboutUs = (props) => {
    return (
        
        <Layout>
            
            <Seo title="私たちについて｜株式会社エイトカンパニー" description="山梨県の外構・エクステリア専門店、株式会社エイトカンパニーの代表あいさつと、私たちが大切にしていることをご紹介します。" />
            {/* <Loader /> */}
            <div className={style.main}>
                <section className={style.subVisual}>
                    {/* <StaticImage src="../images/top.jpg" alt="main" placeholder="blurred" quality ={90} /> */}
                    <div className={style.txtWrap}>
                        <h1 className={style.txtArea}><span>ABOUT US</span><br/>私たちについて</h1>
                    </div>
                </section>
                <Breadcrumb items={[{ label: "私たちについて" }]} />

                <section className={style.greetingSection}>
                <div className={style.greetingContainer}>
        
                        {/* 左側：代表の顔写真エリア */}
                        <div className={style.greetingImageZone}>
                            {/* <img src="../images/aboutus/p1.jpg" alt="株式会社エイトカンパニー 代表 饗場秀樹" /> */}
                            <StaticImage src="../images/aboutus/p1.jpg" alt="株式会社エイトカンパニー 代表 饗場秀樹" placeholder="blurred" quality ={90} />
                        </div>

                        <div className={style.greetingTextZone}>
                            <div className={style.note}>
                            <p className={style.greetingParagraph}>
                                株式会社エイトカンパニー代表の饗場です。<br/>
                                私は外構工事の職人として長年現場に立ち、さまざまな工事に携わってきました。現場で経験を重ねる中で感じたのは、家の外観は印象や暮らしやすさを大きく左右する大切な仕事だということです。
                            </p>
                            <p className={style.greetingParagraph}>
                                当社では「まあこれくらいでいいか」という仕事はせず、一つ一つの工事に真剣に向き合ってます。また、私自身が現場を理解している職人だからこそ、机上の計画ではなく実際に使いやすく長持ちする外構づくりを心がけています。

                            </p>
                            <p className={style.greetingParagraph}>
                                「世代を超えて家族の笑顔が続く住まいに」をテーマに「エイトカンパニーに頼んでよかった」そう思っていただける仕事をこれからも続けていきたいと考えています。<br/>
                                
                            </p>
                            <p className={style.greetingParagraph}>
                                外構工事や外周りのメンテナンスをご検討の際は、ぜひお気軽にご相談ください。
                            </p>
                            </div>
                            
                            
                            {/* 署名エリア */}
                            <div className={style.signatureZone}>
                                <p>㈱エイトカンパニー・外壁洗浄専門店エイト 代表<br/>饗場秀樹</p>
                            </div>
                        </div>

                </div>
                </section>
                
                <section className={style.featuresSection}>
                <div className={style.featuresGrid}>

                    <div className={style.featureCard}>
                    <p className={style.featureStars}>★★★★★</p>
                    <h3 className={style.featureTitle}>施工実績</h3>
                    <p className={style.featureText}>職人歴14年累計200件以上工事実績。『世代を超えて家族の笑顔が続く住まいに』をモットーに、豊富な知識と高品質でリピート多数。</p>
                    </div>

                    <div className={style.featureCard}>
                    <p className={style.featureStars}>★★★★★</p>
                    <h3 className={style.featureTitle}>適正価格×高品質施工</h3>
                    <p className={style.featureText}>設計から施工まで自社で対応。無駄な中間コストを抑えながら代表自ら現場を管理し品質をチェック。</p>
                    </div>

                    <div className={style.featureCard}>
                    <p className={style.featureStars}>★★★★★</p>
                    <h3 className={style.featureTitle}>エクステリアプランナー</h3>
                    <p className={style.featureText}>現場を知る代表だからできる提案。使いやすさ、生活導線、メンテナンス性まで考慮。世代を超えて家族が笑顔でいつづけられる為に。</p>
                    </div>

                    <div className={style.featureCard}>
                    <p className={style.featureStars}>★★★★★</p>
                    <h3 className={style.featureTitle}>イレギュラー対応力</h3>
                    <p className={style.featureText}>出来ない事を考えるのではなく、できる方法を考え美しさと耐久性を両立。</p>
                    </div>

                    <div className={style.featureCard}>
                    <p className={style.featureStars}>★★★★★</p>
                    <h3 className={style.featureTitle}>地域密着の安心対応</h3>
                    <p className={style.featureText}>一件一件丁寧に施工、施工後も安心してお付き合い可能。施工前にはご近隣の方へのご挨拶へ伺います。</p>
                    </div>

                    <div className={style.featureCard}>
                    <p className={style.featureStars}>★★★★★</p>
                    <h3 className={style.featureTitle}>外構+メンテナンスのトータル対応</h3>
                    <p className={style.featureText}>外構工事だけでなく、住まい全体を綺麗に保つお手伝いが可能。</p>
                    </div>

                </div>
                </section>

                <section className={style.overviewSection}>
                    <div className={style.overviewTitle}><span>OVERVIEW</span>会社概要</div>

                    <div className={style.companyContainer}>
                        <dl className={style.companyList}>
                            <div className={style.companyRow}>
                                <dt className={style.companyItem}>会社名</dt>
                                <dd className={style.companyDetail}>株式会社エイトカンパニー</dd>
                            </div>

                            <div className={style.companyRow}>
                                <dt className={style.companyItem}>代表者</dt>
                                <dd className={style.companyDetail}>饗場 秀樹</dd>
                            </div>

                            {/* <div className={style.companyRow}>
                                <dt className={style.companyItem}>資本金</dt>
                                <dd className={style.companyDetail}>◯◯◯,◯◯◯円</dd>
                            </div> */}

                            <div className={style.companyRow}>
                                <dt className={style.companyItem}>会社所在地</dt>
                                <dd className={style.companyDetail}>
                                    〒400-0104 山梨県甲斐市龍地556-1
                                    <a href="https://maps.app.goo.gl/V8npJvVBdqnXbGzk6" target="_blank" rel="noopener noreferrer" className={style.mapLink}>
                                        Google Mapはこちら
                                    </a>
                                </dd>
                            </div>

                            <div className={style.companyRow}>
                                <dt className={style.companyItem}>定休日</dt>
                                <dd className={style.companyDetail}>不定休（ご予約にてご来店ください）</dd>
                            </div>

                            <div className={style.companyRow}>
                                <dt className={style.companyItem}>営業時間</dt>
                                <dd className={style.companyDetail}>08:30 - 17:30</dd>
                            </div>

                            <div className={style.companyRow}>
                                <dt className={style.companyItem}>TEL</dt>
                                <dd className={style.companyDetail}>0551-30-9062 / 070-3815-0008</dd>
                            </div>

                            <div className={style.companyRow}>
                                <dt className={style.companyItem}>FAX</dt>
                                <dd className={style.companyDetail}>0551-30-9063</dd>
                            </div>
                        </dl>

                    </div>
                </section>
              
         

            </div>{/* </main> */}
        </Layout>
    )
}

export default AboutUs

