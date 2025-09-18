"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, Download, Palette, Type } from "lucide-react"

export default function TextEditor() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  // Send HTML to backend
  const sendToBackend = async () => {
    const editorContent = editorRef.current?.innerHTML || ""
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title || "Untitled Document"}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            line-height: 1.6;
        }
        .document-title {
            font-size: 2em;
            font-weight: bold;
            margin-bottom: 10px;
            color: #333;
        }
        .document-description {
            font-size: 1.1em;
            color: #666;
            margin-bottom: 20px;
            font-style: italic;
        }
        .document-content {
            margin-top: 20px;
        }
        .news-footer {
            position: fixed;
            left: 0;
            bottom: 0;
            width: 100%;
            background: #222;
            color: #fff;
            font-size: 1.2em;
            padding: 10px 0;
            text-align: center;
            z-index: 9999;
        }
            .news-header {
            margin-top:90%;
            width: 100%;
            background: #a10000ff;
            color: #ffffffff;
    </style>
</head>
<body>
    <div class="news-header">
    ${title ? `<h1 class="document-title">${title}</h1>` : ""}
    ${description ? `<p class="document-description">${description}</p>` : ""}
    <div class="document-content">
        ${editorContent}
    </div>
    <div class="news-footer">
        ${editorContent}
    </div>
    </div>
</body>
</html>`

    await fetch("/api/save-html", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ html: htmlContent }),
    })
  }
  const [selectedColor, setSelectedColor] = useState("#000000")
  const [selectedFontSize, setSelectedFontSize] = useState("16")
  const editorRef = useRef<HTMLDivElement>(null)

  const colors = [
    "#FFFFFF",
    "#000000",
    "#FF0000",
    "#00FF00",
    "#0000FF",
    "#FFFF00",
    "#FF00FF",
    "#00FFFF",
    "#FFA500",
    "#800080",
    "#008000",
    "#FFC0CB",
    "#A52A2A",
    "#808080",
    "#000080",
    "#800000",
  ]

  const fontSizes = ["12", "14", "16", "18", "20", "24", "28", "32", "36", "48"]

  const executeCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value)
    editorRef.current?.focus()
  }

  const applyColor = (color: string) => {
    setSelectedColor(color)
    executeCommand("foreColor", color)
  }

  const applyFontSize = (size: string) => {
    setSelectedFontSize(size)
    executeCommand("fontSize", "14") //هاي اول شي خط
    const selection = window.getSelection()
    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0)
      const span = document.createElement("span")
      span.style.fontSize = `${size}px`
      try {
        range.surroundContents(span)
      } catch (e) {
        span.appendChild(range.extractContents())
        range.insertNode(span)
      }
    }
  }

  const exportAsHTML = () => {
    const editorContent = editorRef.current?.innerHTML || ""

    const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title || "Untitled Document"}</title>
    <style>
      body { font-family: Arial, sans-serif; width: 100%; height: 100vh; margin: 0; padding: 0px; line-height: 1.6; }
      .document-title { font-size: 2em; font-weight: bold; margin-bottom: 10px; color: #333; text-align: center; }
      .document-description { font-size: 1.1em; color: #666; margin-bottom: 20px; font-style: italic; text-align: center; }
      .document-content { margin-top: 20px; text-align: center; }
      .news-header { position: fixed; left: 0; top: 90%; width: 100%; height: 100vh; background: #a10000ff; color: #ffffffff; text-align: center; }
      /* Font size optimization for rich text */
      .document-content span[style*="font-size"] {
      font-size: inherit !important;
      }
    </style>
    </head>
    <body>
    <div class="news-header">
    ${title ? `<h1 class="document-title">${title}</h1>` : ""}
    ${description ? `<p class="document-description">${description}</p>` : ""}
    <div class="document-content">${editorContent}</div>
    </div>
    </body>
    </html>`

    const blob = new Blob([htmlContent], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${title || "document"}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-background ">
          <header className="bg-white w-[80vw] shadow-md rounded-b-2xl p-0 m-0">
  <div
    className="w-full px-6 py-4 flex items-center justify-between rounded-b-xl focus-within:outline-0"
    style={{ backgroundColor: "#253a7d" }}
  >
    {/* User Box */}
    <div className="flex items-center gap-2 bg-white p-5 mr-3 rounded-lg w-[200px] h-[45px]">
      <img
        src="./assets/icons/user.svg"
        alt="user"
        className="rounded-full w-12 h-12 p-2"
      />
      <h3 className="text-gray-800 font-semibold">Admin</h3>
    </div>

    {/* Nav Section */}
    <nav className="flex items-center">
      <h1 className="text-white font-bold text-lg">Text Writor</h1>
    </nav>
  </div>
</header>
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Rich Text Editor</CardTitle>
          </CardHeader>
            <CardContent className="space-y-6">
            <Separator />

            {/* Formatting Toolbar */}
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2 items-center">
              {/* Text Formatting */}
              <div className="flex gap-1 border rounded-md p-1">
                <Button variant="ghost" size="sm" onClick={() => executeCommand("bold")} className="h-8 w-8 p-0">
                <Bold className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => executeCommand("italic")} className="h-8 w-8 p-0">
                <Italic className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => executeCommand("underline")} className="h-8 w-8 p-0">
                <Underline className="h-4 w-4" />
                </Button>
              </div>

              {/* Alignment */}
              <div className="flex gap-1 border rounded-md p-1">
                <Button
                variant="ghost"
                size="sm"
                onClick={() => executeCommand("justifyLeft")}
                className="h-8 w-8 p-0"
                >
                <AlignLeft className="h-4 w-4" />
                </Button>
                <Button
                variant="ghost"
                size="sm"
                onClick={() => executeCommand("justifyCenter")}
                className="h-8 w-8 p-0"
                >
                <AlignCenter className="h-4 w-4" />
                </Button>
                <Button
                variant="ghost"
                size="sm"
                onClick={() => executeCommand("justifyRight")}
                className="h-8 w-8 p-0"
                >
                <AlignRight className="h-4 w-4" />
                </Button>
              </div>

              {/* Font Size */}
              <div className="flex items-center gap-2 border rounded-md p-1">
                <Type className="h-4 w-4" />
                <label htmlFor="font-size-select" className="text-sm font-medium mr-1">Font Size:</label>
                <select
                id="font-size-select"
                value={selectedFontSize}
                onChange={(e) => applyFontSize(e.target.value)}
                className="bg-background text-sm border rounded px-2 py-1 outline-none focus:ring-2 focus:ring-ring"
                >
                {fontSizes.map((size) => (
                  <option key={size} value={size} style={{ fontSize: `${size}px` }}>
                  {size}px
                  </option>
                ))}
                </select>
              </div>
              </div>

              {/* Color Palette */}
              <div className="space-y-2">
              <div className="flex items-center gap-2 ">
                <Palette className="h-4 w-4" />
                <span className="text-sm font-medium">Text Color:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => applyColor(color)}
                  className={`w-8 h-8 rounded border-2  transition-all hover:scale-110 ${
                  selectedColor === color ? "border-gray-400 shadow-md" : "border-gray-200"
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
                ))}
              </div>
              </div>
            </div>

            <Separator />

            {/* Text Editor */}
            <div className="absolute left-0" style={{ bottom: "30%", width: "100%" }}>
              {/* You can add any additional content or controls here if needed */}
            </div>
            <div className="space-y-2">
              <Label>Content</Label>
              <div
              ref={editorRef}
              contentEditable
              className="min-h-[300px] p-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-ring bg-background"
              style={{ fontSize: `${selectedFontSize}px` }}
              suppressContentEditableWarning={true}
              />
            </div>

            {/* Export Button */}
            <div className="flex justify-end">
              <Button onClick={exportAsHTML} className="flex items-center gap-2 text-gray">
              <Download className="h-4 w-4" />
              Export
              </Button>
            </div>
            </CardContent>
        </Card>

        {/* Preview Section */}
        {(title || description) && (
          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
            </CardHeader>
            <CardContent>
              {title && <h1 className="text-2xl font-bold mb-2">{title}</h1>}
              {description && <p className="text-muted-foreground italic mb-4">{description}</p>}
              <div
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: editorRef.current?.innerHTML || "" }}
              />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}