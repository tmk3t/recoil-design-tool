import {atom, atomFamily, selector} from 'recoil'

export const editorState = atom<string[]>({
    key: 'editor',
    default: ['untitled.json', 'untitled2'],
})
