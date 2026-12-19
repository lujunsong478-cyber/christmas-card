// ============================================================
// 圣诞贺卡配置文件 —— 只改这个文件，就能换照片和文字
// 改完保存，刷新 index.html 即可看到效果，不用碰主代码。
// ============================================================
window.CARD_USER_CONFIG = {

  // 浏览器标签页标题
  title: "圣诞书 · Merry Christmas",

  // 开场副标题
  introSub: "这一颗星 · 只为你亮",

  // 信件页小标题
  letterTitle: "给你的信",

  // 书封面文字
  coverText: "圣诞书",

  // 圣诞树页副标题
  treeSubtitle: "圣诞快乐",

  // 信件正文：一行一句，最后一行是落款
  letterLines: [
    "亲爱的朋友，",
    "愿这个冬天，",
    "所有的美好都如约而至。",
    "—— 你的朋友"
  ],

  // 结尾祝福页：一行一句，最后一行是落款
  blessingLines: [
    "亲爱的朋友，",
    "圣诞快乐。",
    "愿所有的美好，都如约而至。",
    "—— 你的朋友"
  ],

  // 结尾祝福页日期
  date: "2026.12.25",

  // 相册照片：把你的照片放进 photos/ 文件夹，再把路径写在这里
  // 建议 6 张，竖图效果最好（例如 600×750）
  photos: [
    "photos/photo-1.svg",
    "photos/photo-2.svg",
    "photos/photo-3.svg",
    "photos/photo-4.svg",
    "photos/photo-5.svg",
    "photos/photo-6.svg"
  ],

  // 礼物盒里的照片：3 个礼物盒各一张
  giftPhotos: [
    "photos/photo-1.svg",
    "photos/photo-2.svg",
    "photos/photo-3.svg"
  ],

  // 纪念日暗号：留空 = 不设暗号；填 3~8 位数字 = 拆信前要输暗号
  lockCode: ""

};
