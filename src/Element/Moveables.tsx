import React, {useState} from 'react'
import {MoveableElement, TargetProp} from './Moveable2'
const Moveables = () => {
    const [targets, setTargets] = useState<TargetProp[]>([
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
            rotate: 0,
        },
    ])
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
                            <MoveableElement properties={target} />
                        ))}
                    </div>
                </>
            </React.Fragment>
        </>
    )
}
export default Moveables
