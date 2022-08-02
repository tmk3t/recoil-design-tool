import React, {useCallback, useEffect, useRef} from 'react'
import Draggable from 'react-draggable'
import { useRecoilValue} from 'recoil'
import { sectionLayoutState, useSectionLayout } from './useLayoutState'

export const HorizontalDelimiter = () => {
    const layout = useRecoilValue(sectionLayoutState)
    const {resizeTopAndBottom} = useSectionLayout()
    return (
        <>
            <Draggable
                onDrag={(e, data) => {
                    console.log('data.y:', data.y)
                    resizeTopAndBottom(data.y)
                    // console.log('data.y:', data.deltaY)
                    // resizeTopAndBottom(data.deltaY)
          }}
          defaultPosition={{x:0, y:layout.inserter.height}}
            >
                <div
                    style={{
                        width: `${layout.inserter.width - 15}px`,
                        // height: '50px',
                    }}
                    className="cursor-row-resize select-none border-t-4 hover:border-t-8 hover:border-purple-800 absolute"
                ></div>
            </Draggable>
        </>
    )
}
