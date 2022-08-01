import React from 'react'
import styled from 'styled-components'
import {Element} from './Element'
import {useRecoilValue, useSetRecoilState} from 'recoil'
import {elementsState, selectedElementIdsState} from './elementState'
import { elsState, selectedElIdsState } from './elState'
import { M } from './M'

const CanvasContainer = styled.div`
    flex: 1;
    position: relative;
`

export const Ms: React.FC = () => {
    const elements = useRecoilValue(elsState)
    const setSelectedEl = useSetRecoilState(selectedElIdsState)
console.log('elements:', elements);
    return (
        <CanvasContainer
            onClick={(e) => {
                if (e.currentTarget === e.target) {
                    // Deselect all selected elements, when clicking on CanvasContainer
                    setSelectedEl([])
                }
            }}
        >
            {elements.map((element) => {
                return <M id={element} />
            })}
        </CanvasContainer>
    )
}
