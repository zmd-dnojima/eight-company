import * as React from "react"
import { Link } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"

//fontswesome
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faPhone } from "@fortawesome/free-solid-svg-icons"
import { faEnvelope } from "@fortawesome/free-regular-svg-icons"

import Layout from "../components/layout"
import Breadcrumb from "../components/breadcrumb"
import Seo from "../components/seo"
import * as style from "../styles/recruit.module.scss"
import catchText from "../images/recruit/recruit_txt.webp"

const merits = [
    {
        title: <>職人歴<em>14</em>年の社長から<br /><u>すべての技術</u>を学べる</>,
        text: <><strong>土工、左官、組立、さらには高度な石張り技術</strong>まで、外構に関するすべての工程を社長のすぐ隣でイチから学べます。多能工としてのスキルが身につくため、どこに行っても通用する市場価値の高い職人になれます。</>,
    },
    {
        title: <><u>デザイン性の高い</u><br />外構設計<small>(CAD)</small>を学べる環境</>,
        text: <>現場の作業だけでなく、希望すれば事務所でオーセブン CAD を使った3D パースの描き方や、お客様への提案ノウハウも教えます。<strong>体を使った仕事、頭を使った仕事の両方を学べる、他にはない環境です。</strong></>,
    },
    {
        title: <>成長と成果を<u>給与に反映</u><br />独立を目指せる支援制度</>,
        text: <>ベンチャー企業だからこそ、あなたの成長や頑張りは<strong>スピード評価して給与に反映</strong>します。将来は自分の会社を持ちたいという独立希望の方も大歓迎。必要なノウハウはすべて包み隠さず伝授します。</>,
    },
]

const requirements = [
    { label: "職種", lines: ["外構・エクステリア職人(見習い・経験者ともに歓迎)"] },
    { label: "仕事内容", lines: ["新築外構、お庭のリフォーム、エクステリア商品の施工全般。山梨県内の現場がメイン。"] },
    {
        label: "募集資格",
        lines: [
            "要普通自動車免許(AT限定不可。準中型以上あれば尚可)",
            "【未経験者】10代〜30代の本気で技術を学びたい方",
            "【経験者】外構・左官・土木の経験がある方（前職の給与・能力を考慮し優遇します）",
            "試用期間あり（1〜3カ月）",
        ],
    },
    { label: "給与", lines: ["【未経験者】月給225,000円〜", "【経験者】月給250,000円〜450,000円（完全能力給）"] },
    { label: "待遇／福利厚生", lines: ["社会保険完備、昇給あり、賞与あり、マイカー通勤OK、作業着・工具貸給、資格取得支援制度あり"] },
    { label: "勤務地", lines: ["山梨県甲斐市龍地（事務所集合から現場へ）または直行直帰あり"] },
    { label: "勤務時間", lines: ["8:00〜18:00（内2時間休憩あり）"] },
]

// StaticImageはパスを直接書く必要があるので、1枚ずつ並べる
const meritImages = [
    <StaticImage src="../images/recruit/p1.jpg" alt="縁石を据える作業の様子" aspectRatio={610 / 435} placeholder="blurred" quality={85} />,
    <StaticImage src="../images/recruit/p2.jpg" alt="外構の3Dパース" objectFit="contain" quality={85} />,
    <StaticImage src="../images/about-1.jpg" alt="エイトカンパニーの仕事風景" objectPosition="50% 90%" placeholder="blurred" quality={85} />,
]

const Recruit = () => (
    // このページ専用の問い合わせ欄があるので、フッター共通の欄は出さない
    <Layout hideContact>
        <Seo title="採用情報｜株式会社エイトカンパニー" description="山梨県の外構・エクステリア職人を募集しています。未経験者も経験者も歓迎。株式会社エイトカンパニーの採用情報です。" />
        <div className={style.main}>
            <section className={style.subVisual}>
                <div className={style.txtWrap}>
                    <h1 className={style.txtArea}><span>RECRUIT</span><br />採用情報</h1>
                </div>
            </section>

            <Breadcrumb light items={[{ label: "採用情報" }]} />

            <section className={style.catchSection}>
                <div className={style.catchCopy}>
                    <img src={catchText} width="898" height="417" alt="今の自分で満足か ただの作業員で終わるな 本気で県内ナンバーワンを獲りに行くぞ" />
                </div>
                <div className={style.members}>
                    <StaticImage src="../images/recruit/members.jpg" alt="エイトカンパニーのスタッフの後ろ姿" quality={85} />
                    <p>株式会社エイトカンパニー<br />未来を担ぐ職人候補を募集</p>
                </div>
            </section>

            <section className={style.messageSection}>
                {/* 左に本文、右に写真(PCではスクロールについてくる) */}
                <div className={style.messageLayout}>
                <div className={style.message}>
                    <p>代表の饗場です。私は職人歴14年。(前職は寿司職人として7年)</p>
                    <h2>最初にお伝えしておきます。</h2>
                    <p>うちの現場は、甘くありません。私は仕事中いつも真剣です。<br />時には怒ることもあります。怒鳴ってしまう時もあります。</p>
                    <p>なぜか？<br />あなたに、どこに出しても恥ずかしくない「一流の職人」になってほしいからです。<br />そして、このエイトカンパニーで本気で「山梨県ナンバーワン」の職人集団を創り上げたいからです。</p>

                    <p>今の時代「優しくて楽な仕事」はいくらでもあるでしょう。<br />でも、そんな環境で身につくのは「中途半端な技術」だけです。外構は一生残る仕事。手抜きや妥協は、お客様への裏切りです。だからこそ、魂を込めて丁寧な仕事を教えます。実際、うちの会社には職人歴5年目の先輩がいますが、私の厳しい指導にくらいつき、今では立派に現場を動かせるまでに成長しています。</p>
                    <p className={style.noteLines}>「今のぬるま湯の環境に満足してない?」<br />「どうせやるなら、山梨で一番技術のある職人になりたい」<br />「自分のうで一本で、将来ガッツリ稼げるようになりたい」</p>
                    <p>厳しいけど、ついてきてくれた奴は絶対に裏切りません。技術も、お洒落な CAD（デザイン）のノウハウも、稼ぎ方も、私が持っているすべてを叩き込みます。</p>
                    <h2>本気で自分の人生を変えたい、熱い奴からの応募を待ってます。</h2>
                    <p className={style.signature}>㈱エイトカンパニー・外壁洗浄専門店エイト 代表<br />饗場秀樹</p>
                </div>
                <div className={style.messagePhoto}>
                    <StaticImage src="../images/about-2.jpg" alt="饗場さんの作業風景" placeholder="blurred" quality={85} />
                </div>
                </div>
            </section>

            <section className={style.meritSection}>
                <h2 className={style.meritHeading}>
                    エイトカンパニーで働く
                    <span><em data-number="3">3</em>つのメリット</span>
                </h2>
                {merits.map((merit, index) => (
                    <div key={index} className={style.merit}>
                        <div className={style.meritText}>
                            <p className={style.meritNumber}>MERIT <em data-number={index + 1}>{index + 1}</em></p>
                            <h3>{merit.title}</h3>
                            <p>{merit.text}</p>
                        </div>
                        <div className={style.meritImage}>
                            {meritImages[index]}
                        </div>
                    </div>
                ))}
            </section>

            <section className={style.requirementSection}>
                <h2>募集要項</h2>
                <dl>
                    {requirements.map(({ label, lines }) => (
                        <div key={label}>
                            <dt>{label}</dt>
                            <dd>{lines.map((line) => <p key={line}>{line}</p>)}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className={style.entrySection}>
                <p className={style.entryLead}>
                    まずは話を聞いてみたいという方も、お気軽にご連絡ください。<br />
                    仕事内容や働き方についてのご質問だけでも歓迎しています。
                </p>
                <div className={style.entryBox}>
                    <div>
                        <a href="tel:070-3815-0008" className={style.entryPhone}>
                            <FontAwesomeIcon icon={faPhone} />
                            <span>070-3815-0008</span>
                        </a>
                        <p>受付時間: 08:30-17:30</p>
                    </div>
                    <div>
                        <Link to="/contact/" className={style.entryButton}>
                            <FontAwesomeIcon icon={faEnvelope} />
                            <span>お問い合わせ</span>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    </Layout>
)

export default Recruit
