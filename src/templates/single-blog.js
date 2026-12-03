import * as React from "react"
import { useState, useEffect } from "react"
import { Link, graphql } from "gatsby" 
import { GatsbyImage } from "gatsby-plugin-image"
import Layout from "../components/layout"
import Breadcrumb from "../components/breadcrumb"
import Seo from "../components/seo"
import * as style from "../styles/single.module.scss"

import { useLocation } from "@reach/router"
import Share from "../components/share"
import { microcmsImage, microcmsContent } from "../utils/microcmsImage"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faChevronRight } from "@fortawesome/free-solid-svg-icons"
import dayjs from "dayjs"
import utc from "dayjs/plugin/utc"
import timezone from "dayjs/plugin/timezone"

dayjs.extend(utc)
dayjs.extend(timezone)

 
// 説明文は本文の冒頭を使う。本文が無い記事はタイトル
const excerpt = ({ content, title }) => {
    const text = (content || "")
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/\s+/g, " ")
        .trim()
    if (!text) return title
    return text.length > 100 ? `${text.slice(0, 100)}…` : text
}

const SingleBlog = (props) => {   
    //const tagsString = props.data.microcmsArticles.category[0].name
    const siteUrl = useLocation().href;
    const slug = useLocation().search;

    // ==========================================================================
    // 【プレビュー用の処理追加】
    // ==========================================================================
    // 1. 最初はGatsbyがビルドしたデータを初期値にする
    const [blog, setBlog] = useState(props.data.microcmsBlog)

    useEffect(() => {
        if (typeof window === "undefined") return;

        // 1. URLのパラメータ（?previewKey=xxxx）を取得
        const searchParams = new URLSearchParams(window.location.search)
        const previewKey = searchParams.get("previewKey")

        // 💡【修正】URLのパス（/blog/j41-ie5skyfs）から、直接記事のIDを引っこ抜く
        // window.location.pathname は「/blog/j41-ie5skyfs」を返します
        const pathSegments = window.location.pathname.split('/')
        const actualBlogId = pathSegments.filter(Boolean).pop() || blog?.blogId;

        // previewKey と 記事のID が両方揃っている場合だけ実行
        if (previewKey && actualBlogId) {
            const params = new URLSearchParams({ contentId: actualBlogId, previewKey })
            fetch(`/.netlify/functions/preview?${params}`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error(`サーバーエラー: ステータスコード ${res.status}`);
                }
                return res.json();
            })
            .then((data) => {
                setBlog(data) // 画面を書き換える
            })
            .catch((err) => console.error("エラーが発生しました:", err))
        }
    }, [blog?.blogId])
    // ==========================================================================

    // 前の記事(古い)と次の記事(新しい)。並びはお知らせ一覧と同じ
    const posts = props.data.allMicrocmsBlog.edges.map(edge => edge.node)
    const index = posts.findIndex(post => post.blogId === props.data.microcmsBlog.blogId)
    const neighbors = [
        { label: "前の記事", post: posts[index + 1] },
        { label: "次の記事", post: posts[index - 1] },
    ]

    // もしデータがない場合の安全対策
    if (!blog) return null;

    return(
      <Layout>
            <Seo title={`${props.data.microcmsBlog.title}｜株式会社エイトカンパニー`} description={excerpt(props.data.microcmsBlog)} /> 
            <div className={style.subHeader}>
                
            </div>
            <Breadcrumb items={[{ label: "お知らせ＆施工事例一覧", to: "/articles/" }, { label: props.data.microcmsBlog.title }]} />
            <div className={style.singlePage}>
                <div className={style.subContent}>
                    {/* タイトル〜サムネイルはグレー背景 */}
                    <div className={style.articleHead}>
                    <h1 className={style.title}>{props.data.microcmsBlog.title}</h1>   
                    <div className={style.blogDate}>{`${props.data.microcmsBlog.date.substring(0, props.data.microcmsBlog.date.indexOf("T"))}`}</div>
                    {props.data.microcmsBlog.thumbnail && (
                        <div className={style.thumbnail}>
                            <img src={microcmsImage(props.data.microcmsBlog.thumbnail.url, 1600)} alt={props.data.microcmsBlog.title} />
                        </div>
                    )}
                    </div>
                    <div className={style.contentInner} dangerouslySetInnerHTML={{ __html: microcmsContent(props.data.microcmsBlog.content) }} />  
                    <nav className={style.postNav}>
                        {neighbors.map(({ label, post }) => post ? (
                            <Link key={label} to={`/blog/${post.blogId}/`} className={style.postNavItem}>
                                <span className={style.postNavLabel}>{label}</span>
                                {/* お知らせ一覧と同じカード */}
                                <div className={style.postNavCard}>
                                    {post.thumbnail && (
                                        <div className={style.postNavImage}>
                                            <img loading="lazy" decoding="async" src={microcmsImage(post.thumbnail.url, 600)} alt={post.title} />
                                        </div>
                                    )}
                                    <div className={style.postNavDate}>{dayjs(post.date).tz("Asia/Tokyo").format("YYYY年MM月DD日")}</div>
                                    <div className={style.postNavTitle}>{post.title}</div>
                                </div>
                            </Link>
                        ) : <div key={label} />)}
                    </nav>
                    <Link to="/articles/" className={style.backLink}>
                        <span>戻る</span><FontAwesomeIcon icon={faChevronRight} className={style.backIcon} />
                    </Link>
                </div>
            </div>
        </Layout>                    
    )
}

export default SingleBlog
   
export const query = graphql` 
    query($id: String!) {
        allMicrocmsBlog(sort: { fields: [createdAt], order: DESC }) {
            edges {
                node {
                    blogId
                    date
                    title
                    thumbnail { url }
                }
            }
        }
        microcmsBlog(id: { eq: $id }) {
            date
            blogId
            content
            title
            tags {
                name
            }
            thumbnail {
                url
            }
        }
    }
  `    

