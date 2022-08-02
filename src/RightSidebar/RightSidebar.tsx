import React, {Suspense} from 'react'
import {Sidebar} from '../ui/Sidebar'
import {Properties} from './Properties'
import {Details, DetailsFallback} from './Details'
import * as Accordion from '@radix-ui/react-accordion'
import {styled, keyframes} from '@stitches/react'
import { MdMenuOpen } from 'react-icons/md'
import '../RightSidebar/styles.css'

const open = keyframes({
    from: {width: 0},
    to: {width: 'var(--radix-accordion-content-height)'},
})

const close = keyframes({
    from: {width: 'var(--radix-accordion-content-height)'},
    to: {width: 0},
})
const AccordionContent = styled(Accordion.Content, {
    overflow: 'hidden',
    '&[data-state="open"]': {animation: `${open} 300ms ease-out`},
    '&[data-state="closed"]': {animation: `${close} 300ms ease-out`},
})
const AccordionMdMenuOpen = styled(MdMenuOpen, {
    transition: 'transform 300ms',
    '[data-state=open] &': {transform: 'rotate(180deg)'},
})
export const RightSidebar: React.FC = () => {
    const [value, setValue] = React.useState('one')
    return (
        <Accordion.Root type="single" collapsible value={value} onValueChange={setValue}>
            <Accordion.Item value="one">
                <Accordion.Header>
                    <Accordion.Trigger>
                        <AccordionMdMenuOpen />
                    </Accordion.Trigger>
                </Accordion.Header>
                {value === 'one' && (
                    <AccordionContent>
                        {/* <Sidebar> */}
                        <div
                            className="
                        "
                        >
                            <Properties />
                            <Suspense fallback={<DetailsFallback />}>
                                <Details />
                            </Suspense>
                        </div>
                        {/* </Sidebar> */}
                    </AccordionContent>
                )}
            </Accordion.Item>
        </Accordion.Root>
    )
}
