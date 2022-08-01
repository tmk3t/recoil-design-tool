import * as React from 'react'
import {SVGProps} from 'react'
import {selectorFamily, useRecoilValue} from 'recoil'
import {elementState, selectedElementState} from '../Element/elementState'

const svgDimensions = selectorFamily({
    key: 'SvgDimensions',
    get:
        (id: number) =>
        ({get}) => {
            const element = get(elementState(id))
            if (element.type !== 'arrow') return null
            const widthValue = element.style.width
            const heightValue = element.style.height
            return {widthValue, heightValue}
        },
})

const ArrowSvg = (props: SVGProps<SVGSVGElement>) => {
    // const dimensions = useRecoilValue(svgDimensions())
    // if (!dimensions) return <></>
    // const {widthValue, heightValue} = dimensions
    const widthValue = 200
    const heightValue = 200

    return (
        <>
            <svg width={widthValue} height={heightValue} xmlns="http://www.w3.org/2000/svg" {...props}>
                <title>{'Arrow'}</title>
                <path
                    d="m101.354.646-3.182 9.546-2.829-2.829-93.99 93.99-.353.354L.293 101l.353-.354 93.99-93.99-2.828-2.828 9.546-3.182Z"
                    fill="#979797"
                    fillRule="nonzero"
                />
            </svg>
        </>
    )
}

export default ArrowSvg
