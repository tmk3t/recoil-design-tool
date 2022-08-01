import React, {Suspense} from 'react'
import {useRecoilValue} from 'recoil'
import {elementState} from './elementState'
import {ElementContainer} from './ElementContainer'
import hexToRgba from 'hex-to-rgba'
import {Image} from './ElementAttributes/Image'
import {ElementFallback} from './ElementFallback'
import { SVG } from './ElementAttributes/svg'

export const Element: React.FC<{id: number}> = ({id}) => {
    const element = useRecoilValue(elementState(id))
    const backgroundColor = element.type === 'rectangle' ? hexToRgba(element.color, 0.6) : undefined

    return (
        <ElementContainer id={id} style={{backgroundColor}}>
            <Suspense fallback={<ElementFallback />}>
                {element.type === 'image' && <Image id={id} />}
                {element.type === 'arrow' && <SVG id={id} />}

            </Suspense>
        </ElementContainer>
    )
}
