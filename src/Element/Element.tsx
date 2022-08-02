import React, {Suspense} from 'react'
import {useRecoilState, useRecoilValue} from 'recoil'
import {elementState} from './elementState'
import {ElementContainer} from './ElementContainer'
import hexToRgba from 'hex-to-rgba'
import {Image} from './ElementAttributes/Image'
import {ElementFallback} from './ElementFallback'
import { SVG } from './ElementAttributes/svg'

export const Element: React.FC<{id: number}> = ({id}) => {
    const [element, setElement] = useRecoilState(elementState(id))
    const backgroundColor = element.type === 'rectangle' ? hexToRgba(element.color, 0.6) : undefined
    const handleChange = (value?:string) => {
        setElement({
            ...element,
            text:value
        })
    }

    return (
        <ElementContainer id={id} style={{backgroundColor}}>
            <Suspense fallback={<ElementFallback />}>
                {element.type === 'image' && <Image id={id} />}
                {element.type === 'arrow' && <SVG id={id} />}
                {element.type === "rectangle" && (
                    <>
                        <input onChange={(e) => handleChange(e.target.value)} defaultValue={element.text} value={element.text} className={`bg-black`} />
                    </>
                )}
            </Suspense>
        </ElementContainer>
    )
}
