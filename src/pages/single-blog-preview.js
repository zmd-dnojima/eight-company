import * as React from "react"
import { useState, useEffect } from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"
import * as style from "../styles/single.module.scss"
import { Link } from "gatsby"
import { microcmsImage, microcmsContent } from "../utils/microcmsImage"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faChevronRight } from "@fortawesome/free-solid-svg-icons"

const SingleBlogPreview = () => {
    const [blog, setBlog] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (typeof window === "undefined") return;

        // URLから previewKey と contentId を取得する
        const searchParams = new URLSearchParams(window.location.search)
        const previewKey = searchParams.get("previewKey")
        const contentId = searchParams.get("contentId") // 💡ここがポイント

        if (previewKey && contentId) {
            const params = new URLSearchParams({ contentId, previewKey })
            fetch(`/.netlify/functions/preview?${params}`)
            .then((res) => {
                if (!res.ok) throw new Error(`ステータスコード ${res.status}`)
                return res.json()
            })
            .then((data) => {
                setBlog(data)
                setLoading(false)
            })
            .catch((err) => {
                console.error("プレビューデータの取得に失敗しました:", err)
                setLoading(false)
            })
        }
    }, [])

    if (loading) return <Layout><Seo title="プレビュー" description="下書きプレビュー" noindex /><p style={{textAlign: "center", padding: "50px"}}>下書きを読み込んでいます...</p></Layout>;
    if (!blog) return <Layout><Seo title="プレビュー" description="下書きプレビュー" noindex /><p style={{textAlign: "center", padding: "50px"}}>下書きデータが見つかりませんでした。</p></Layout>;

    return (
        <Layout>
            <Seo title={`【プレビュー】${blog.title}`} description={blog.title} noindex /> 
            <div className={style.subHeader}></div>
            <div className={style.singlePage}>
                <div className={style.subContent}>
                    {/* タイトル〜サムネイルはグレー背景 */}
                    <div className={style.articleHead}>
                    <h1 className={style.title}>{blog.title}</h1>   
                    {blog.date && (
                        <div className={style.blogDate}>
                            {`${blog.date.substring(0, blog.date.indexOf("T"))}`}
                        </div>
                    )}
                    {blog.thumbnail && (
                        <div className={style.thumbnail}>
                            <img src={microcmsImage(blog.thumbnail.url, 1600)} alt={blog.title} />
                        </div>
                    )}
                    </div>
                    <div className={style.contentInner} dangerouslySetInnerHTML={{ __html: microcmsContent(blog.content) }} />  
                    <Link to="/articles/" className={style.backLink}>
                        <span>戻る</span><FontAwesomeIcon icon={faChevronRight} className={style.backIcon} />
                    </Link>
                </div>
            </div>
        </Layout>
    )
}

export default SingleBlogPreview