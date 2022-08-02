import React from 'react'
import {useRecoilValue} from 'recoil'

import {HorizontalDelimiter} from './HorizontalDelimiter'

import {sectionLayoutState} from './useLayoutState'
import {VerticalDelimiter} from './VerticalDelimiter'

export const SectionLayout = ({
    inserter,
    editor,
    renderer,
    propertyViewer,
}: {
    inserter: React.ReactNode
    editor: React.ReactNode
    renderer: React.ReactNode
    propertyViewer: React.ReactNode
}) => {
    const layout = useRecoilValue(sectionLayoutState)

    return (
        <>
            <div style={{display: 'flex', flexDirection: 'row', height: `100%`, width: `100%`}}>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        // display: 'grid',
                        // gridTemplateColumns: `repeat(2, minmax(0, 1fr))`,
                        width: `${layout.inserter.width}px`,
                        height: `100%`,
                    }}
                >
                    {layout.inserter.position === 'topLeft' && (
                        <div
                            style={{
                                // width: `${layout.inserter.width}%`,
                                height: `${layout.inserter.height}px`,
                            }}
                        >
                            {inserter}
                        </div>
                    )}
                    <HorizontalDelimiter />
                    {layout.editor.position === 'bottomLeft' && (
                        <div
                            style={{
                                // position: 'absolute',
                                // // width: `${layout.editor.width}%`,
                                top: `${layout.editor.height}px`,
                                height: `${layout.editor.height}px`,
                                // height: `100%`,
                            }}
                        >
                            {editor}
                        </div>
                    )}
                </div>
                <VerticalDelimiter />
                <div
                    style={{
                        display: 'grid',
                        // gridTemplateColumns: `repeat(2, minmax(0, 1fr))`,
                        width: `${layout.renderer.width}px`,
                        height: `100%`,
                        backgroundColor: '#434343',
                    }}
                >
                    {layout.renderer.position === 'topRight' && (
                        <div
                            style={{
                                height: `${layout.renderer.height}px`,
                                width: `${layout.renderer.width}px`,
                            }}
                        >
                            {renderer}
                        </div>
                    )}
                </div>
                {layout.propertyViewer.position === 'rightSlider' && (
                    <div
                        style={{
                            // width: layout.renderer.width,
                            height: `${layout.renderer.height}px`,
                        }}
                    >
                        {propertyViewer}
                    </div>
                )}
            </div>
        </>
    )
}
