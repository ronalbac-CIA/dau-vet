# Tải giọng đọc, 3 câu một lúc. Nhận từ stdin: [{"text", "file", "voice", "rate"}]. Cần: pip install edge-tts
import asyncio, json, os, sys
import edge_tts

fails = []
async def one(x):
    for k in range(1, 16):
        try:
            b = b""
            async def get():
                nonlocal b
                async for c in edge_tts.Communicate(x["text"], x["voice"], rate=x["rate"]).stream():
                    if c["type"] == "audio":
                        b += c["data"]
            await asyncio.wait_for(get(), 30)
            if len(b) > 1000:
                tmp = x["file"] + ".part"
                with open(tmp, "wb") as f:
                    f.write(b)
                return os.replace(tmp, x["file"])  # chỉ có file khi đã nhận đủ
            err = "không có tiếng"
        except Exception as e:
            err = e
        await asyncio.sleep(min(8, k))
    fails.append(x); print(f"Không lấy được: {x['text'][:50]} ({err})", flush=True)

async def main():
    todo = json.load(sys.stdin); n, done = len(todo), 0
    async def work():
        nonlocal done
        while todo:
            await one(todo.pop(0)); done += 1
            print(f"giọng đọc {done}/{n}", flush=True)
    await asyncio.gather(*[work() for _ in range(3)])
    sys.exit(1 if fails else 0)

sys.stdin.reconfigure(encoding="utf-8"); sys.stdout.reconfigure(encoding="utf-8"); sys.stderr.reconfigure(encoding="utf-8")
asyncio.run(main())
