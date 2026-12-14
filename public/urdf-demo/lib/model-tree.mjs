// 遍历 model.json 的连杆树。提取脚本、预览页和测试共用。

// 深度优先访问每个连杆节点。
export function walkLinks(node, visit) {
  visit(node);
  for (const child of node.children) walkLinks(child, visit);
}

// 按文档顺序返回所有可动关节。
export function collectJoints(root) {
  const joints = [];
  walkLinks(root, (node) => {
    if (node.joint?.type === 'revolute') joints.push(node.joint);
  });
  return joints;
}

// 按文档顺序返回所有网格项。
export function collectMeshes(root) {
  const meshes = [];
  walkLinks(root, (node) => meshes.push(...node.meshes));
  return meshes;
}

// 按名字找连杆节点，找不到返回 null。
export function findLink(root, name) {
  let found = null;
  walkLinks(root, (node) => {
    if (node.name === name) found = node;
  });
  return found;
}

// 统计连杆数、可动关节数和网格数。
export function tallyModel(root) {
  let links = 0;
  walkLinks(root, () => { links += 1; });
  return { links, joints: collectJoints(root).length, meshes: collectMeshes(root).length };
}
