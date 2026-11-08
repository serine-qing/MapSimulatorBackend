import { isHugeEnemy } from "../function/EnemyHelper";
import express from "express";
const router = express.Router();
import { ParsedEnemy, EnemyRef, EnemyData, LocalEnemyData } from "@/interface/enemy";
const enemyData: ParsedEnemy[] = require ("../database/enemyData.json");

//默认是否处于<近地悬浮>：读CN能力文本判定（语言无关，页面切英日韩判定不变）
//正则在全量34个含"近地悬浮"的敌人上验证过（23真/11假），只认三种"出生即悬浮"形态：
//  ^近地悬浮[，、；。] 或整条就是裸词 —— "近地悬浮" / "近地悬浮，生命值低于一半时失去…"
//  初始处于近地悬浮 —— 明示初始悬浮（enemy_2108_dypryg）
//  重新获得近地悬浮 —— "重新"预设原本就有（enemy_2109_dypry2）
//条件悬浮全被排除："获得近地悬浮"（enemy_1538_ymmons二形态）、
//  "XX时获得"（气球满/石盾/首次被阻挡/移动速度高于初始值等）、
//  "受到伤害时飞行"（enemy_2140_shsgzd 起飞循环，默认在地上）
const DEFAULT_NEAR_FLY_RE = /^近地悬浮(?:$|[，、；。])|初始处于近地悬浮|重新获得近地悬浮/;
const isDefaultNearFly = (abilityList: any): boolean => {
  if(!Array.isArray(abilityList)) return false;
  return abilityList.some((ability: any) => {
    const text = (ability?.text || "").replace(/<[^>]*>/g, "");   //去掉<$ba.float>等富文本标签
    return DEFAULT_NEAR_FLY_RE.test(text);
  });
};

const getEnemyData  = (enemyRefs:EnemyRef[], lang: "CN" | "JP" | "EN" | "KR"): LocalEnemyData[] => {
  const enemyDatas: LocalEnemyData[] = [];
  enemyRefs.forEach((enemyRef: EnemyRef) => {

    const find = enemyData.find( (e: any) =>{
      return enemyRef.id === e.Key;
    })
    if(find){
      const localEnemyData: LocalEnemyData = {
        ...find.Levels[enemyRef.level],
        name: find[`${lang}Name`],
        abilityList: find[`${lang}AbilityList`],
        description: find[`${lang}Description`],
        damageType: find.damageType ?? [],
        nearFly: isDefaultNearFly(find.CNAbilityList)
      }
      enemyDatas.push(localEnemyData);
    }else{
      console.error(`${enemyRef}未找到`)
    }
  })

  return enemyDatas;
}

router.post("/data", (req: any, res: any) => {
  const EnemyRefs: EnemyRef[] = req.body?.enemyRefs;
  const language: "CN" | "JP" | "EN" | "KR" = req.body?.language || "CN";
  const EnemyDatas: LocalEnemyData[] = getEnemyData(EnemyRefs, language);
  res.send({
    data: { EnemyDatas }
  })
})

export default router;
