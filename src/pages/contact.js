import * as React from "react"
import Layout from "../components/layout"
import Breadcrumb from "../components/breadcrumb"
import Seo from "../components/seo"
import {HashLink} from 'react-router-hash-link'
import DummyForm from "../components/dummyForm"
import * as style from "../styles/common.module.scss"

const Contact = () => {
    return (
        <Layout hideContact={true}>
            <Seo title="お問い合わせ｜株式会社エイトカンパニー" description="株式会社エイトカンパニーへのお問い合わせページです。外構・エクステリア工事や外壁洗浄のご相談、お見積りを承ります。" />
            <div className={style.subHeader}>
                <h1>お問い合わせ</h1>
            </div>
            <Breadcrumb items={[{ label: "お問い合わせ" }]} />
            <DummyForm/>
            
        </Layout>
    )
}

export default Contact