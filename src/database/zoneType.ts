// zone_table.json 的 zones[].type 枚举
// 新版CN数据把 type 从字符串（如 "MAINLINE"）换成了数字（如 1），
// 国际服（jp/en/kr）的 zone_table 仍是旧版字符串——
// 这里登记数值映射（按 zone id 对齐新旧两版数据推出，一一对应；数据里没有0和5），
// 读取时统一走 zoneTypeName 归一成字符串名，新旧两种格式都能用

export enum ZoneType {
  MAINLINE = 1,
  WEEKLY = 2,
  ACTIVITY = 3,
  GUIDE = 4,
  // 5 数据里不存在
  CAMPAIGN = 6,
  SIDESTORY = 7,
  BRANCHLINE = 8,
  ROGUELIKE = 9,
  CLIMB_TOWER = 10,
  MAINLINE_ACTIVITY = 11,
  MAINLINE_RETRO = 12,
}

//把 type 归一成字符串名：数字走枚举反查（ZoneType[1] === "MAINLINE"），
//字符串原样返回——兼容旧版/国际服数据；
//枚举里没有的未知数字退回字符串形式，调用方的字符串比较自然不命中
export const zoneTypeName = (type: number | string): string => {
  if(typeof type === "number"){
    return ZoneType[type] ?? String(type);
  }
  return type;
};
