import React, {useCallback, useEffect, useRef} from 'react'
import Draggable from 'react-draggable'
import {useRecoilValue} from 'recoil'
import {sectionLayoutState, useSectionLayout} from './useLayoutState'

export const VerticalDelimiter = () => {
    const layout = useRecoilValue(sectionLayoutState)
    const {resizeLeftAndRight} = useSectionLayout()
    return (
        <>
            <Draggable
                onDrag={(e, data) => {
                    console.log('data.y:', data.x)
                    resizeLeftAndRight(data.x)
                    // console.log('data.y:', data.deltaY)
                    // resizeTopAndBottom(data.deltaY)
                }}
                defaultPosition={{x: layout.inserter.width, y:0}}
            >
                <div
            style={{
                      // left:`${layout.inserter.width}px`,
                        height: `100%`,
                        // height: `${layout.windowHeight}px`,
                        // height: '50px',
                    }}
                    className="cursor-col-resize -left-4 select-none border-r-4 hover:border-l-8 hover:border-purple-800 absolute"
                ></div>
            </Draggable>
        </>
    )
}
