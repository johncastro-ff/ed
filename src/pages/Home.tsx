import { useEffect, useState } from "react"

export default function Home() {
  const [html, setHtml] = useState<string>("")
  const [error, setError] = useState<string>("")

  useEffect(() => {
    fetch("/homedropdown2.html")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.text()
      })
      .then(setHtml)
      .catch((err: Error) => setError(err.message))
  }, [])

  if (error) {
    return <div style={{ padding: "0", margin: "0" }}>Failed to load home content: {error}</div>
  }

  if (!html) {
    return null
  }

  return (
    <div
      style={{ marginTop: 0, paddingTop: 0 }}
      dangerouslySetInnerHTML={{
        __html: `<style>html, body { margin: 0 !important; padding: 0 !important; }</style>${html}`,
      }}
    />
  )
}
