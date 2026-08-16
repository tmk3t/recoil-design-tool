import MonacoEditor from '@monaco-editor/react'
import React, {useState} from 'react'
import {useRecoilState, useRecoilValue} from 'recoil'

import {fileState} from './fileState'
import * as monaco from 'monaco-editor'
import {sectionLayoutState} from '../ui/useLayoutState'

type Props = {
    filename: string
    editorRef: React.MutableRefObject<monaco.editor.IStandaloneCodeEditor | null>
}

export default function EditorElement({filename, editorRef}: Props) {
    const layout = useRecoilValue(sectionLayoutState)
    const [file, setFile] = useRecoilState(fileState(filename))
    const handleChange = (value?: string) => {
        if (!value) return
        setFile({...file, value})
    }
    const [error, setError] = useState('')
    const handleEditorValidation = (markers: monaco.editor.IMarker[]) => {
        markers.forEach((marker) => setError(marker.message))
        if (markers.length === 0) return setError('')
    }

    function handleEditorDidMount(editor: monaco.editor.IStandaloneCodeEditor) {
        if (!editorRef) return
        editorRef.current = editor
    }
    return (
        <>
            {error && <p>{error}</p>}
            <MonacoEditor
                height={layout.editor.height}
                width="100%"
                theme="vs-dark"
                // defaultLanguage="markdown"
                defaultLanguage="mermaid"
                value={file.value}
                onChange={handleChange}
                onValidate={handleEditorValidation}
                onMount={handleEditorDidMount}
            />
        </>
    )
}
