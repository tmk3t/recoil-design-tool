import {useCallback, useEffect, useRef} from 'react'
import {atom, selector, useRecoilCallback, useRecoilState, useRecoilValue} from 'recoil'

// type Delimiter = 'topAndBottom' | 'rightAndLeft'
type Position = 'topLeft' | 'bottomLeft' | 'topRight' | 'bottomRight' | 'rightSlider'
type Layout = {
    windowWidth: number
    windowHeight: number
    inserter: {position: Position; height: number; width: number}
    editor: {position: Position; height: number; width: number}
    renderer: {position: Position; height: number; width: number}
    propertyViewer: {position: Position; height: number; width: number}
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
            height: (windowHeight / 2)-70,
            width: windowWidth / 2,
        },
        renderer: {
            position: 'topRight',
            height: windowHeight,
            width: windowWidth / 2,
        },
        propertyViewer: {
            position: 'rightSlider',
            height: windowHeight -50,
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
                    height: movementY,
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

    const resizeLeftAndRight = useCallback(
        (movementX: number) => {
            const newLayout = {
                ...layout,
                inserter: {
                    ...layout.inserter,
                    width: movementX,
                },
                renderer: {
                    ...layout.renderer,
                    width: windowWidth - movementX,
                },
            }
            return setLayout(newLayout)
        },
        [setLayout, layout],
    )
    return {resizeTopAndBottom, resizeLeftAndRight}
}
