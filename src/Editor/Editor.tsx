import React from 'react'

import {useRecoilValue} from 'recoil'
import {filesState, selectedFileNamesState} from './editorState'
import Tab from './Tab'
import EditorElement from './EditorElement'
import ExEditorElement from './ExEditorElement'

export default function Editor() {
    const files = useRecoilValue(filesState)
    const currentFile = useRecoilValue(selectedFileNamesState)
    return (
        <>
            {files.map((file, index: number) => {
                return <Tab name={file} key={`${file}-${index.toString()}`} />
            })}
            <EditorElement name={currentFile[0]} />
            {/* <ExEditorElement name={currentFile[0]} /> */}
        </>
    )
}
