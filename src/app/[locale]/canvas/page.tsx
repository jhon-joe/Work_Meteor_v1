"use client";

import { ReactFlowProvider } from "@xyflow/react";
import { FlowCanvas } from "@/components/canvas/flow-canvas";
import { EditorLayout } from "@/components/editor/editor-layout";

export default function CanvasPage() {
  return (
    <EditorLayout>
      <ReactFlowProvider>
        <FlowCanvas />
      </ReactFlowProvider>
    </EditorLayout>
  );
}
