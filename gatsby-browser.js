// Font Awesome の CSS を最初から読み込む(読み込み前にアイコンが大きく表示されるのを防ぐ)
import { config } from "@fortawesome/fontawesome-svg-core"
import "@fortawesome/fontawesome-svg-core/styles.css"

config.autoAddCss = false

// 電話とLINEのリンクが押されたら、GA4にイベントを送る(サイト全体のリンクを1か所で見る)。
// GA4は本番のビルドだけで有効なので、テスト環境では window.gtag が無く、何も送らない。
// お問い合わせ完了(cv)とは別のイベントで、成果(キーイベント)にはしない。
export const onClientEntry = () => {
  document.addEventListener(
    "click",
    (event) => {
      const link = event.target.closest && event.target.closest("a[href]")
      if (!link || typeof window.gtag !== "function") return
      const href = link.getAttribute("href") || ""
      let name = null
      if (href.startsWith("tel:")) name = "tel_click"
      else if (href.includes("lin.ee/")) name = "line_click"
      if (!name) return
      window.gtag("event", name, { link_url: href, transport_type: "beacon" })
    },
    true
  )
}
