import MonacoEditor from "@monaco-editor/react"
import React from "react"
import { useRecoilState, useRecoilValue } from "recoil"
import { sectionLayoutState } from "../ui/SectionLayout"
import { fileState } from "./editorState"


export default function EditorElement({ name }: { name: string }) {
        const layout = useRecoilValue(sectionLayoutState)
    const [file, setFile] = useRecoilState(fileState(name))
    const handleChange = (value?: string) => {
        if (!value) return
        setFile({...file, value})
    }
    const rendered = `graph TD
    A[Christmas] -->|Get money| B(Go shopping)`
    return (
        <>
            <button onClick={() => setFile({...file, value:rendered})} className="bg-black" >Render</button>
            <MonacoEditor
                height={layout.editor.height}
                theme="vs-dark"
                defaultLanguage="typescript"
                value={file.value}
                onChange={handleChange}
            />
        </>
    )
}
