import React, {useCallback, useEffect, useRef} from 'react'
import {atom, selector, useRecoilCallback, useRecoilState, useRecoilValue} from 'recoil'
import styled from 'styled-components'
import {Delimiters} from '../Delimiters'
import {useGetElementProperty} from '../hooks/useGetElementProperty'
import {useWindowSize} from '../hooks/useWindowSize'
import {colors} from './constants'

// type Delimiter = 'topAndBottom' | 'rightAndLeft'
type Position = 'topLeft' | 'bottomLeft' | 'topRight' | 'bottomRight'
type Layout = {
    windowWidth: number
    windowHeight: number
    inserter: {position: Position; height: number; width: number}
    editor: {position: Position; height: number; width: number}
    renderer: {position: Position; height: number; width: number}
    // モーダルにする
    // propertiesViewer: {position: Position; height: number; width: number}
}
// type SectionList = ["inserter", ]
// export const sectionListState = atom<string[]>({
//     key: 'sectionListState',
//     default: [],
// })
const windowWidth = window.innerWidth
const windowHeight = window.innerHeight
export const sectionLayoutState = atom<Layout>({
    key: 'sectionLayout',
    default: {
        windowWidth: windowWidth,
        windowHeight: windowHeight,
        inserter: {
            position: 'topLeft',
            height: windowHeight / 2,
            width: windowWidth / 2,
        },
        editor: {
            position: 'bottomLeft',
            height: windowHeight / 2,
            width: 50,
        },
        renderer: {
            position: 'topRight',
            height: 100,
            width: 50,
        },
    },
})

export const useSectionLayout = () => {
    const [layout, setLayout] = useRecoilState(sectionLayoutState)

    const resizeTopAndBottom = useCallback(
        (movementY: number) => {
            const newLayout = {
                ...layout,
                inserter: {
                    ...layout.inserter,
                    height:  movementY,
                },
                editor: {
                    ...layout.editor,
                    height: windowHeight - movementY,
                },
            }
            return setLayout(newLayout)
        },
        [setLayout, layout],
    )
    return {resizeTopAndBottom}
}

export const SectionLayout = ({
    inserter,
    editor,
    renderer,
}: {
    inserter: React.ReactNode
    editor: React.ReactNode
    renderer: React.ReactNode
}) => {
    const [layout, setLayout] = useRecoilState(sectionLayoutState)
    const [width, height] = useWindowSize()

    return (
        <>
            <div style={{display: 'flex', flexDirection: 'row', height: `100%`, width: `100%`}}>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        // display: 'grid',
                        // gridTemplateColumns: `repeat(2, minmax(0, 1fr))`,
                        width: `${layout.inserter.width}px`,
                        height: `100%`,
                    }}
                >
                    {layout.inserter.position === 'topLeft' && (
                        <div
                            style={{
                                // width: `${layout.inserter.width}%`,
                                height: `${layout.inserter.height}px`,
                            }}
                        >
                            {inserter}
                        </div>
                    )}
                    <Delimiters />
                    {layout.editor.position === 'bottomLeft' && (
                        <div
                            style={{
                                // position: 'absolute',
                                // // width: `${layout.editor.width}%`,
                                top: `${layout.editor.height}px`,
                                height: `${layout.editor.height}px`,
                                // height: `100%`,
                            }}
                        >
                            {editor}
                        </div>
                    )}
                </div>
                <div className="cursor-col-resize  border"></div>
                <div
                    style={{
                        display: 'grid',
                        // gridTemplateColumns: `repeat(2, minmax(0, 1fr))`,
                        width: `${layout.renderer.width}%`,
                        height: `100%`,
                        backgroundColor:"#434343"
                    }}
                >
                    {layout.renderer.position === 'topRight' && (
                        <div
                            style={{
                                // width: layout.renderer.width,
                                height: `${layout.renderer.height}%`,
                            }}
                        >
                            {renderer}
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}
