import React, {useRef, useState, useEffect, Suspense} from 'react'
import {ElementFallback} from '../Element/ElementFallback'

import {useMermaidRender} from './useMermaidRender'

const Diagram = ({name, text}: {name: string; text: string}) => {
    const {render, error} = useMermaidRender(name, text)
    return (
      <Suspense fallback={<ElementFallback />}>
        {render === "" ? <p>{error}</p>:<div className="mermaid" dangerouslySetInnerHTML={{__html: render}} />}
        </Suspense>
    )
}

export const Content = ({text}: {text?: string}) => {
    if (!text) return <></>
    return (
        <div className={`bg-black`}>
            <Diagram name={'graph'} text={text} />
        </div>
    )
}
