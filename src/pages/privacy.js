import * as React from "react"
import { Link } from "gatsby"
import Layout from "../components/layout"
import Breadcrumb from "../components/breadcrumb"
import Seo from "../components/seo"
import * as style from "../styles/common.module.scss"
import * as privacy from "../styles/privacy.module.scss"

const Privacy = () => {
    return (
        <Layout>
            <Seo title="プライバシーポリシー｜株式会社エイトカンパニー" description="株式会社エイトカンパニーの個人情報とアクセス情報の取り扱いについて。" />
            <div className={style.main}>
                <div className={style.subHeader}>
                    <h1>プライバシーポリシー</h1>
                </div>
                <Breadcrumb items={[{ label: "プライバシーポリシー" }]} />
                <div className={style.contentWrap}>
                    <div className={privacy.privacy}>
                        <p className={privacy.lead}>
                            株式会社エイトカンパニー（以下、当社）は、当社ウェブサイト（https://eight-company.com）で取得する個人情報とアクセス情報を、次のとおり取り扱います。
                        </p>

                        <h2>1. 取得する情報</h2>
                        <ul>
                            <li>お問い合わせフォームに入力いただく、お名前、メールアドレス、電話番号、ご用件</li>
                            <li>サイトの閲覧に関する情報（閲覧したページ、使用している端末やブラウザ、おおまかな地域など）</li>
                        </ul>

                        <h2>2. 利用目的</h2>
                        <ul>
                            <li>お問い合わせへのご返信、ご連絡のため</li>
                            <li>サイトの改善、利用状況の把握のため</li>
                        </ul>

                        <h2>3. アクセス解析ツールについて</h2>
                        <p>
                            当社は、サイトの利用状況を把握するため、Google LLCが提供する「Googleアナリティクス」を利用しています。Googleアナリティクスは、Cookieを使って、閲覧に関する情報を収集します。この情報は、個人を特定するものではありません。ブラウザの「トラッキング拒否（Do Not Track）」の設定が有効な場合、当社のサイトは、アクセスの記録を送りません。Cookieは、ブラウザの設定で、無効にできます。無効にした場合、サイトの一部の機能が、使えないことがあります。データの扱いは、Googleのプライバシーポリシーに従います。
                        </p>

                        <h2>4. 第三者への提供</h2>
                        <p>法令に基づく場合を除き、ご本人の同意なく、個人情報を第三者に提供しません。</p>

                        <h2>5. 外部サービスの利用</h2>
                        <p>
                            お問い合わせフォームは、外部のフォームサービスを使って、送信を受け付けています。入力された内容は、当社への送信のために、そのサービスで、処理されます。
                        </p>

                        <h2>6. 個人情報の開示・訂正・削除</h2>
                        <p>ご本人からの、開示、訂正、削除のご希望は、下記の窓口で、受け付けます。</p>

                        <h2>7. お問い合わせ窓口</h2>
                        <p className={privacy.contact}>
                            株式会社エイトカンパニー<br />
                            電話：0551-30-9062（受付時間 8:30〜17:30）<br />
                            お問い合わせフォーム：<Link to="/contact/">https://eight-company.com/contact/</Link>
                        </p>

                        <h2>8. 改定</h2>
                        <p>本ポリシーは、必要に応じて、改定します。</p>

                        <p className={privacy.date}>制定日：2026年12月18日</p>
                    </div>
                    <div className={style.topButton}><Link to="../">トップページへ戻る</Link></div>
                </div>
            </div>
        </Layout>
    )
}

export default Privacy
