import { useEffect } from "react"

// マウスホイール・トラックパッドのスクロールを、少し遅れて追いかける(ディレイ)動きにする。
//   factor: スクロール量の倍率 / ease: 追従の強さ(小さいほどゆっくり)
// タッチ操作・キーボード・スクロールバー・ページ内リンクは、ふつうの動きのまま
export const useSlowScroll = (factor = 0.8, ease = 0.1) => {
    useEffect(() => {
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

        let target = window.scrollY
        let current = window.scrollY
        let lastSet = window.scrollY
        let frame

        const maxScroll = () => Math.max(document.documentElement.scrollHeight - window.innerHeight, 0)

        // 自分以外の操作で動いていたら、その位置から数え直す(1.5px までは丸めとみなす)
        const sync = () => {
            if (Math.abs(window.scrollY - lastSet) > 1.5) {
                target = current = lastSet = window.scrollY
            }
        }

        // メニューや入力欄など、中だけでスクロールできる要素の上ではそのままにする
        const inScrollable = el => {
            for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
                if (el.scrollHeight > el.clientHeight && /(auto|scroll)/.test(getComputedStyle(el).overflowY)) return true
            }
            return false
        }

        const onWheel = e => {
            if (e.ctrlKey || e.defaultPrevented || inScrollable(e.target)) return
            e.preventDefault()
            sync()
            const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1
            target = Math.min(Math.max(target + e.deltaY * unit * factor, 0), maxScroll())
        }

        const tick = () => {
            sync()
            const diff = target - current
            if (diff !== 0) {
                // 1px 未満の移動は丸められて止まるので、残りわずかなら目的地へ合わせる
                current = Math.abs(diff) > 1 ? current + diff * ease : target
                window.scrollTo(0, current)
                lastSet = window.scrollY
            }
            frame = requestAnimationFrame(tick)
        }

        window.addEventListener("wheel", onWheel, { passive: false })
        frame = requestAnimationFrame(tick)
        return () => {
            window.removeEventListener("wheel", onWheel)
            cancelAnimationFrame(frame)
        }
    }, [factor, ease])
}
