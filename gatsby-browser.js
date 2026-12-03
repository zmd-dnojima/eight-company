// Font Awesome の CSS を最初から読み込む(読み込み前にアイコンが大きく表示されるのを防ぐ)
import { config } from "@fortawesome/fontawesome-svg-core"
import "@fortawesome/fontawesome-svg-core/styles.css"

config.autoAddCss = false
