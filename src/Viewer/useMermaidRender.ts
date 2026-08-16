import mermaid from 'mermaid'
import {useEffect, useState} from 'react'
const mermaidConfig = JSON.stringify({startOnLoad: true, theme: 'default'}, null, 2)
export const useMermaidRender = (name: string, text: string) => {
    // mermaid.initialize(Object.assign({}, JSON.parse(mermaidConfig)))
    mermaid.initialize({
        logLevel: 1,
        darkMode:true
    })

    const [render, setRender] = useState('')
    const [error, setError] = useState<string>("")
    useEffect(() => {
        try { setRender(mermaid.render(name, text)) }
        catch (e:unknown) {

            if (e instanceof Error) {
                setError(e.message)
                console.log('error:', error);
            }
        }
    }, [setRender, name, text, error])

    return {render, error}
}
