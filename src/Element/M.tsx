import React, {
    useEffect,
    useState, //  , { useState}
} from 'react'
import Moveable from 'react-moveable'
import {useRecoilCallback, useRecoilValue} from 'recoil'
import {ElState, elState, selectedElIdsState} from './elState'

/**
 *
 * @param props KeyとPropertiesが必要、Targetの指定とか。
 * @returns
 */
export const M = ({id}: {id: number}) => {
    const properties = useRecoilValue(elState(id))
    const setEls = useRecoilCallback(({set}) => {
        return (movementX: number, movementY: number) => {
            set(elState(id), (el) => ({
                ...el,
                style: {
                    ...el.style,
                    top: el.style.top + movementY,
                    left: el.style.left + movementX,
                },
            }))
        }
    }, [])

    const throttles = {drag: 60, resize: 15}
    const bounds = {left: 0, top: 60, right: 1800, bottom: 1200}

    const [target, setTarget] = useState<HTMLElement | null>()
    useEffect(() => {
        setTarget(document.getElementById(properties.id.toString()))
    }, [properties.id])

    const generateStyleObject = (attributes: ElState): React.CSSProperties => ({
        position: 'absolute',
        width: `${attributes.style.width}px`,
        height: `${attributes.style.height}px`,
        top: `${attributes.style.top}px`,
        left: `${attributes.style.left}px`,
        // background: attributes.backgroundColor,
        // color: attributes.fontColor,
        fontWeight: 'bold',
        boxSizing: 'border-box',
        cursor: 'pointer',
    })
    return (
        <>
            <div id={properties.id.toString()} style={generateStyleObject(properties)}>
                <div
                    style={{
                        width: '100%',
                        height: '100%',
                        position: 'absolute',
                        flexDirection: 'column',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        transform: `rotate(${-1 * properties.style.rotate}deg)`,
                    }}
                >
                    {properties.name}
                </div>
            </div>

            <Moveable
                snapDistFormat={(dist) => `${dist}px`}
                target={target}
                draggable={true}
                resizable={true}
                snappable={true}
                keepRatio={false}
                throttleDrag={throttles.drag}
                throttleResize={throttles.resize}
                bounds={bounds}
                renderDirections={['nw', 'n', 'ne', 'w', 'e', 'sw', 's', 'se']}
                edge={false}
                zoom={1}
                origin={false}
                padding={{left: 0, top: 0, right: 0, bottom: 0}}
                onDrag={({dist}) => {
                    let movementX = dist[0]
                    let movementY = dist[1]
                    setEls(movementX, movementY)
                }}

                // onResize={({
                //     target,
                //     width,
                //     height,

                //     delta,
                // }) => {
                //     delta[0] && (target.style.width = `${width}px`)
                //     delta[1] && (target.style.height = `${height}px`)
                //     setPrivateProps({
                //         ...privateProps,
                //         width: width,
                //         height: height,
                //     })
                //     setTempProps({})
                // }}
            />
        </>
    )
}
