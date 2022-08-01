import React, {useState} from 'react'
import Moveable from 'react-moveable'
import {atom, useRecoilState} from 'recoil'

const itemStyleState = atom({
    key: 'itemStyleState',
    default: {
        id: "0",
        position: {top: 0, left: 0},
        dimension: {width: 50, height: 50},
    },
})

export default function Move() {
  const [target, setTarget] = useState<HTMLElement | null>()
  const [itemStyle, setItemStyle] = useRecoilState(itemStyleState)
  console.log('itemStyle:', itemStyle);
  React.useEffect(() => {
        setTarget(document.getElementById(itemStyle.id))
    }, [itemStyle])
    return (
        <div className="container">
        <div
        id="0"
                className="target"
                style={{
                    position: 'absolute',
                    backgroundColor: 'green',
                    transform: `translate3d(${itemStyle.position.left}px, ${itemStyle.position.top}px, 0)`,
                    ...itemStyle.dimension,
                }}
            >
                Target
            </div>
            <Moveable
                target={target}
                resizable
                draggable
                onDragStart={({set}) => {
                    set([itemStyle.position.left, itemStyle.position.top])
                }}
                onDrag={({beforeTranslate: [left, top]}) => {
                    setItemStyle({...itemStyle, position: {top, left}})
                }}
                onResizeStart={(e) => {
                    e.setOrigin(['%', '%'])
                    e.dragStart && e.dragStart.set([itemStyle.position.left, itemStyle.position.top])
                }}
                onResize={(e) => {
                    const beforeTranslate = e.drag.beforeTranslate

                  setItemStyle({
                    ...itemStyle,
                    position: { left: beforeTranslate[0], top: beforeTranslate[1] },
                        dimension: {width: e.width, height: e.height},
                    })
                }}
            />
        </div>
    )
}
