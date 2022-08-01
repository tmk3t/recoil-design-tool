import React, {
    useEffect,
    useState, //  , { useState}
} from 'react'
// import Left from './left'
// import Middle from './middle'
// import Moveable, {ElementGuidelineValue, MoveableRefType} from 'react-moveable'
import Moveable from 'react-moveable'

type PropsList = {
    left?: number
    top?: number
    width?: number
    height?: number
    backgroundColor?: string
    fontColor?: string
}

const moveable = new Moveable(document.body)
export const MoveE = () => {
    const [target, setTarget] = React.useState<HTMLElement | null>()
    // const [elementGuidelines, setElementGuidelines] = React.useState<ElementGuidelineValue | MoveableRefType<Element>>();
    const [elementGuidelines, setElementGuidelines] = React.useState<NodeListOf<Element> | null>(null)
    const [frame, setFrame] = React.useState({
        translate: [0, 0],
    })
    React.useEffect(() => {
        let targ: HTMLElement | null = document.querySelector('.target')
        setTarget(targ)
        // setFrame({
        //   translate:[1,1]
        // })
        // let scaler:HTMLElement|null = document.querySelector(".nested.scale")
      let targets: NodeListOf<Element> | null = document.querySelectorAll('.nested')

        if(targets) setElementGuidelines(targets)
    }, [])
    return (
        <>
            <div className="target w-64 h-64 bg-black text-white">Target</div>
            <Moveable
                target={target}
                // elementGuidelines={elementGuidelines}
                snappable={true}
                verticalGuidelines={[0, 200, 400]}
                horizontalGuidelines={[0, 200, 400]}
                snapThreshold={5}
                isDisplaySnapDigit={true}
                snapGap={true}
                snapDirections={{top: true, right: true, bottom: true, left: true}}
                elementSnapDirections={{top: true, right: true, bottom: true, left: true}}
                snapDigit={0}
                draggable={true}
                throttleDrag={0}
                startDragRotate={0}
                throttleDragRotate={0}
                zoom={1}
                origin={true}
                padding={{left: 0, top: 0, right: 0, bottom: 0}}
                onDragStart={(e) => {
                    e.set(frame.translate)
                }}
                onDrag={(e) => {
                    frame.translate = e.beforeTranslate
                    e.target.style.transform = `translate(${e.beforeTranslate[0]}px, ${e.beforeTranslate[1]}px)`
                }}
            />
        </>
    )
}

/**
 *
 * @param props KeyとPropertiesが必要、Targetの指定とか。
 * @returns
 */
const MoveableElement = (props: any) => {
    const throttles = {drag: 60, resize: 15}
    const bounds = {left: 0, top: 60, right: 1800, bottom: 1200}
    const {properties, allowMoveable, onDuplicate, onRemove} = props
    const [privateProps, setPrivateProps] = useState(properties)
    const [tempProps, setTempProps] = useState<Partial<PropsList>>({left: 0, top: 0})
    // const [tempProps, setTempProps] = useState({left:0, top:0});
    // const [isHovered, setIsHovered] = useState(false);
    // const [isClicked, setIsClicked] = useState(false);
    // const [isMoveable, setIsMoveable] = useState(false);
    const [target, setTarget] = useState<HTMLElement | null>()
    console.log('privateProps:', privateProps)

    useEffect(() => {
        setTarget(document.getElementById(properties.id))
    }, [properties.id, properties.classSelector])

    const generateStyleObject = (attributes: PropsList): React.CSSProperties => ({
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

    // const onMouseEnter = () => {
    //   setIsHovered(true);
    //   setIsMoveable(true);
    // };

    // const onMouseLeave = () => {
    //   setIsHovered(false);
    //   setIsMoveable(isClicked);
    // };

    // const onMouseDown = () => {
    //   setIsClicked(true);
    //   setIsMoveable(true);
    // };

    // const onMouseUp = () => {
    //   setIsClicked(false);
    //   setIsMoveable(isHovered);
    // };

    // const onDoubleClick = () => {
    //   setIsHovered(false);
    //   setIsClicked(false);
    //   setIsMoveable(false);
    // };

    const duplicateButton = (
        <button onClick={() => onDuplicate(properties.id)} onTouchStart={() => onDuplicate(properties.id)}>
            X2
        </button>
    )

    const removeButton = (
        <button onClick={() => onRemove(properties.id)} onTouchStart={() => onRemove(properties.id)}>
            RM
        </button>
    )

    return (
        <React.Fragment>
            <div
                id={properties.id}
                className={properties.classSelector}
                style={generateStyleObject(properties)}
                // onMouseEnter={onMouseEnter}
                // onMouseLeave={onMouseLeave}
                // onMouseDown={onMouseDown}
                // onMouseUp={onMouseUp}
                // onDoubleClick={onDoubleClick}
            >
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
                    {allowMoveable ? duplicateButton : null}
                    {allowMoveable ? removeButton : null}
                </div>
            </div>
            {allowMoveable ? (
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
                    onDragStart={(
                        {
                            target, clientX, clientY
                        },
                    ) => {
                        // console.log("onDragStart", target);
                    }}
                    onDrag={({
                        target,
                        // beforeDelta,
                        // beforeDist,
                        // left,
                        // top,
                        // right,
                        // bottom,
                        // delta,
                        dist,
                        transform,
                        // clientX,
                        // clientY
                    }) => {
                        // console.log("onDrag left, top", left, top);

                        // console.log("onDrag translate", dist);
                        target.style.transform = transform

                        // console.log('transform:', transform);
                        console.log('dist:', dist)
                        let deltaX = dist[0]
                        let deltaY = dist[1]
                        if (deltaX > 500) {
                            setTempProps({left: 300, top: deltaY})
                        } else {
                            setTempProps({left: 600, top: deltaY})
                        }
                    }}
                    onDragEnd={(
                        {
                            target, isDrag, clientX, clientY
                        },
                    ) => {
                        // console.log("onDragEnd", clientX);
                        setPrivateProps({
                            ...privateProps,
                            left: tempProps.left !== undefined ? privateProps.left + tempProps.left : privateProps.left,
                            top: tempProps.top !== undefined ? privateProps.top + tempProps.top : privateProps.top,
                        })
                        // setTempProps({});
                        // if(clientX > 500){
                        //   setPrivateProps({
                        //     ...privateProps,
                        //     left:1000,
                        //   })
                        //   console.log("onDragEnd22", clientX);
                        // }
                    }}
                    onResizeStart={(
                        {
                            target, clientX, clientY
                        },
                    ) => {
                        // console.log("onResizeStart", target);
                    }}
                    onResize={({
                        target,
                        width,
                        height,
                        // dist,
                        delta,
                        // direction,
                        // clientX,
                        // clientY
                    }) => {
                        // console.log("onResize", target);
                        // console.log("onResize", delta);
                        // console.log("onResize", width, height);
                        delta[0] && (target.style.width = `${width}px`)
                        delta[1] && (target.style.height = `${height}px`)
                        setPrivateProps({
                            ...privateProps,
                            width: width,
                            height: height,
                        })
                        setTempProps({})
                    }}
                    onResizeEnd={(
                        {
                            target, isDrag, clientX, clientY
                        },
                    ) => {
                        // console.log("onResizeEnd", target, isDrag);
                    }}
                />
            ) : null}
        </React.Fragment>
    )
}
const MoveableWrapper = () => {
    const [targets, setTargets] = useState([
        {
            id: 'target',
            classSelector: 'targets',
            name: 'Target1',
            width: 360,
            height: 60,
            top: 120,
            left: 100,
            backgroundColor: 'gray',
            fontColor: 'black',
        },
        {
            id: 'target2',
            classSelector: 'targets',
            name: 'Target2',
            width: 360,
            height: 120,
            top: 600,
            left: 200,
            backgroundColor: 'yellow',
            fontColor: 'black',
        },
    ])
    const onRemove = (id: string) => {
        const index = targets.findIndex((item) => item.id === id)
        setTargets([...targets.slice(0, index), ...targets.slice(index + 1)])
    }
    const n = 20
    return (
        <>
            <React.Fragment>
                <>
                    <div
                        className="container"
                        style={{
                            width: '100vw',
                            // container-heightの96px, hooterの35px, ScheduleNavigationの48px, 日付欄の24px
                            height: `calc(100vh - ${210 + n}px)`,
                            background:
                                'repeating-linear-gradient(0deg, rgba(120, 120, 120, 0.2), rgba(120, 120, 120, 0.22) 2px, rgba(0, 0, 0, 0) 2px, rgba(0, 0, 0, 0) 60px), repeating-linear-gradient(-90deg, rgba(120, 120, 120, 0.22), rgba(120, 120, 120, 0.22) 2px, rgba(0, 0, 0, 0) 2px, rgba(0, 0, 0, 0) 360px)',
                            // pointerEvents: "auto !important"
                        }}
                    >
                        {targets.map((target) => (
                            <MoveableElement
                                key={target.id}
                                properties={target}
                                allowMoveable={true}
                                onRemove={onRemove}
                            />
                        ))}
                    </div>
                </>
            </React.Fragment>
        </>
    )
}
export default MoveableWrapper
