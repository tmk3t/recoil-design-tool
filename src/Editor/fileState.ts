import {atom, atomFamily, selector, } from 'recoil'

export const filesState = atom<string[]>({
    key: 'files',
    default: ['untitled.json', 'untitled2'],
})

export const selectedFileNamesState = atom<string[]>({
    key: 'selectedFileNames',
    default: [],
})
type FileState = {
    value: string
}

export const fileState = atomFamily<FileState, string>({
    key: 'file',
    default: () => ({
        value: `//comments
dddd
        `,
    }),
})

export const selectedFileState = selector<FileState | undefined>({
    key: 'selectedFile',
    get: ({get}) => {
        const names = get(selectedFileNamesState)

        if (names.length === 1) {
            return get(fileState(names[0]))
        }
    },
    set: ({set, get}, newElementValue) => {
        const names = get(selectedFileNamesState)

        if (names.length === 1 && newElementValue) {
            set(fileState(names[0]), newElementValue)
        }
    },
})
