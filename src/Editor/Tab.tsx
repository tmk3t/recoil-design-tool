import React from 'react'

import {useRecoilValue, useSetRecoilState} from 'recoil'
import {selectedFileNamesState} from './editorState'

export default function Tab({name}: {name: string}) {
    const setFileName = useSetRecoilState(selectedFileNamesState)
    const currentFile = useRecoilValue(selectedFileNamesState)
    const isSelected = name === currentFile[0]
    const selectedStyle = isSelected ? 'bg-gray-600' : 'bg-gray-800 text-white'
    return (
        <>
            <button
                onClick={() => {
                    setFileName((names) => {
                        // if (names.includes(name)) {
                        //   return names
                        // }
                        return [name]
                    })
                }}
                disabled={isSelected}
                className={`${selectedStyle} p-2`}
            >
                {name}
            </button>
        </>
    )
}
