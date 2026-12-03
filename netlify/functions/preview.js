// microCMSの下書きをサーバー側で取得する（APIキーをブラウザに渡さないため）
const ID_PATTERN = /^[A-Za-z0-9_-]+$/

exports.handler = async event => {
  const { contentId, previewKey } = event.queryStringParameters || {}
  const respond = (statusCode, body) => ({
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
    body: JSON.stringify(body),
  })

  if (!ID_PATTERN.test(contentId || "") || !ID_PATTERN.test(previewKey || "")) {
    return respond(400, { message: "Bad Request" })
  }

  const { MICROCMS_SERVICE_ID, MICROCMS_API_KEY } = process.env
  if (!MICROCMS_SERVICE_ID || !MICROCMS_API_KEY) {
    return respond(500, { message: "Server is not configured" })
  }

  try {
    const res = await fetch(
      `https://${MICROCMS_SERVICE_ID}.microcms.io/api/v1/blog/${contentId}?draftKey=${previewKey}`,
      { headers: { "X-MICROCMS-API-KEY": MICROCMS_API_KEY } }
    )
    if (!res.ok) return respond(res.status, { message: "Not Found" })
    return respond(200, await res.json())
  } catch (error) {
    return respond(502, { message: "Failed to fetch preview" })
  }
}
