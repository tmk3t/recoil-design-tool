import React, {useEffect} from 'react'
import {useRecoilValue, selectorFamily, useSetRecoilState} from 'recoil'
import {elementState} from '../elementState'
import {getImageDimensions} from '../../utils'
import ArrowSvg from '../../assets/ArrowSVG'

type SVGProps = {
  id: number
}



export const SVG: React.FC<SVGProps> = ({ id }) => {

    return <ArrowSvg />
}
