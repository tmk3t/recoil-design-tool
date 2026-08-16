import { selector } from "recoil";
import { elementsState } from "./elementState";


export const elementsTextSelector = selector<string[]>({
  key: "elementTexts",
  get: ({ get }) => {
    const elements = get(elementsState)
    const strings = elements.map((e) => `${e.renderId}[${e.text}]`)
    return strings
}
})
