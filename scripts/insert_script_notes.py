#!/usr/bin/env python3
"""Insert the 2026-12 expert-feedback passages into the speech script.

Every inserted paragraph is highlighted yellow in Word. Insertion points are
located by a unique substring of an existing paragraph, so re-running on an
already-edited file would duplicate text — run once per script revision.

    python3 scripts/insert_script_notes.py docs/逐字稿.docx
"""
from __future__ import annotations

import shutil
import sys
import zipfile
from pathlib import Path

DOC = Path(sys.argv[1] if len(sys.argv) > 1 else "docs/逐字稿.docx")

PPR = '<w:pPr><w:spacing w:before="0" w:after="60" w:line="312" w:lineRule="auto"/></w:pPr>'
RPR = (
    '<w:rPr><w:rFonts w:hint="eastAsia" w:ascii="Times New Roman" w:hAnsi="Times New Roman"'
    ' w:eastAsia="宋体" w:cs="Times New Roman"/><w:color w:val="000000"/><w:sz w:val="24"/>'
    '<w:szCs w:val="22"/><w:highlight w:val="yellow"/>'
    '<w:lang w:val="en-US" w:eastAsia="zh"/></w:rPr>'
)


def para(speaker: str, body: str) -> str:
    return (
        f'<w:p>{PPR}'
        f'<w:r>{RPR}<w:t>{speaker}</w:t></w:r>'
        f'<w:r>{RPR}<w:t xml:space="preserve">{body}</w:t></w:r>'
        '</w:p>'
    )


# (anchor substring, "after" | "before", [(speaker, body), ...])
OPS = [
    (
        "带着这样的思考，老师带领我们开展现场勘察",
        "after",
        [
            (
                "主讲：",
                "为了弄清楚现场到底缺什么，我们在老师带领下跑了三个地方。第一是进厂走访，"
                "［企业名与日期待补］，看到的是一条条窄通道，原料堆到齐腰，夜里只有两名师傅打着手电巡两轮。"
                "第二是公开报道，我们梳理了泉州市政府新闻发布会和现场记录，消防车进不去、浓烟里看不清火点，"
                "是被反复提到的两个词。第三是文件，我们把《关于加快应急机器人发展的指导意见》"
                "《现代化应急体系建设“十五五”规划》和《安全生产治本攻坚三年行动方案》打印出来逐条对照，"
                "国家要的方向很明确：机器人减人换人。三趟跑下来，得到的不是三个感想，是四个必须在设计里解决的问题。",
            ),
            (
                "主讲：",
                "方案做出来以后，我们又把它带回现场。［部署地点待补］，我们把机器狗放进真实的厂房通道跑了一遍，"
                "［连续运行天数与巡检次数待补］，看板由一名队员值守，全程只使用自建局域网，不接外网。"
                "企业给我们的反馈是：［原话待补］。这段视频是我们自己用手机拍的，没有剪辑。",
            ),
        ],
    ),
    (
        "（终端中编写并启动摄像头推流服务）",
        "after",
        [
            (
                "三号队员：",
                "推流通了，我接着演示识别到底是怎么发生的。屏幕上这段画面是我在厂房里用手机拍的，"
                "火焰用可控明火模拟。左边是原始画面，中间是模型框出来的火焰区域和置信度，右边是看板弹出的告警。"
                "模型跑在 RDK 本地，一帧［待实测］毫秒，不经过云端，也不依赖外网，"
                "告警推到看板，全链路 1.8 秒。",
            ),
        ],
    ),
    (
        "第六幕 整体演示（约4分钟）",
        "before",
        [
            (
                "主讲：",
                "在进入整体演示之前，我想先说三个我们没走通的做法。第一，一开始我们只想用 IK 把步态调稳，"
                "机器狗在平地上确实走得很好，但一遇到台阶和瓦砾就垮了，落脚点选不对，纯靠逆解补不回来，"
                "所以我们把它交给了 PPO。第二，仿真里跑得很漂亮的策略，搬到实机上会摔，"
                "原因是仿真地面和真实地面的摩擦、延迟对不上，我们最后用策略残差限幅加三步实机修正把它拉了回来。"
                "第三，最初识别、传输、展示全都挂在互联网上，一旦断网整条链路就断，"
                "后来我们改成 RDK 本地推理、自建局域网、本地看板，外部断网也能闭合。这三次失败，比三个成功更值钱。",
            ),
        ],
    ),
    (
        "回望三大痛点：覆盖难",
        "after",
        [
            (
                "主讲：",
                "把改造前后的账摆在一起，其实只有四行。夜间巡查，以前是两个人打着手电走两轮，"
                "现在机器狗可以连续巡；发现火情，以前靠人看见再层层上报，是分钟级，"
                "现在是边缘检测直接推看板，1.8 秒；能去的地方，以前人不敢进的区域就是空白，"
                "现在机器狗可以先进去看一眼；钱上面，中型园区一年省下约 12 万，［人工成本口径赛前补核］。",
            ),
            (
                "主讲：",
                "最后说人。这个项目不是四个人的项目。［参与学生人数待补］名同学先后参与，"
                "［择优人数待补］人进入集训，最后选出我们四个上场；"
                "［课程或社团名待补］把这些内容变成了常规训练，累计［学时待补］学时；"
                "［成果去向待补：软著、专利、奖状或企业证明］。比赛只是出口，真正留下来的是这套训练方法。",
            ),
        ],
    ),
]


def main() -> None:
    src = DOC.read_bytes()
    with zipfile.ZipFile(DOC) as zin:
        names = zin.namelist()
        xml = zin.read("word/document.xml").decode("utf-8")
        blobs = {n: zin.read(n) for n in names if n != "word/document.xml"}

    inserted = 0
    for anchor, where, paras in OPS:
        if anchor not in xml:
            raise SystemExit(f"anchor not found: {anchor[:20]}")
        # locate the paragraph containing the anchor
        idx = xml.index(anchor)
        p_start = xml.rindex("<w:p ", 0, idx)
        p_end = xml.index("</w:p>", idx) + len("</w:p>")
        block = "".join(para(sp, body) for sp, body in paras)
        if where == "after":
            xml = xml[:p_end] + block + xml[p_end:]
        else:
            xml = xml[:p_start] + block + xml[p_start:]
        inserted += len(paras)

    tmp = DOC.with_suffix(".tmp.docx")
    with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
        for name in names:
            if name == "word/document.xml":
                zout.writestr(name, xml.encode("utf-8"))
            else:
                zout.writestr(name, blobs[name])
    shutil.move(tmp, DOC)
    print(f"inserted {inserted} paragraphs into {DOC}")


if __name__ == "__main__":
    main()
