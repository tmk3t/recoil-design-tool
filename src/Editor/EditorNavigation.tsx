
import React, { useRef} from 'react'
import {useRecoilState, useRecoilValue, useSetRecoilState} from 'recoil'

import { fileState} from './fileState'

import {dialogState} from '../Viewer/Viewer'

import { elementsTextSelector } from '../Element/elementSelector'
// type Monaco = typeof monaco
import  * as monaco from 'monaco-editor'

type Props = {
    filename: string
    editorRef: React.MutableRefObject<monaco.editor.IStandaloneCodeEditor | null>
}
export default function EditorNavigation({filename, editorRef}: Props) {
    const [file, setFile] = useRecoilState(fileState(filename))
    const elementTexts = useRecoilValue(elementsTextSelector)
    const rendered = `
graph TD
A[Christmas] -->|Get money| B(Go shopping)
`


    const setIsOpen = useSetRecoilState(dialogState)
  function onEdit() {
      console.log('elementTexts:', elementTexts);
        if (!editorRef || !editorRef.current) return
        const editor = editorRef.current
        const model = editor.getModel()
      if (!model) return

        const endLineCount = model.getLineCount()
        const endLineColumnCount = model.getLineMaxColumn(endLineCount)

        if (!elementTexts) return
        editor.executeEdits('', [
            {
                range: new monaco.Range(endLineCount, endLineColumnCount, endLineCount, endLineColumnCount),
                text: elementTexts.filter(e => e).map(e => e).join(""),
                // text: [elementTexts, `\n`].join(''),
            },
        ])
    }
    return (
        <>
            <div className="flex flex-row">
                <button onClick={onEdit}>Execute</button>
                <button onClick={() => setFile({...file, value: rendered})} className="bg-black">
                    Render
                </button>
                <button onClick={() => setIsOpen(true)} className="bg-black">
                    Preview
                </button>
            </div>
        </>
    )
}
