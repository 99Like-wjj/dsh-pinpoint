import React from "react";

/**
 * DSH Desktop 的 Office FrameForwarding 原生预览会隐藏宿主批注正文、标记和弹窗，并遮蔽 DOM 文本层。
 * 本组件在启用 Pinpoint 时以更高优先级占用 Office native 席位，立即报告 native 不可用，
 * 让 DSH 文档预览按官方支持的回退路径显示 PDF（Word/PPT）或浏览器表格（Excel），
 * 从而复用同一套可批注预览。插件停用后该注册随 slot 生命周期移除，原生预览自动恢复。
 */
export function createOfficeFallback(): (props: { onNativeUnavailable?: () => void; t?: (key: string) => string }) => React.ReactElement | null {
  return function PinpointOfficeFallback(props) {
    const reported = React.useRef(false);
    React.useEffect(() => {
      if (reported.current) return;
      reported.current = true;
      try {
        if (typeof props.onNativeUnavailable === "function") props.onNativeUnavailable();
      } catch { /* owner owns the fallback transition */ }
    }, [props.onNativeUnavailable]);
    return null;
  };
}
