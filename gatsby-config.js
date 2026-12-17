// require("dotenv").config({
//   path: `.env.${process.env.NODE_ENV}`,
//  })
// const env = process.env.NODE_ENV || 'development';
// require('dotenv').config({path: `./.env.${env}`}); 

require("dotenv").config({
  path: `.env.${process.env.NODE_ENV || 'development'}`,
})

module.exports = {
  // gatsby develop でも下書きプレビューを動かす（本番は Netlify Functions）
  developMiddleware: app => {
    const { handler } = require("./netlify/functions/preview")
    app.get("/.netlify/functions/preview", async (req, res) => {
      const result = await handler({ queryStringParameters: req.query })
      res.status(result.statusCode).set(result.headers).send(result.body)
    })
  },
  // サーバー(Netlify)の表示に合わせて、URLの末尾は「/」ありに統一
  trailingSlash: "always",
  siteMetadata: {
    defaultTitle: `株式会社エイトカンパニー`,
    defaultDescription: `山梨県の外構・エクステリア工事を承っている専門会社です`,
    siteUrl: "https://eight-company.com/",
  },
  plugins: [
    `gatsby-plugin-sass`, 
    `gatsby-plugin-react-helmet`,
    `gatsby-plugin-image`,
    {
      resolve: `gatsby-plugin-sitemap`,
      options: {
        // 送信完了と下書きプレビューは検索に載せない
        excludes: [`/thankyou`, `/thankyou/`, `/single-blog-preview`, `/single-blog-preview/`],
      },
    },
    `gatsby-plugin-netlify`,
    `react-router-dom`,
    `react-router-hash-link`,
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [`gatsby-remark-autolink-headers`],
      },
    },
    {
      resolve: `gatsby-plugin-robots-txt`,
      options: {
        host: `https://eight-company.com/`,  //変更
        sitemap: `https://eight-company.com/sitemap-index.xml`, //変更
        policy: [{ userAgent: `*`, allow: `/` }]
      }
    },
    {
      resolve: `gatsby-plugin-canonical-urls`,
      options: {
        siteUrl: `https://eight-company.com/`, //変更
        stripQueryString: true,
      },
    },
    
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `株式会社エイトカンパニー`,
        short_name: `エイトカンパニー`,
        start_url: `/`,
        background_color: `#663399`,
        // theme_color: `#663399`,
        display: `minimal-ui`,
        icon: `src/images/favicon.svg`, // This path is relative to the root of the site.
      },
    },
    {
      resolve: 'gatsby-source-microcms',
      options: {
        apiKey: process.env.MICROCMS_API_KEY,
        serviceId: process.env.MICROCMS_SERVICE_ID,
        apis: [
          {
            endpoint: 'blog', // microCMSで作ったエンドポイント名
          },
          {
            endpoint: 'tags', // microCMSで作ったエンドポイント名
          },
        ],
      },
    },
    // GA4は本番(Netlifyの CONTEXT が production)のビルドだけで有効にする。
    // テスト環境(branch-deploy / deploy-preview)の訪問を記録しないため。
    ...(process.env.CONTEXT === "production"
      ? [
          {
            resolve: `gatsby-plugin-google-gtag`,
            options: {
              trackingIds: [`G-DWCEZEFEL0`],
              pluginConfig: {
                head: true,
                // Setting this parameter is also optional
                respectDNT: true,
              },
            },
          },
        ]
      : []),

    // this (optional) plugin enables Progressive Web App + Offline functionality
    // To learn more, visit: https://gatsby.dev/offline
    // `gatsby-plugin-offline`,
  ],
}
