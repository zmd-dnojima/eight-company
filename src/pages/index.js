import * as React from "react"
import { graphql, Link } from "gatsby"
import { useLocation } from "@reach/router"
import queryString from 'query-string'
import { GatsbyImage, StaticImage } from "gatsby-plugin-image"

import { motion, useAnimate, useMotionValueEvent, useScroll, useInView } from "framer-motion"
//import * as Scroll from 'react-scroll'

import SwiperCore, { Autoplay, EffectFade, Navigation, Pagination, Keyboard, FreeMode, EffectCards, Thumbs } from 'swiper'
import { Swiper, SwiperSlide, useSwiper } from 'swiper/react'
import 'swiper/css/bundle'
import "swiper/swiper.min.css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import "swiper/css/free-mode"


//microcmsの日時ずれを解消
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";


//fontswesome
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronRight, faPhone,faPlus,faStar } from "@fortawesome/free-solid-svg-icons"
import { faEnvelope,faUser } from "@fortawesome/free-regular-svg-icons"
import { faLine, faInstagram } from "@fortawesome/free-brands-svg-icons"

//bootstrap
//import Accordion from 'react-bootstrap/Accordion';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Accordion } from 'react-bootstrap';



import Layout from "../components/layout"
import Seo from "../components/seo"
import Loader from "../components/loader"
import SwiperLoop from "../components/swiperloop"
import Worries from "../components/worries"
import * as style from "../styles/index.module.scss"  
import { microcmsImage } from "../utils/microcmsImage"



dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.tz.setDefault("Asia/Tokyo");

const faqList = [
    {
        key: "1",
        q: "外構・庭のデザインから施工までお願いできますか？",
        a: "はい、すべてお任せください。 ヒアリング → デザイン提案（パース・図面） → お見積もり → 施工 → アフターメンテナンスまで、一貫して対応しております。 お客様のご予算や好みに合わせて柔軟にプランをご提案します。"
    },
    {
        key: "2",
        q: "対応エリアはどこまでですか？",
        a: "主に山梨県全域に対応しております。 甲府市、富士吉田市、都留市、山梨市、大月市、韮崎市、南アルプス市、北杜市、甲斐市、笛吹市、上野原市、甲州市、中央市、市川三郷町、早川町、身延町、南部町、富士川町、昭和町、西桂町、道志村、忍野村、山中湖村、鳴沢村、富士河口湖町。<br/>上記以外の地域につきましても、柔軟に対応いたしますのでお気軽にご相談ください。"
    },
    {
        key: "3",
        q: "見積もりは無料ですか？",
        a: "はい、完全無料です！ 現地調査とお見積もりは一切費用をいただきません。 庭の写真や図面だけでの簡易見積もりも可能ですので、まずはお気軽にご相談ください。 「予算がどれくらいかかるか知りたい」という方も大歓迎です。"
    },
    {
        key: "4",
        q: "外構工事はどれくらいかかりますか？",
        a: "土地の広さやエクステリア商品の有無等お客様のご要望に応じて価格が変わりますので、まずはお気軽にご相談ください。詳細なお見積りをお作りします。"
    }
];
const uspList = [
    { title: "施工実績", text: "職人歴14年累計200件以上工事実績。『世代を超えて家族の笑顔が続く住まいに』をモットーに、豊富な知識と高品質でリピート多数。" },
    { title: "適正価格×高品質施工", text: "設計から施工まで自社で対応。無駄な中間コストを抑えながら代表自ら現場を管理し品質をチェック。" },
    { title: "エクステリアプランナー", text: "現場を知る代表だからできる提案。使いやすさ、生活導線、メンテナンス性まで考慮。世代を超えて家族が笑顔でいつづけられる為に。" },
    { title: "イレギュラー対応力", text: "出来ない事を考えるのではなく、できる方法を考え美しさと耐久性を両立。" },
    { title: "地域密着の安心対応", text: "一件一件丁寧に施工、施工後も安心してお付き合い可能。施工前にはご近隣の方へのご挨拶へ伺います。" },
    { title: "外構+メンテナンスのトータル対応", text: "外構工事だけでなく、住まい全体を綺麗に保つお手伝いが可能。" },
];

const Index = (props) => {
    const location = useLocation()
    const rootPath = `${__PATH_PREFIX__}/`
    const isRootPath = location.pathname === rootPath
    const singleBlog = [];
    
    return (
        
        <Layout>
            
            <Seo title="山梨の外構・エクステリア工事｜株式会社エイトカンパニー" description="山梨県の外構・エクステリア専門店、株式会社エイトカンパニー。新築外構やお庭のリフォーム、外壁洗浄まで承ります。お見積りは無料です。" />
            {/* <Loader /> */}
            <div className={style.main}>


                <section className={style.mainVisual}>
                    <div className={style.txtWrap}>
                        <h1 className={style.txtArea}>
                            <span>世代を超えて<br/>家族の笑顔が続く外構に</span>
                            山梨の外構・エクステリア専門店
                        </h1>                    </div>
                </section>


                
                <section className={style.news}>
                    <div className={style.contentWrap}>
                        <div className={style.subTitleWrap}>
                            <div className={style.subTitle}>
                                <div className={style.ten}>NEWS</div>
                                <div className={style.tjp}>お知らせ&施工事例</div>
                            </div>
                            
                            <Link to="/articles/" className={style.moreButton}>
                                <span>VIEW MORE</span>
                                <FontAwesomeIcon icon={faChevronRight} className={style.btnIcon} />
                            </Link>
                        </div>
                    
                    <div className={style.blogArea}>
                        {/* tagをworks、記事数を4つに絞る */}
                        {(() => {
                            const allBlog = [];
                            const showBlogNum = 3;
                            var blogAddNum = 0;
                            
                            for(var i in props.data.allMicrocmsBlog.edges){
                                allBlog.push(props.data.allMicrocmsBlog.edges[i])
                                blogAddNum +=1
                                if(blogAddNum > showBlogNum){ break }
                                singleBlog.push(allBlog[i])
                            }
                        })()}             
                        {
                            singleBlog.map((novel, index) =>(
                                <Link to={`/blog/${novel.node.blogId}`} key={index}>
                                    <div className={style.blogCard}>                            
                                        <div className={style.blogImgWrapper}><div className={style.blogImgContent}><img loading="lazy" decoding="async" src={microcmsImage(novel.node.thumbnail.url, 600)} alt={novel.node.title} className={style.cardImg} /></div></div>
                                        <div className={style.blogDate}> {`${dayjs(novel.node.date).tz().format("YYYY年MM月DD日")}`}</div>
                                        {/* <div className={style.blogTags}>{novel.node.tags && novel.node.tags.map((tag) => (<span key={tag.id}>{tag.name}</span>))}</div>   */}
                                        <div className={style.blogTitle}>{novel.node.title}</div>
                                    </div>
                                    <div className={style.blogButton}><FontAwesomeIcon icon={faChevronRight} title="もっと見る" /></div>
                                </Link>
                            ))
                        }

                    </div>
                    
                </div></section>
                

                <section className={style.secondOpinion}>
                    <Link to="/secondopinion/" className={style.soBanner}>
                        <span className={style.soNew}>NEW</span>
                        <div className={style.soImg}>
                            <StaticImage src="../images/bnr1.jpg" alt="外構セカンドオピニオン" className={style.soImgInner} objectFit="cover"/>
                        </div>
                        <div className={style.soBody}>
                            <div className={style.soEn}>SECOND OPINION SERVICE</div>
                            <div className={style.soTitle}>
                                ハウスメーカー等で<br />外構をご検討中の皆様へ
                            </div>
                            <span className={style.soButton}>
                                セカンドオピニオンページへ
                                <FontAwesomeIcon icon={faChevronRight} className={style.soIcon} />
                            </span>
                        </div>
                    </Link>
                </section>

              
                <section className={style.featuresSection}>
                    <div className={style.uspBand}>
                        <div className={style.uspMedia}>
                            <div className={style.uspImgMain}>
                                <StaticImage src="../images/about-2.jpg" alt="外構工事の施工風景" />
                            </div>
                            <div className={style.uspImgSub}>
                                <StaticImage src="../images/about-1.jpg" alt="笑顔で話すエイトカンパニーのスタッフ" />
                            </div>
                        </div>
                        <div className={style.uspBody}>
                            <ul className={style.uspTitles}>
                                {uspList.map((item) => (
                                    <li key={item.title}>
                                        <div className={style.uspTitle}>
                                            <FontAwesomeIcon icon={faStar} className={style.uspStar} />
                                            {item.title}
                                        </div>
                                        <p className={style.uspText}>{item.text}</p>
                                    </li>
                                ))}
                            </ul>
                            <Link to="/aboutus/" className={style.uspButton}>
                                私たちについて
                                <FontAwesomeIcon icon={faChevronRight} />
                            </Link>
                        </div>
                    </div>
                </section>

                <SwiperLoop />
                
                <Worries />


                <section className={style.aboutServiceSection}>
                    <div className={style.cardContainer}>
                        
                        {/* 事業・サービス紹介 */}
                        <div className={style.infoCard}>
                            <h3 className={style.cardTitle}><span>SERVICE</span>事業・サービス紹介</h3>
                            <p className={style.cardText}>
                                その他お外のことならなんでもご相談ください。
                            </p>
                            <ul className={style.serviceList}>
                                <li>
                                    <StaticImage src="../images/service/p1.jpg" alt="外構・エクステリア工事の施工例" aspectRatio={3 / 2} />
                                    <h4>外構・エクステリア工事</h4>
                                    <p>新築外構、カーポート、フェンス、ウッドデッキなど、設計施工を一式でお受けします。</p>
                                </li>
                                <li>
                                    <StaticImage src="../images/service/p3.jpg" alt="小規模工事の施工例" aspectRatio={3 / 2} />
                                    <h4>小規模工事・部分工事</h4>
                                    <p>カーポートだけ、ブロック積だけ、部分補修だけの小さな工事もご相談ください。</p>
                                </li>
                                <li>
                                    <StaticImage src="../images/service/p5.jpg" alt="お庭の管理の様子" aspectRatio={3 / 2} />
                                    <h4>お庭の管理・外構洗浄</h4>
                                    <p>植木の剪定や草刈り、外壁や窓ガラスの洗浄まで、外まわりをきれいに保ちます。</p>
                                </li>
                            </ul>
                            <Link to="/service/" className={style.cardButton}>
                                <span>SERVICE</span>
                                <FontAwesomeIcon icon={faChevronRight} className={style.btnIcon} />
                            </Link>
                        </div>

                    </div>
                </section>


                <section className={style.faqSection}>
                    <div className={style.inner_faq}>
                        <div className={style.subTitle}>
                            <div className={style.ten}>FAQ</div>
                            <div className={style.tjp}>よくある質問</div>
                        </div>
                        <Accordion>
                            {faqList.map((item) => (
                                <Accordion.Item key={item.key} className={style.item_faq} eventKey={item.key}>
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
                

               

                

                

                

                

                


                

            </div>{/* </main> */}
        </Layout>
    )
}

export default Index

export const query = graphql` 
    query MyQuery {
        allMicrocmsBlog(sort: { createdAt: DESC }) {
            edges {
                node {
                    date
                    blogId
                    content
                    title
                    tags {
                        id
                        name
                    }
                    thumbnail {
                        url
                    }
                }   
            }
        }
    }
  `  