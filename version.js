window.YOUDAN_LATEST = {
  /* ========== 一、版本号部分 ========== */
  // 版本代码：整数，发新版就 +1。
  versionCode: 3,

  // 版本名称：给人看的
  versionName: "1.1",

  // 新版下载地址：换网盘了就改这一行
  url: "https://www.guangyapan.com/s/1976192981580533772_axOo42EnjSHe0vc8",

  // 更新说明：一行一条
  notes: [
    "新增分享到网盘",
    "去掉 7 天备份提醒"
  };

  /* ========== 二、公告部分 ========== */
  notice: {
    // 开关：true 会弹，false 不弹
    enabled: false,

    // 编号：每次发新公告改一下，改了才会重新弹
    id: "n20261205-1",

    // 标题
    title: "📢 公告",

    // 正文，换行打 \n
    text: "本周六下午维护，请提前备份。",

    // "once" 只弹一次 / "day" 每天一次 / "always" 每次启动
    freq: "once"
  }