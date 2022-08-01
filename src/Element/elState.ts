import randomMC from 'random-material-color'
import {atomFamily, atom, selectorFamily, selector} from 'recoil'

/**
 * An atom that stores the IDs of all Els on the canvas.
 *
 * https://recoiljs.org/docs/api-reference/core/atom
 */
export const elsState = atom<number[]>({
    key: 'els',
    default: [],
})

export type CommonState = {
    id: number
    name:string
    style: {
        top: number
        left: number
        width: number
        height: number
        rotate: number
    }
}

type RectangleState = {
    type: 'rectangle'
    backgroundColor: string
    fontColor: string
}

type ImageState = {
    type: 'image'
    src: string
    seed: number
}

export type ElState = CommonState & (RectangleState | ImageState)

export const defaultStyle = {
    top: 20,
    left: 20,
    width: 200,
    height: 170,
    rotate: 0,
}

/**
 * An atomFamily that stores the states for all els.
 *
 * https://recoiljs.org/docs/api-reference/utils/atomFamily
 */
export const elState = atomFamily<ElState, number>({
    key: 'el',
    default: () => ({
        id: 0,
        name:"name",
        type: 'rectangle',
        style: defaultStyle,
        backgroundColor: randomMC.getColor({shades: ['500']}),
        fontColor: randomMC.getColor({shades: ['500']}),
    }),
})

/**
 * An atom that stores which el is currently selected.
 */
export const selectedElIdsState = atom<number[]>({
    key: 'selectedElId',
    default: [],
})

/**
 * A selector that returns the selected El's state.
 */
export const selectedElState = selector<ElState | undefined>({
    key: 'selectedEl',
    get: ({get}) => {
        const ids = get(selectedElIdsState)

        if (ids.length === 1) {
            return get(elState(ids[0]))
        }
    },
    set: ({set, get}, newElValue) => {
        const ids = get(selectedElIdsState)

        if (ids.length === 1 && newElValue) {
            set(elState(ids[0]), newElValue)
        }
    },
})

/**
 * A selectorFamily that returns true if the provided
 * El is currently selected.
 *
 * https://recoiljs.org/docs/api-reference/utils/selectorFamily
 */
export const isSelectedState = selectorFamily({
    key: 'isSelected',
    get:
        (id: number) =>
        ({get}) => {
            const selectedElIds = get(selectedElIdsState)
            return selectedElIds.includes(id)
        },
})
