import React, { useRef, useState } from 'react'

import {useRecoilValue} from 'recoil'
import {filesState, selectedFileNamesState} from './fileState'
import Tab from './Tab'
import EditorElement from './EditorElement'
import EditorNavigation from './EditorNavigation'

import * as monaco from 'monaco-editor'

import {Monaco} from '@monaco-editor/react'

export default function Editor() {
    const files = useRecoilValue(filesState)
    const currentFile = useRecoilValue(selectedFileNamesState)

    const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null)
    const monacoRef = useRef<Monaco | null>(null)


    return (
        <>
            {files.map((file, index: number) => {
                return <Tab name={file} key={`${file}-${index.toString()}`} />
            })}
            <EditorNavigation filename={currentFile[0]} editorRef={editorRef} />
            <EditorElement filename={currentFile[0]} editorRef={editorRef}
                />
        </>
    )
}
