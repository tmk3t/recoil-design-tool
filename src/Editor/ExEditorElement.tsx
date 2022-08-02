import MonacoEditor, {Monaco, loader} from '@monaco-editor/react'
import React, {useEffect, useRef, useState} from 'react'
import {useRecoilState, useRecoilValue, useSetRecoilState} from 'recoil'

import {filesState, fileState} from './editorState'
import * as monaco from 'monaco-editor'
import {dialogState} from '../Viewer/Viewer'
import {sectionLayoutState} from '../ui/useLayoutState'
import { useEnterKeyPressed } from './useEnterKeyPressed'
// type Monaco = typeof monaco

export default function ExEditorElement({name}: {name: string}) {
    const layout = useRecoilValue(sectionLayoutState)
    const [file, setFile] = useRecoilState(fileState(name))
    const handleChange = (v: string | null) => {
      if (!v) return
      const newValue: string[] = [v]
      // const newValue: string[] = [...file.value, v]
      console.log('newValue:', newValue);
        setFile({...file, value: newValue})
    }
    const rendered = [`
\`\`\`mermaid
graph TD
A[Christmas] -->|Get money| B(Go shopping)
\`\`\`
    `]

  const setIsOpen = useSetRecoilState(dialogState)
  const isEnterKeyPressed = useEnterKeyPressed()
  const handleEnter = (e: KeyboardEvent) => {
    
  }
    return (
        <>
            <div className="flex flex-row ">
                <button onClick={() => setFile({...file, value: rendered})} className="bg-black">
                    Render
                </button>
                <button onClick={() => setIsOpen(true)} className="bg-black">
                    Preview
                </button>
        </div>
        <div style={{height: layout.editor.height}}>
        {file.value.map(v => {
          return (
              <div contentEditable onKeyDown={(e) => {}} onInput={(e) => handleChange(e.currentTarget.textContent)}>
                  {v}
              </div>
          )
        })}

            </div>
        </>
    )
}
