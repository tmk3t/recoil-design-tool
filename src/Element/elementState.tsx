import randomMC from 'random-material-color'
import {atomFamily, atom, selectorFamily, selector, useRecoilValue} from 'recoil'

/**
 * An atom that stores the IDs of all Elements on the canvas.
 *
 * https://recoiljs.org/docs/api-reference/core/atom
 */
export const elementIdListState = atom<number[]>({
    key: 'elementIds',
    default: [],
})

export type CommonState = {
    renderId: string
    text?: string
    style: {
        top: number
        left: number
        width: number
        height: number
    }
}

type RectangleState = {
    type: 'rectangle'
    color: string
}

type ImageState = {
    type: 'image'
    src: string
    seed: number
}
type ArrowState = {
    type: 'arrow'
    src: string
}

export type ElementState = CommonState & (RectangleState | ImageState | ArrowState)

export const defaultStyle = {
    top: 20,
    left: 20,
    width: 200,
    height: 170,
}

/**
 * An atomFamily that stores the states for all Elements.
 *
 * https://recoiljs.org/docs/api-reference/utils/atomFamily
 */
export const elementState = atomFamily<ElementState, number>({
    key: 'element',
    default: () => ({
        renderId: 'qwerty',
        text: 'graph',
        type: 'rectangle',
        style: defaultStyle,
        color: randomMC.getColor({shades: ['500']}),
    }),
})

export const elementsState = atom<ElementState[]>({
    key: "elements",
    default: []
})
export const elementsValueState = selector({
    key: "elementValues",
    get: ({ get }) => {
        return get(elementsState)
    },
    set: ({ get, set }) => {
        const elements: ElementState[] = []
        const ids = get(elementIdListState)
        ids.forEach((i) => {
            const el = get(elementState(i))
            elements.push(el)
        })
        set(elementsState, elements)
    }
})

/**
 * An atom that stores which Element is currently selected.
 */
export const selectedElementIdsState = atom<number[]>({
    key: 'selectedElementId',
    default: [],
})

/**
 * A selector that returns the selected Element's state.
 */
export const selectedElementState = selector<ElementState | undefined>({
    key: 'selectedElement',
    get: ({get}) => {
        const ids = get(selectedElementIdsState)

        if (ids.length === 1) {
            return get(elementState(ids[0]))
        }
    },
    set: ({set, get}, newElementValue) => {
        const ids = get(selectedElementIdsState)

        if (ids.length === 1 && newElementValue) {
            set(elementState(ids[0]), newElementValue)
        }
    },
})

/**
 * A selectorFamily that returns true if the provided
 * Element is currently selected.
 *
 * https://recoiljs.org/docs/api-reference/utils/selectorFamily
 */
export const isSelectedState = selectorFamily({
    key: 'isSelected',
    get:
        (id: number) =>
        ({get}) => {
            const selectedElementIds = get(selectedElementIdsState)
            return selectedElementIds.includes(id)
        },
})
