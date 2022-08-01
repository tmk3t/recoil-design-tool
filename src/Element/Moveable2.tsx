import React, {
    useEffect,
    useState, //  , { useState}
} from 'react'
import Moveable from 'react-moveable'
import {useRecoilCallback, useRecoilValue} from 'recoil'
import {elState, selectedElIdsState} from './elState'

export type TargetProp = {
    id: string
    classSelector: string
    name: string
    backgroundColor: string
    fontColor: string
    width: number
    height: number
    top: number
    left: number
    rotate: number
}
/**
 *
 * @param props KeyとPropertiesが必要、Targetの指定とか。
 * @returns
 */
export const MoveableElement = ({properties}: {properties: TargetProp}) => {
    const selectedElIds = useRecoilValue(selectedElIdsState)
    const setEls = useRecoilCallback(
        ({set}) => {
            return (movementX: number, movementY: number) => {
                selectedElIds.forEach((id: number) => {
                    set(elState(id), (el) => ({
                        ...el,
                        style: {
                            ...el.style,
                            top: el.style.top + movementY,
                            left: el.style.left + movementX,
                        },
                    }))
                })
            }
        },
        [selectedElIds],
    )

    const throttles = {drag: 60, resize: 15}
    const bounds = {left: 0, top: 60, right: 1800, bottom: 1200}

    const [target, setTarget] = useState<HTMLElement | null>()
    useEffect(() => {
        setTarget(document.getElementById(properties.id))
    }, [properties.id, properties.classSelector])

    const generateStyleObject = (attributes: TargetProp): React.CSSProperties => ({
        position: 'absolute',
        width: `${attributes.width}px`,
        height: `${attributes.height}px`,
        top: `${attributes.top}px`,
        left: `${attributes.left}px`,
        background: attributes.backgroundColor,
        color: attributes.fontColor,
        fontWeight: 'bold',
        boxSizing: 'border-box',
        cursor: 'pointer',
    })
    return (
        <>
            <div id={properties.id} className={properties.classSelector} style={generateStyleObject(properties)}>
                <div
                    style={{
                        width: '100%',
                        height: '100%',
                        position: 'absolute',
                        flexDirection: 'column',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        transform: `rotate(${-1 * properties.rotate}deg)`,
                    }}
                >
                    {properties.name}
                </div>
            </div>

            <Moveable
                horizontalGuidelines={[10, 20, 30, 40, 50, 60, 70, 80, 90, 100]}
                isDisplaySnapDigit={true}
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
                onDrag={({ dist }) => {
                    let movementX = dist[0]
                    let movementY = dist[1]
                    setEls(movementX,movementY)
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
