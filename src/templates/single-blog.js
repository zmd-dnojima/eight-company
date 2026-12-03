import * as React from "react"
import { useState, useEffect } from "react"
import { Link, graphql } from "gatsby" 
import { GatsbyImage } from "gatsby-plugin-image"
import Layout from "../components/layout"
import Seo from "../components/seo"
import * as style from "../styles/single.module.scss"

import { useLocation } from "@reach/router"
import Share from "../components/share"

 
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
        const actualBlogId = pathSegments[pathSegments.length - 1] || blog?.blogId;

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

    // もしデータがない場合の安全対策
    if (!blog) return null;

    return(
      <Layout>
            <Seo title={props.data.microcmsBlog.title} description={props.data.microcmsBlog.title} /> 
            <div className={style.subHeader}>
                
            </div>
            {props.data.microcmsBlog.thumbnail && (
            <div className={style.mainThumbnail}>
                {/* CSSでトリミングするので、<img>タグはそのまま */}
                <img src={props.data.microcmsBlog.thumbnail.url} alt={props.data.microcmsBlog.title} />
            </div>
            )}
            <div className={style.singlePage}>
                <div className={style.subContent}>
                    <h1 className={style.title}>{props.data.microcmsBlog.title}</h1>   
                    <div className={style.blogDate}>{`${props.data.microcmsBlog.date.substring(0, props.data.microcmsBlog.date.indexOf("T"))}`}</div>
                    <div className={style.contentInner} dangerouslySetInnerHTML={{ __html: props.data.microcmsBlog.content }} />  
                    <div className={style.backButton}><Link to={"../../articles/"}>新着情報一覧へ</Link></div>
                </div>
            </div>
        </Layout>                    
    )
}

export default SingleBlog
   
export const query = graphql` 
    query($id: String!) {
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

