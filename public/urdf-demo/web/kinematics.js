// 腿部运动学：从 model.json 推出每条腿的平面两连杆参数，并提供正向运动学和解析逆解。
// 纯函数，不依赖 three.js。坐标都在“髋关节父连杆坐标系”中表达，Z 向上。
import { quatMultiply, rotate } from '../lib/quat.mjs';
import { walkLinks } from '../lib/model-tree.mjs';

// 足端离地高度（米），对应源码 run_github_puppy.py 的 target[2] = .010 * scale
export const FOOT_CLEARANCE = 0.010;

const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const scale = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => scale(a, 1 / Math.sqrt(dot(a, a)));
const wrap = (angle) => ((((angle + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
const clamp = (x, [low, high]) => Math.min(Math.max(x, low), high);

// 每个连杆的原点在根连杆坐标系中的位置（关节角都取 0）
function linkOrigins(root) {
  const origins = new Map([[root.name, [0, 0, 0]]]);
  const go = (node, pos, quat) => {
    for (const c of node.children) {
      const next = add(pos, rotate(quat, c.joint.pos));
      origins.set(c.name, next);
      go(c, next, quatMultiply(quat, c.joint.quat));
    }
  };
  go(root, [0, 0, 0], [1, 0, 0, 0]);
  return origins;
}

// 由 model.json 的一条 legs 记录推出这条腿的参数
export function makeLeg(model, legEntry) {
  let hip = null;
  let knee = null;
  let parent = null;
  walkLinks(model.root, (node) => {
    for (const c of node.children) {
      if (c.joint?.name === legEntry.hip) {
        hip = c.joint;
        parent = node.name;
      }
      if (c.joint?.name === legEntry.knee) knee = c.joint;
    }
  });
  if (hip?.type !== 'revolute' || knee?.type !== 'revolute') {
    throw new Error(`腿「${legEntry.name}」的关节 ${legEntry.hip}、${legEntry.knee} 必须都是可动关节`);
  }

  const upper = rotate(hip.quat, knee.pos); // 关节角为 0 时的上连杆向量
  const lower = rotate(hip.quat, rotate(knee.quat, legEntry.foot)); // 关节角为 0 时的下连杆向量
  const axis = unit(rotate(hip.quat, hip.axis)); // 髋轴和膝轴平行，都在髋关节父连杆坐标系中
  // 平面基：e1 取竖直方向在垂直于轴的平面内的投影，e2 = axis × e1。
  // 髋轴为 +X 时 (e1, e2) = (Z, -Y)，所以平面坐标 (a, b) 里 b 轴指向机身前方。
  const e1 = unit(add([0, 0, 1], scale(axis, -axis[2])));
  const e2 = cross(axis, e1);
  const both = add(upper, lower);
  return {
    name: legEntry.name,
    hip,
    knee,
    hipPos: hip.pos,
    axis,
    e1,
    e2,
    up: e1, // 平面基的两个方向，步态用它把“前进”“抬起”换算到这个坐标系里
    forward: e2,
    axial: dot(both, axis), // 足端偏离髋平面的轴向距离，不随关节角变化
    L1: Math.hypot(dot(upper, e1), dot(upper, e2)),
    phi1: Math.atan2(dot(upper, e2), dot(upper, e1)),
    L2: Math.hypot(dot(lower, e1), dot(lower, e2)),
    phi2: Math.atan2(dot(lower, e2), dot(lower, e1)),
    // 地面在父连杆坐标系中的高度：根坐标系的 Z = 0 就是地面
    groundZ: -linkOrigins(model.root).get(parent)[2],
  };
}

// 正向运动学：给定关节角，返回足端位置（髋关节父连杆坐标系）
export function footForward(leg, q1, q2) {
  const a1 = leg.phi1 + q1;
  const a2 = leg.phi2 + q1 + q2;
  const along = (angle, length) => add(scale(leg.e1, length * Math.cos(angle)), scale(leg.e2, length * Math.sin(angle)));
  return add(add(leg.hipPos, scale(leg.axis, leg.axial)), add(along(a1, leg.L1), along(a2, leg.L2)));
}

// home 位置：足端正对髋轴心下方（同 Y），离地 FOOT_CLEARANCE
export function standTarget(leg) {
  return add(
    add(leg.hipPos, scale(leg.axis, leg.axial)),
    scale(leg.e1, leg.groundZ + FOOT_CLEARANCE - leg.hipPos[2]),
  );
}

// 解析逆解：返回 [q1, q2]。目标够不着时把腿朝目标方向伸直；结果截断在关节限位内。
export function solveLeg(leg, target) {
  const v = [target[0] - leg.hipPos[0], target[1] - leg.hipPos[1], target[2] - leg.hipPos[2]];
  const a = dot(v, leg.e1);
  const b = dot(v, leg.e2);
  const d = Math.min(Math.max(Math.hypot(a, b), Math.abs(leg.L1 - leg.L2) + 1e-9), leg.L1 + leg.L2);
  const theta = Math.atan2(b, a);
  const alpha = Math.acos(clamp((leg.L1 ** 2 + d ** 2 - leg.L2 ** 2) / (2 * leg.L1 * d), [-1, 1]));
  // 上连杆方向有两个候选解，关于“髋—足连线”互为镜像。取膝盖在“髋—目标连线”逆时针一侧的那个；
  // 站立和步态的目标都在髋平面下方，这一侧就是后方（机身 +Y），与源码站立 IK 从零位迭代
  // 收敛到的构型一致，对应判据 a * knee_b - b * knee_a > 0。目标高于髋部时该判据不再选后方解，
  // 但步态不会走到那个区域（且那里的表现反而更稳：两个解里截断更少的一个被选中）。
  const kneeAt = (angle) => [leg.L1 * Math.cos(angle), leg.L1 * Math.sin(angle)];
  const candidate = kneeAt(theta - alpha);
  const a1 = a * candidate[1] - b * candidate[0] > 0 ? theta - alpha : theta + alpha;
  const [ka, kb] = kneeAt(a1);
  const a2 = Math.atan2(b - kb, a - ka);
  const q1 = wrap(a1 - leg.phi1);
  return [clamp(q1, leg.hip.range), clamp(wrap(a2 - leg.phi2 - q1), leg.knee.range)];
}
