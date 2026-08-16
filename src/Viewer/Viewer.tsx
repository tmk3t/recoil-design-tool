import {Dialog, Transition} from '@headlessui/react'
import React, {Fragment} from 'react'
import { MdOutlineClose } from 'react-icons/md'
import {atom, useRecoilState, useRecoilValue} from 'recoil'
import {filesState, fileState, selectedFileNamesState} from '../Editor/fileState'
import { useWindowSize } from '../hooks/useWindowSize'
import { Content } from './Content'

export const dialogState = atom({
    key: 'dialog',
    default: false,
})

export default function Viewer() {
    const [isOpen, setIsOpen] = useRecoilState(dialogState)
    const currentFileName = useRecoilValue(selectedFileNamesState)[0]
  const file = useRecoilValue(fileState(currentFileName))
  const [width, height] = useWindowSize()
    return (
        <>
            <Dialog
                open={isOpen}
                onClose={() => setIsOpen(false)}
                className="absolute top-0 left-0  z-10 bg-zinc-600 w-full max-w-md transform overflow-hidden rounded-2xl p-6 text-left align-middle shadow-xl transition-all"
                style={{top: height / 2, left: width / 2 - 300}}
            >
                <Transition
                    show={isOpen}
                    enter="transition duration-100 ease-out"
                    enterFrom="transform scale-95 opacity-0"
                    enterTo="transform scale-100 opacity-100"
                    leave="transition duration-75 ease-out"
                    leaveFrom="transform scale-100 opacity-100"
                    leaveTo="transform scale-95 opacity-0"
                    as={Fragment}
                >
                    <Dialog.Panel>
                        <button onClick={() => setIsOpen(false)}>
                            <MdOutlineClose />
                        </button>
                        <Dialog.Title>{currentFileName}</Dialog.Title>
                        <Dialog.Description>{file.value}</Dialog.Description>
                        <Content text={file.value} />
                    </Dialog.Panel>
                </Transition>
            </Dialog>
        </>
    )
}
