import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "视频文件大小";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "video_size",
    description: "视频文件大小：按参数精确计算，返回详细结果。",
    parameters: {"bitrate_mbps":{"type":"number","required":true,"description":"码率（Mbps）"},"minutes":{"type":"number","required":true,"description":"时长（分钟）"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const r2 = (x) => Math.round(x * 100) / 100;
  const mbps = Number(a.bitrate_mbps), minutes = Number(a.minutes);
  const mb = mbps / 8 * 60 * minutes;
  return { output: { bitrate_mbps: mbps, minutes, size_mb: r2(mb), size_gb: r2(mb / 1024), note: "视频大小=码率/8×秒数。1080p@8Mbps 10分钟≈600MB；4K@60Mbps 10分钟≈4.5GB。" } };
})(args),
  }));
}

export { apply, inject, name };
