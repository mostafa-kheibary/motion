import { useConstant } from "../../utils/use-constant"
import {
    DragControlOptions,
    VisualElementDragControls,
} from "./VisualElementDragControls"

export class DragControls {
    private componentControls = new Set<VisualElementDragControls>()

    subscribe(controls: VisualElementDragControls): () => void {
        this.componentControls.add(controls)
        return () => this.componentControls.delete(controls)
    }

    start(event: PointerEvent, options?: DragControlOptions) {
        this.componentControls.forEach((controls) => {
            controls.start(event, options)
        })
    }

    cancel() {
        this.componentControls.forEach((controls) => {
            controls.cancel()
        })
    }

    stop() {
        this.componentControls.forEach((controls) => {
            controls.stop()
        })
    }
}

const createDragControls = () => new DragControls()

export function useDragControls() {
    return useConstant(createDragControls)
}
