import React, {useCallback, useEffect, useRef} from 'react'
import Draggable, {DraggableCore} from 'react-draggable'
import {atom, selector, useRecoilCallback, useRecoilState, useRecoilValue} from 'recoil'
import styled from 'styled-components'
import {sectionLayoutState, useSectionLayout} from './ui/SectionLayout'

export const Delimiters = () => {
    const [layout, setLayout] = useRecoilState(sectionLayoutState)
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
                        width: `${layout.inserter.width}px`,
                        // height: '50px',
                    }}
                    className="cursor-row-resize select-none border-t-4 hover:border-t-8 hover:border-purple-800 absolute"
                ></div>
            </Draggable>
        </>
    )
}
