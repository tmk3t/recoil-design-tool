import {useRecoilCallback, useRecoilState} from 'recoil'
import {elementsState, elementState, defaultStyle, ElementState} from '../Element/elementState'
import randomMC from 'random-material-color'
import {getRandomImageUrl} from '../utils'
import {useId} from 'react'

/**
 * A hook that returns a function that can be called
 * to insert a new Element of a given type.
 */
export const useInsertElement = () => {
    const [elements, setElements] = useRecoilState(elementsState)
    const newRenderId = useId()
    return useRecoilCallback(
        ({set}) => {
            return (type: ElementState['type']) => {
                const newId = elements.length

                setElements((elements) => [...elements, newId])

                if (type === 'rectangle') {
                    set(elementState(newId), {
                        renderId: newRenderId,
                        type: 'rectangle',
                        style: defaultStyle,
                        color: randomMC.getColor({shades: ['500']}),
                    })
                } else if (type === 'image') {
                    const randomImage = getRandomImageUrl()

                    set(elementState(newId), {
                        renderId: newRenderId,

                        type: 'image',
                        style: defaultStyle,
                        src: randomImage.src,
                        seed: randomImage.seed,
                    })
                } else if (type === 'arrow') {
                    set(elementState(newId), {
                        renderId: newRenderId,
                        type: 'arrow',
                        style: defaultStyle,
                        src: './src/assets/Arrow.svg',
                    })
                }
            }
        },
        [elements],
    )
}
