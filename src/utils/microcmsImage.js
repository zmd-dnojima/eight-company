// microCMSの画像を、表示するときに変換・縮小して受け取る(元の画像は変わらない)
// HEICはブラウザで表示できないのでJPEGにする。PNG/GIFは透過やアニメが消えないよう形式を保つ
const HOST = "https://images.microcms-assets.io/"

export const microcmsImage = (url, width) => {
    if (!url || !url.startsWith(HOST)) return url

    const u = new URL(url)
    const path = u.pathname.toLowerCase()
    if (path.endsWith(".svg") || path.endsWith(".gif")) return url

    if (/\.(heic|heif|jpe?g)$/.test(path)) u.searchParams.set("fm", "jpg")

    // 指定済みの幅が小さければそのまま。fit=max で元より大きくは引き伸ばさない
    const current = Number(u.searchParams.get("w"))
    if (!current || current > width) {
        // 高さの指定が残ると縦横比が崩れるので外す
        u.searchParams.delete("h")
        u.searchParams.set("w", String(width))
        u.searchParams.set("fit", "max")
    }
    return u.toString()
}

// 本文(HTML)に貼られた画像も同じように変換する
export const microcmsContent = (html, width = 1200) =>
    (html || "")
        // 本文の画像は近くまでスクロールしてから読み込む
        .replace(/<img\b(?![^>]*\sloading=)/gi, '<img loading="lazy" decoding="async"')
        .replace(
        /(<img\b[^>]*?\ssrc=")([^"]+)(")/gi,
        (match, head, src, tail) =>
            head + microcmsImage(src.replace(/&amp;/g, "&"), width).replace(/&/g, "&amp;") + tail
    )
