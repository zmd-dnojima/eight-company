import * as React from "react"
import { graphql, Link } from "gatsby"
import { useLocation } from "@reach/router"
import queryString from 'query-string'
import { GatsbyImage, StaticImage } from "gatsby-plugin-image"

import { motion, useAnimate, useMotionValueEvent, useScroll, useInView } from "framer-motion"
//import * as Scroll from 'react-scroll'


//bootstrap
//import Accordion from 'react-bootstrap/Accordion';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Accordion } from 'react-bootstrap';

//fontswesome
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronRight, faPhone,faChevronDown } from "@fortawesome/free-solid-svg-icons"
import { faEnvelope,faUser } from "@fortawesome/free-regular-svg-icons"
import { faLine, faInstagram } from "@fortawesome/free-brands-svg-icons"

import Layout from "../components/layout"
import Seo from "../components/seo"
import Loader from "../components/loader"
import * as style from "../styles/wash.module.scss"  

import logo from '../images/wash/logo.svg'
import merit1 from '../images/wash/m1.svg'
import merit2 from '../images/wash/m2.svg'
import merit3 from '../images/wash/m3.svg'
import merit5 from '../images/wash/m5.svg'
import mvtx1 from '../images/wash/mvtx1.svg'

import BeforeAfter from "../components/beforeafter"
import CaseSlider from "../components/caseslider"
import SectionBubbles from "../components/sectionbubbles"
import * as common from "../styles/common.module.scss"
import FlowSteps from "../components/flowsteps"
import sliderBefore from "../images/wash/p2-before-fit.webp"
import sliderAfter from "../images/wash/p2-after-fit.webp"
import photoBefore from '../images/wash/p-before.webp'
import photoAfter from '../images/wash/p-after.webp'
import freeSample from '../images/wash/p3.png'
import flowOtoiawase from '../images/wash/otoiawase.png'
import flowShakehands from '../images/wash/shakehands.png'
import flowFreeWork from '../images/wash/free-work.webp'
import f1 from "../images/wash/flow1.svg"
import f2 from "../images/wash/flow2.svg"
import f3 from "../images/wash/flow3.svg"
import f4 from "../images/wash/flow4.svg"

// エクステリア洗浄の単価
const exteriorPrices = [
    ["バルコニー床", "¥400〜/㎡"],
    ["玄関アプローチ", "¥500〜/㎡"],
    ["駐車場", "¥500〜/㎡"],
    ["塀", "¥500〜/㎡"],
    ["玄関タイル", "¥600〜/㎡"],
    ["カーポート", "¥1,000〜/㎡"],
    ["ソーラーパネル", "¥1,000〜/㎡"],
    ["その他部分洗浄", "応相談"],
]

const faqList = [
    { q: "対応可能エリアはどこですか？", a: "ご住所が対応可能エリアか、お気軽にお問い合わせください。また出張無料エリア（山梨県甲府市、甲斐市、昭和町、中央市、韮崎市、笛吹市、南アルプス市）ほかは別途交通費がかかります。" },
    { q: "見積もりは無料ですか？", a: "はい。見積もりごにお断りいただいてもキャンセル料などは発生いたしません。" },
    { q: "見積もりをお願いしたら必ず契約しないといけないのですか？", a: "お見積もりのご依頼だけでは、必ず契約をしなければならないわけではありません。当社では、お客様と双方が納得してから初めて契約を結びます。ご不明な点がございましたら、何でもご相談ください。" },
    { q: "見積もり以外に追加料金が発生することはありますか？", a: "当社では、基本的に追加料金を請求することはございません。作業中に仕様変更や新たな工事が必要となった場合は、必ずお客様にご報告し、ご相談の上でご了承をいただいてから作業を進めています。" },
    { q: "電話やインターネットでの見積もりはできますか？", a: "メール、電話、公式LINEを通じて概算金額をご案内できます。正確なお見積もりは、スタッフが現場にお伺いし、汚れ具合や素材の状況を確認した上でご提供いたします。" },
    { q: "外壁全面ではなく、一面だけでも大丈夫ですか？", a: "はい、外壁の一部分だけの清掃も承ります。お気軽にお問い合わせください。" },
    { q: "洗浄作業にはどれくらいの時間がかかりますか？", a: "洗浄範囲によって異なりますが、作業時間はおおよそ1〜6時間程度です。詳しい時間は無料お見積もりでご案内いたしますので、お気軽にご依頼ください。" },
    { q: "洗浄で汚れはどこまで取れますか？", a: "プロの技術と専用の洗剤、器材を用いて洗浄を行います。ほとんどの汚れは除去できますが、素材に深く入り込んだ汚れや、手の届きにくい箇所の汚れは完全に除去できない場合があります。詳細については、事前のお見積もり時にご説明いたします。" },
    { q: "外壁洗浄するタイミングはいつですか？", a: "新築から5～8年ほど経つと、外壁に黒や緑の汚れが目立ってきます。この段階では防水性能はまだ保たれており、美観だけが損なわれていることが多いため、外壁塗装前のメンテナンスとして洗浄をおすすめします。" },
    { q: "外壁以外の洗浄は可能ですか？", a: "はい、土間コンクリート、玄関タイル、ブロック塀、カーポートなどの洗浄が可能です。その他の場所についてもお気軽にご相談ください。" },
    { q: "換気扇の周りなどの部分的な汚れだけでもいいのですか？", a: "部分的な汚れだけでも対応しております。1㎡から承っておりますのでお気軽にお問合せください。" },
    { q: "作業時の水道代はどうなりますか？", a: "通常、お客様の水道を使用させていただくことになりますので、水道代についてはご負担いただくようお願いしております。" },
    { q: "作業中、在宅は必要ですか？", a: "外壁洗浄は屋外での作業となりますので、お客様が在宅である必要はありません。ただし、お客様が不在の場合に作業を行う際には、事前にお客様のご了承を得てから作業を行います。" },
    { q: "雨の日でも作業はできますか？", a: "雨の日には作業を行うことができますが、天候によっては作業が延期される場合があります。作業が雨で延期になった場合、追加の費用はかかりません。" },
    { q: "洗浄時、隣家などに水は飛び散るか心配です", a: "念のために近隣の方へ弊社のスタッフが事前に挨拶へお伺いさせていただきます。また、施工に際しては細心の注意を払い、近隣の皆様にご迷惑がかからないよう心がけてまいります。" },
    { q: "施工中は、洗濯物などはどうしたらいいですか？", a: "洗濯物に関しては、施工中は部屋の中に干していただくようお願いしています。水を使用するため、家の中に水が入らないよう、すべての窓を閉めていただくようお願いいたします。万が一飛散があっては困りますので、しばらくの間、少し息苦しく感じるかもしれませんが、ご協力をお願いいたします。" },
];

// シャボン玉: [左%, 上%, 直径px, 1往復の秒数, 開始位置の秒]
const bubbles = [
    [3, 18, 120, 11, 2], [9, 68, 54, 8, 5], [16, 8, 36, 7, 1], [24, 80, 90, 12, 7],
    [33, 20, 22, 6, 3], [41, 74, 40, 9, 4], [48, 6, 70, 10, 8], [53, 48, 26, 7, 2],
    [60, 82, 60, 11, 6], [67, 14, 30, 8, 0], [75, 62, 20, 6, 4], [82, 7, 100, 13, 9],
    [88, 74, 110, 12, 3], [93, 36, 46, 9, 6], [1, 45, 24, 7, 4], [71, 40, 44, 10, 1],
    [12, 38, 18, 6, 2], [20, 55, 64, 11, 9], [28, 44, 30, 8, 5], [37, 90, 76, 12, 2],
    [45, 30, 18, 6, 1], [50, 84, 28, 7, 6], [57, 5, 22, 7, 3], [63, 56, 38, 9, 7],
    [70, 88, 18, 6, 5], [78, 28, 56, 10, 8], [84, 52, 24, 7, 2], [96, 12, 64, 11, 5],
    [95, 62, 28, 8, 1], [6, 90, 34, 9, 3],
];

const flowSteps = [
        {
            step: "STEP 1",
            image: flowOtoiawase,
            imageAlt: "スマートフォンで問い合わせをしているところ",
            icon:f1,
            title: "お問い合わせ",
            desc: "お試し洗浄、お見積もり無料で行います！お写真での診断もございます。まずはお気軽にお問い合わせください。"
        },
        {
            step: "STEP 2",
            image: freeSample,
            imageAlt: "洗浄した部分だけ白くきれいになった外壁の比較",
            contain: true,
            icon:f2,
            title: "現地調査・お試し施工",
            desc: "現地にお伺いし、外壁の状況を調査します。1㎡程度でお試し施工を行い、汚れがドコまで落ちるか体験していただけます。"
        },
        {
            step: "STEP 3",
            image: flowShakehands,
            imageAlt: "握手をしている様子",
            title: "見積書発行・ご契約",
            icon:f3,
            desc: "お見積内容にご納得いただけましたらご契約後、施工日を確定いたします。"
        },
        {
            step: "STEP 4",
            image: flowFreeWork,
            imageAlt: "スタッフが外壁を洗浄している様子",
            title: "施工、完了確認",
            icon:f4,
            desc: "施工スタッフがお伺いし、丁寧に施工実施いたします。作業完了後、完了確認をしていただいてご請求となります。作業完了後も万が一問題があれば迅速に対応させていただきますので、ご不明点やご要望がございましたら、お気軽にお知らせください。"
        }
    ];



const Index = (props) => {
    const location = useLocation()
    const rootPath = `${__PATH_PREFIX__}/`
    const isRootPath = location.pathname === rootPath
    
    return (
        
        <Layout hideContact={true}>
            
            <Seo title="外壁洗浄専門店エイト｜株式会社エイトカンパニー" description="外壁洗浄専門店エイト。塗装よりも安く早く、外壁をきれいにします。株式会社エイトカンパニーが運営しています。" />
            {/* <Loader /> */}
            <div className={style.main}>
                {/* メインビジュアルの文字に使う分だけ読み込む */}
                <link rel="stylesheet" href={`https://fonts.googleapis.com/css2?family=LINE+Seed+JP:wght@800&display=swap&text=${encodeURIComponent("塗装より安く早外壁をキレイに")}`} />


                <div className={style.mainVisual}>
                    <div className={style.bubbles} aria-hidden="true">
                        {bubbles.map(([left, top, size, duration, delay], index) => (
                            <span
                                key={index}
                                className={style.bubble}
                                style={{
                                    left: `${left}%`,
                                    top: `${top}%`,
                                    "--size": `${size}px`,
                                    animationDuration: `${duration}s`,
                                    animationDelay: `-${delay}s`,
                                }}
                            />
                        ))}
                    </div>
                    <div className={style.contentWrap}>
                    <div className={style.mainInner}>
                        
                        <div className={style.txtArea}>
                            <p className={style.catchLine}>
                                <span className={style.catchBig}>塗装</span>
                                <span className={style.catchSmall}>より</span>
                                <span className={`${style.catchBig} ${style.catchOutline}`}>安く早く</span>
                            </p>
                            <p className={style.catchLine}>
                                <span className={style.catchWall}>外壁</span>
                                <span className={style.catchMid}>を</span>
                                <span className={`${style.catchWall} ${style.catchOrange}`}>キレイ</span>
                                <span className={`${style.catchMid} ${style.catchOrange}`}>に</span>
                            </p>
                            <h1 className={style.mvname}>外壁洗浄専門店 エイト</h1>
                        </div>
                        <div className={style.compare}>
                            <figure>
                                <img src={photoBefore} alt="洗浄前の外壁。黒ずみや緑色の汚れが付いている" />
                                <figcaption>BEFORE<span>洗浄前</span></figcaption>
                            </figure>
                            <div className={style.afterWrap}>
                                <figure className={style.compareAfter}>
                                <img src={photoAfter} alt="洗浄後の白くきれいになった外壁" />
                                <figcaption>AFTER<span>洗浄後</span></figcaption>
                            </figure>
                                <img className={style.mascot} src={logo} alt="ブラシを持った外壁洗浄専門店エイトのキャラクター" />
                                <span className={style.mascotName}>エイトくん</span>
                                <div className={style.speech}><img src={mvtx1} alt="まるで新築気分♪" /></div>
                            </div>
                        </div>
                    </div>
                    </div>
                </div>

                <div className={style.feature01}>
                    <SectionBubbles />
                    {/* <div className={style.title_en}><img src={tx1} alt="EXTERIOR WALL CLEANING" /></div> */}
                    <div className={style.contentWrap}>
                        <div className={style.grid_2}>
                            <div className={style.grid_imgArea}><BeforeAfter before={sliderBefore} after={sliderAfter} alt="外壁洗浄の施工例" /></div>
                            <div className={style.grid_txtArea}>
                                
                                <p className={style.sub_title}>気になる外壁の<span>汚れやカビ</span>...<br />解決策は塗装だけだと思っていませんか？</p>
                                <p>外壁は新築から5年も経過すると、カビやコケ、藻などで黒ずんだり緑色の汚れが目立ってきます。塗装の塗り替えをしなくても、<span>洗浄だけで驚くほど美しくよみがえります。</span>特に塗り壁などの仕上げ材は汚れがっきやすいため、定期的な「洗浄」で常に清潔で美しい状態を維持することが重要です。
経験豊富なスタッフが、専門的な技術と最新の設備を使用して、外壁の汚れやカビを<span>早く！安く！きれいに！</span>除去します。外壁を傷めない優しい手洗い洗浄を実施しているため、建物に優しいケアを提供します。</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={style.feature02}>
                    <SectionBubbles />
                    {/* <div className={style.title_en}><img src={tx2} alt="EXTERIOR CLEANING" /></div> */}
                    <div className={style.contentWrap}>
                        <div className={style.grid_2}>
                            
                            <div className={style.grid_txtArea}>
                                <p className={style.sub_title}>高圧洗浄で<span>エクステリアもピカピカに</span></p>
                                <p>エクステリア（外構）の洗浄も承ります。お庭や玄関アプローチ、駐車場、バルコニー/テラス、カーポートなど、外観全体を美しく保っために、細部まで丁寧に洗浄します。
プロの技術と経験を活かし、エクステリアの美しさを引き出します。</p>
                            </div>
                            <div className={style.grid_imgArea}><StaticImage src="../images/wash/p2.png" alt="駐車場の洗浄の施工前と施工後の比較" placeholder="blurred" quality ={90} /></div>
                        </div>
                    </div>
                </div>

                <div className={style.merit}>
                    <div className={style.contentWrap}>
                        <div className={style.meritLayout}>
                        <div className={style.titleWrap}>
                            <div className={style.title_en}>Merit</div>
                            <div className={style.title_jp}>エイトの外壁洗浄</div>
                        </div>
                        <img className={style.meritMascot} loading="lazy" decoding="async" src={logo} alt="" />
                        <div className={style.grid_auto}>
                            
                            <div className={style.featureCard}>
                                <div className={style.grid_imgArea}><img loading="lazy" decoding="async" src={merit1} alt="きれいになった家のイラスト" /></div>
                                <div className={style.sub_title}>カビ、コケ、各種菌を除去</div>
                                <div>外壁を傷めないように優しい手洗い洗浄を行いながら、除菌・殺菌効果も兼ね備えています。これにより、カビやコケ、各種菌をしっかりと除去し、清潔な外壁を保ちます。</div>
                            </div>
                            <div className={style.featureCard}>
                                <div className={style.grid_imgArea}><img loading="lazy" decoding="async" src={merit2} alt="費用のイラスト" /></div>
                                <div className={style.sub_title}>塗装より圧倒的に安い</div>
                                <div>塗装に比べて圧倒的にコストが抑えられます。高額な塗装を諦める前に、まずは洗浄サービスをお試しください。</div>
                            </div>
                            <div className={style.featureCard}>
                                <div className={style.grid_imgArea}><img loading="lazy" decoding="async" src={merit3} alt="足場が不要であることを示すイラスト" /></div>
                                <div className={style.sub_title}>足場不要</div>
                                <div>通常の塗装工事と異なり、、足場を組む必要がありません。これにより、作業時間と費用の両方を節約することができます。</div>
                            </div>
                            <div className={style.featureCard}>
                                <div className={style.grid_imgArea}><img loading="lazy" decoding="async" src={merit5} alt="騒音が少ないことを示すイラスト" /></div>
                                <div className={style.sub_title}>騒⾳/⾶散がない</div>
                                <div>⾼圧洗浄機を使⽤しないため近隣への⾶散や騒⾳の⼼配はありません。</div>
                            </div>
                            
                        </div>
                    </div>
                    </div>
                </div>

                <div className={style.price}>
                    <SectionBubbles />
                    <div className={style.contentWrap}>
                        <div className={style.titleWrap}>
                            <div className={style.title_en}>Price</div>
                            <div className={style.title_jp}>料金例</div>
                        </div>
                        <div className={style.priceBase}><span>基本料金（共通）</span><strong>¥2,980</strong></div>

                        <div className={style.price_title}>外壁洗浄</div>
                        <dl className={style.priceList}>
                            <div><dt>外壁洗浄（足場なし）</dt><dd>¥850〜/㎡</dd></div>
                        </dl>
                        <ul className={style.priceEx}>
                            <li>例 1：50㎡の外壁1面クリーニングの場合<span>（45,480円+税）</span></li>
                            <li>例 2：120㎡の外壁4面クリーニングの場合<span>（104,980円+税）</span></li>
                        </ul>

                        <div className={style.price_title}>エクステリア洗浄</div>
                        <dl className={`${style.priceList} ${style.priceListCols}`}>
                            {exteriorPrices.map(([name, price]) => (
                                <div key={name}><dt>{name}</dt><dd>{price}</dd></div>
                            ))}
                        </dl>
                        <ul className={style.priceEx}>
                            <li>例 1：駐車場車3台分45㎡の場合<span>（25,480円+税）</span></li>
                            <li>例 2：バルコニー・ベランダ 16㎡の場合<span>（9,380円+税）</span></li>
                        </ul>
                    </div>
                </div>

                <div className={style.bf}>
                    <div className={style.contentWrap}>
                        <div className={style.titleWrap}>
                            <div className={style.title_en}>Before & After</div>
                            <div className={style.title_jp}>施工事例</div>
                        </div>
                        <div className={style.bfSlide}>
                            <CaseSlider>
                                <StaticImage src="../images/wash/bf1.jpg" alt="外壁の汚れを落とした施工前後" placeholder="blurred" quality={90} />
                                <StaticImage src="../images/wash/bf2.jpg" alt="玄関まわりの外壁の施工前後" placeholder="blurred" quality={90} />
                                <StaticImage src="../images/wash/bf3.jpg" alt="窓の庇の汚れを落とした施工前後" placeholder="blurred" quality={90} />
                            </CaseSlider>

                        </div>
                        <div className={style.instaButtonWrap}>
                            <a className={style.instaButton} href="https://www.instagram.com/eight.company8?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer">
                                <FontAwesomeIcon icon={faInstagram} />
                                <span>最新の施工事例はInstagramで</span>
                                <span aria-hidden="true">→</span>
                            </a>
                        </div>
                    </div>
                </div>

                <section className={style.flow}>
                    <div className={style.contentWrap}>
                        <div className={style.titleWrap}>
                            <div className={style.title_en}>FLOW</div>
                            <div className={style.title_jp}>施工の流れ</div>
                        </div>
                        <FlowSteps steps={flowSteps} />
                    </div>
                </section>

                {/* 他ページのお問い合わせエリアと同じ形 */}
                <div className={`${common.footerWrapper} ${style.freeCvWrap}`}>
                <section className={`${common.contactSection} ${style.freeCv}`} style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${photoAfter})` }}>
                    <div className={common.contactInner}>
                        <p className={common.contactSub}>FREE</p>
                        <h2 className={common.contactTitle}>まずはお試し！<br />無料の外壁洗浄テスト実施中！</h2>
                        <p className={common.contactDesc}><span>「どれくらいキレイになるの？」というお客様の声にお応えして、</span><span>無料の外壁洗浄テスト<span>（約１㎡・１５分程）</span>を実施中です。</span><span>安心してご検討いただける<span>「キレイ体験」、</span></span><span>ぜひお試しください！</span></p>
                        <div className={common.contactBox}>
                            <div className={common.contactPhoneZone}>
                                <img className={style.freeSample} loading="lazy" decoding="async" src={freeSample} alt="洗浄した部分だけ白くきれいになった外壁の比較" />
                            </div>

                            <div className={common.contactMailZone}>
                                <div className={style.freePhone}>
                                    <a href="tel:0551-30-9062" className={common.phoneLink}>
                                        <FontAwesomeIcon icon={faPhone} className={common.phoneIcon} />
                                        <span className={common.phoneNumber}>0551-30-9062</span>
                                    </a>
                                    <p className={common.businessHours}>受付時間: 08:30-17:30</p>
                                </div>
                                <Link to="/contact/" className={common.mailButton}>
                                    <FontAwesomeIcon icon={faEnvelope} className={common.mailIcon} />
                                    <span>お問い合わせ</span>
                                </Link>
                                <Link to="https://lin.ee/hcoA4qn" target="_blank" className={`${common.drawerSnsBtn} ${common.snsLine}`}>
                                    <FontAwesomeIcon icon={faLine} />
                                    <span>LINE</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
                </div>

                <section className={style.faqSection}>
                    <div className={style.inner_faq}>

                        <div className={style.titleWrap}>
                            <div className={style.title_en}>FAQ</div>
                            <div className={style.title_jp}>よくある質問</div>
                        </div>

                        <Accordion>
                            {faqList.map((item, index) => (
                                <Accordion.Item key={item.key} className={style.item_faq} eventKey={index.toString()}>
                                    <Accordion.Header>
                                        <div className={style.q_logo}>Q</div>
                                        <div className={style.q_title}>{item.q}</div>
                                    </Accordion.Header>
                                    <Accordion.Body className={style.q_content}>
                                        <div className={style.q_logo}>A</div>
                                        {/* 改行タグが含まれる場合、単純な文字列展開だとタグがエスケープされる場合があります */}
                                        <div className={style.q_title} dangerouslySetInnerHTML={{ __html: item.a }} />
                                    </Accordion.Body>
                                </Accordion.Item>
                            ))}
                        </Accordion>
                        
                        
                    </div>
                </section>


                {/* <div className={style.cardWrap}>
                    <div className={style.img}><Link to="/"><StaticImage src="../images/wash/banner1.jpg" alt="バナー" placeholder="blurred" quality ={90} /></Link></div>
                    <div className={style.img}><Link to="/"><StaticImage src="../images/wash/banner2.jpg" alt="バナー" placeholder="blurred" quality ={90} /></Link></div>
                    <div className={style.img}><Link to="/"><StaticImage src="../images/wash/banner3.jpg" alt="バナー" placeholder="blurred" quality ={90} /></Link></div>
                    <div className={style.img}><Link to="/"><StaticImage src="../images/wash/banner4.jpg" alt="バナー" placeholder="blurred" quality ={90} /></Link></div>
                    <div className={style.img}><Link to="/"><StaticImage src="../images/wash/banner5.jpg" alt="バナー" placeholder="blurred" quality ={90} /></Link></div>
                </div> */}

            </div>{/* </main> */}
        </Layout>
    )
}

export default Index

