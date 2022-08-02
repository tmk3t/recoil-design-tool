import MonacoEditor, {Monaco, loader} from '@monaco-editor/react'
import React, {useEffect, useRef, useState} from 'react'
import {useRecoilState, useRecoilValue, useSetRecoilState} from 'recoil'

import {fileState} from './editorState'
import * as monaco from 'monaco-editor'
import {dialogState} from '../Viewer/Viewer'
import { sectionLayoutState } from '../ui/useLayoutState'
import { values } from 'lodash'
// type Monaco = typeof monaco

export default function EditorElement({name}: {name: string}) {
    const layout = useRecoilValue(sectionLayoutState)
    const [file, setFile] = useRecoilState(fileState(name))
    const handleChange = (v?: string) => {
        if (!v) return
        const newValue:string[] = [...file.value, v]
        setFile({...file, value:newValue})
    }
    const rendered = [`
\`\`\`mermaid
graph TD
A[Christmas] -->|Get money| B(Go shopping)
\`\`\`
    `]

    const [error, setError] = useState('')
    const handleEditorValidation = (markers: monaco.editor.IMarker[]) => {
        markers.forEach((marker) => setError(marker.message))
        if (markers.length === 0) return setError('')
    }
    const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null)
    const monacoRef = useRef<Monaco | null>(null)
    const [isEditorReady, setIsEditorReady] = useState(false)
    const [currentModel, setCurrentModel] = useState('urn:index.md')

    function handleEditorDidMount(editor: monaco.editor.IStandaloneCodeEditor) {
        // if (!editorRef || !monacoRef) return
        editorRef.current = editor
        loader.init().then((monacoInstance: Monaco) => {
            monacoRef.current = monacoInstance
            monacoRef.current.editor.createModel('indexMD', 'markdown', monaco.Uri.parse('urn:index.md'))
            monacoRef.current.editor.createModel('indexCSS', 'css', monaco.Uri.parse('urn:index.md'))
            console.log('editorRef.current:', editorRef.current);
            editorRef.current?.addAction({
                id: 'myPaste',
                label: '423',
                keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyV],
                contextMenuGroupId: '9_cutcopypaste',
                run: (editor) => {
                    alert('Add your custom pasting code here')
                },
            })

            monacoRef.current.languages.typescript.javascriptDefaults.setEagerModelSync(true)
            setIsEditorReady(true)
        })
    }

    useEffect(() => {
        if (isEditorReady) {
            if (!editorRef.current || !monacoRef.current) return
            editorRef.current.setModel(monacoRef.current.editor.getModel(monaco.Uri.parse(currentModel)))
        }
    }, [isEditorReady, currentModel])

    const setIsOpen = useSetRecoilState(dialogState)
    return (
        <>
            <div className="flex flex-row">
                <button onClick={() => setFile({...file, value: rendered})} className="bg-black">
                    Render
                </button>
                <button onClick={() => setIsOpen(true)} className="bg-black">
                    Preview
                </button>
            </div>
            {error && <p>{error}</p>}
            <MonacoEditor
                height={layout.editor.height}
                width="100%"
                theme="vs-dark"
                defaultLanguage="typescript"
                // defaultLanguage="markdown"
                value={file.value.join()}
                onChange={handleChange}
                onValidate={handleEditorValidation}
                onMount={handleEditorDidMount}
            />
        </>
    )
}
