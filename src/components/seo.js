import * as React from "react"
import { Helmet } from "react-helmet"
import { useLocation } from "@reach/router"
import { useStaticQuery, graphql } from "gatsby"
import socialCard from "../images/social-card.png"

// 検索エンジン向けの会社情報。フッターの表記と揃える
const COMPANY = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "株式会社エイトカンパニー",
    url: "https://eight-company.com/",
    telephone: "+81-551-30-9062",
    faxNumber: "+81-551-30-9063",
    address: {
        "@type": "PostalAddress",
        postalCode: "400-0104",
        addressRegion: "山梨県",
        addressLocality: "甲斐市",
        streetAddress: "龍地556-1",
        addressCountry: "JP",
    },
    areaServed: "山梨県",
    sameAs: ["https://www.instagram.com/eight.company8"],
}

const SEO = ({ title, description, noindex }) => {
    const { pathname } = useLocation()
    const { site } = useStaticQuery(query)
    const {
        defaultTitle,
        defaultDescription,
        siteUrl,
    } = site.siteMetadata
    const pageUrl = new URL(pathname.replace(/\/?$/, "/"), siteUrl).href
    const seo = {
        title: title || defaultTitle,
        description: description || defaultDescription,
        // LINEなどは https から始まるURLでないと画像を読めない
        image: new URL(socialCard, siteUrl).href,
        url: pageUrl,
        canonical: pageUrl
    }
    return (
        <Helmet>
            <html lang="ja" />
            <meta name="viewport" content="initial-scale=1.0, width=device-width" /> 
            <meta charSet="utf-8" />

            <title>{title}</title>
            {noindex && <meta name="robots" content="noindex" />}
            <meta name="description" content={description} />
            <meta name="image" content={seo.image} />
            <link rel="canonical" href={seo.canonical} />

            {seo.title && <meta property="og:title" content={seo.title} />}
            {seo.description && <meta property="og:description" content={seo.description} />}
            {seo.url && <meta property="og:url" content={seo.url} />}
            <meta property="og:image" content={seo.image} />
            <meta property="og:type" content="website" />
            <meta name="twitter:card" content="summary_large_image" />

            {pathname === "/" && (
                <script type="application/ld+json">
                    {JSON.stringify({ ...COMPANY, description: seo.description, image: seo.image })}
                </script>
            )}
        </Helmet>
    )
}

export default SEO

const query = graphql`
  query SEO {
    site {
      siteMetadata {
        defaultTitle
        defaultDescription
        siteUrl
      }
    }
  }
`