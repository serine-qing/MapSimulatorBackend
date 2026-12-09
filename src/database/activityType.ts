// activity_table.json 的 basicInfo[].type 枚举
// 新版数据把 type 从字符串（如 "ENEMY_DUEL"）换成了数字（如 52），
// 这里登记新版的全部数值（与旧字符串一一对应，数据里没有61）；
// 读取时统一走 activityTypeName 归一成字符串名，新旧两种数据格式都能用

export enum ActivityType {
  DEFAULT = 0,
  MISSION_ONLY = 1,
  CHECKIN_ONLY = 2,
  CHECKIN_ALL_PLAYER = 3,
  TYPE_ACT3D0 = 4,
  TYPE_ACT4D0 = 5,
  TYPE_ACT5D0 = 6,
  TYPE_ACT5D1 = 7,
  COLLECTION = 8,
  AVG_ONLY = 9,
  TYPE_ACT9D0 = 10,
  TYPE_ACT12SIDE = 11,
  TYPE_ACT13SIDE = 12,
  TYPE_ACT17SIDE = 13,
  LOGIN_ONLY = 14,
  MINISTORY = 15,
  ROGUELIKE = 16,
  PRAY_ONLY = 17,
  MULTIPLAY = 18,
  MULTIPLAY_VERIFY2 = 19,
  TYPE_ACT17D7 = 20,
  GRID_GACHA = 21,
  GRID_GACHA_V2 = 22,
  INTERLOCK = 23,
  APRIL_FOOL = 24,
  BOSS_RUSH = 25,
  TYPE_ACT20SIDE = 26,
  FLOAT_PARADE = 27,
  TYPE_ACT21SIDE = 28,
  MAIN_BUFF = 29,
  TYPE_ACT24SIDE = 30,
  FLIP_ONLY = 31,
  TYPE_ACT25SIDE = 32,
  CHECKIN_VS = 33,
  SWITCH_ONLY = 34,
  TYPE_ACT27SIDE = 35,
  UNIQUE_ONLY = 36,
  MAINLINE_BP = 37,
  TYPE_ACT42D0 = 38,
  TYPE_ACT29SIDE = 39,
  BLESS_ONLY = 40,
  CHECKIN_ACCESS = 41,
  YEAR_5_GENERAL = 42,
  TYPE_ACT35SIDE = 43,
  VEC_BREAK = 44,
  TYPE_ACT36SIDE = 45,
  TYPE_ACT38SIDE = 46,
  AUTOCHESS_VERIFY1 = 47,
  CHECKIN_VIDEO = 48,
  ARCADE = 49,
  MULTIPLAY_V3 = 50,
  TYPE_MAINSS = 51,
  ENEMY_DUEL = 52,
  VEC_BREAK_V2 = 53,
  TYPE_ACT42SIDE = 54,
  TYPE_ACT44SIDE = 55,
  HALFIDLE_VERIFY1 = 56,
  TYPE_ACT45SIDE = 57,
  TEAM_QUEST = 58,
  RECRUIT_ONLY = 59,
  TYPE_ACT46SIDE = 60,
  // 61 数据里不存在
  ARK_HUB = 62,
  ACT_FOOTBALL = 63,
  TYPE_ACT53SIDE = 64,
  TYPE_ACT54SIDE = 65,
  ACT_DP = 66,
  REWARD_ONLY = 67,
  AUTOCHESS = 68,
  TYPE_ACT55SIDE = 69,
}

//把 type 归一成字符串名：数字走枚举反查（ActivityType[52] === "ENEMY_DUEL"），
//字符串原样返回——兼容旧版 activity_table.json；
//枚举里没有的未知数字退回字符串形式，调用方的字符串比较自然不命中
export const activityTypeName = (type: number | string): string => {
  if(typeof type === "number"){
    return ActivityType[type] ?? String(type);
  }
  return type;
};
