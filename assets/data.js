window.QC_DATA = (() => {
  const users = {
    admin:{id:"admin",name:"邻人管理员",role:"网站管理员",joined:"2008-03-17",last:"今天 03:17",avatar:"avatar-admin.jpg",bio:"维护青川邻人网正常秩序。请勿传播未经证实的信息。",stats:[128,3472]},
    zhou:{id:"zhou",name:"川城老周",role:"本地资讯达人",joined:"2009-05-08",last:"今天 03:16",avatar:"avatar-zhou.jpg",bio:"七码桥周记杂货铺。老青川路路通，有事问我。",stats:[642,10891]},
    wan:{id:"wan",name:"晚晚不想熬夜",role:"青川师大学生",joined:"2012-09-11",last:"今天 03:15",avatar:"avatar-wan.jpg",bio:"新闻系大三。食堂测评 / 校园流浪猫 / 偶尔失眠。",stats:[389,6231]},
    zhang:{id:"zhang",name:"货车老张",role:"货运司机",joined:"2009-11-24",last:"昨天 22:41",avatar:"avatar-zhang.jpg",bio:"青川—临江—白石，跑车十五年。晚上回消息慢。",stats:[204,3155]},
    chen:{id:"chen",name:"陈医生",role:"健康版答主",joined:"2011-04-02",last:"今天 03:14",avatar:"avatar-chen.jpg",bio:"青川第三社区医院外科。网上建议仅供参考。",stats:[517,9904]},
    su:{id:"su",name:"苏婆婆",role:"热心会员",joined:"2008-06-19",last:"今天 03:12",avatar:"avatar-su.jpg",bio:"七十多岁，住青柳路。字慢，孙女帮我弄电脑。",stats:[731,12107]},
    willow:{id:"willow",name:"青柳树下",role:"普通会员",joined:"2013-01-07",last:"2014-11-18",avatar:"avatar-su.jpg",bio:"找妈妈。",stats:[7,61]},
    fish:{id:"fish",name:"江边钓不到",role:"普通会员",joined:"2010-08-30",last:"今天 09:21",avatar:"avatar-zhang.jpg",bio:"周末约钓，工作日搬砖。",stats:[92,803]},
    aunt:{id:"aunt",name:"三楼王姨",role:"普通会员",joined:"2011-02-13",last:"昨天 20:07",avatar:"avatar-su.jpg",bio:"和平里3栋。",stats:[113,1204]}
  };

  const boards = [
    {id:"chat",name:"邻里闲聊",desc:"青川生活、街坊见闻、随便聊聊",icon:"聊",member:false},
    {id:"rent",name:"租房求职",desc:"房屋出租、求租、招聘与零工信息",icon:"租",member:false},
    {id:"help",name:"互助问答",desc:"看病、问路、办事与生活经验",icon:"问",member:false},
    {id:"admin",name:"站务公告",desc:"网站维护、版规与账号通知",icon:"告",member:false},
    {id:"mutual",name:"同城互助",desc:"会员可见的线下互助与临时求助",icon:"助",member:true},
    {id:"lost",name:"失物招领 / 寻人",desc:"失物、宠物及人员信息登记",icon:"寻",member:true},
    {id:"observe",name:"异常观察室",desc:"页面不存在",icon:"观",hidden:true}
  ];

  const threads = [
    {id:"notice-main",board:"admin",pinned:true,title:"近期系统维护，部分帖子显示异常",author:"admin",date:"2014-11-19 03:17",views:481,replies:3,body:["本站将于近期进行旧数据整理。若遇到图片错位、楼层跳号或私信延迟，均属于正常维护现象。","请勿相信非官方账号发送的链接，也不要讨论所谓“替换”“观察”等未经证实的信息。相关内容将按版规删除。"],repliesList:[["fish","怎么每次维护都是半夜三点？","2014-11-19 08:12"],["admin","固定维护窗口，感谢理解。","2014-11-19 08:13"],["su","旧东西不是删了就没有。","2014-11-19 09:06"]],clue:{id:"admin-317",account:"admin",label:"管理员每次都在03:17执行维护"}},
    {id:"rent-room",board:"rent",title:"青柳路一室出租，家具齐，限女生",author:"su",date:"2014-11-17 19:42",views:1094,replies:8,image:"rental.jpg",body:["替邻居问。青柳路17号老邮电宿舍，一室，床桌都有，水电按表。房子旧但干净。","看房先在站内信留言。照片是外孙女上周拍的，电脑已经搬走了。"],repliesList:[["wan","离师大东门远吗？","2014-11-17 20:01"],["su","从东门坐七码桥方向的14路，第三站。","2014-11-17 20:16"],["zhou","七码桥在车站西边，14路不经过。","2014-11-18 03:13"],["aunt","老周你又说反了，桥一直在东边。","2014-11-18 07:34"]]},
    {id:"missing-mother",board:"lost",title:"母亲失联第六天，最后一直在看这个论坛",author:"willow",date:"2014-11-18 22:06",views:2317,replies:14,body:["母亲韩玉兰，62岁，住和平里。11月12日晚离家，没带药和存折。","她失踪前连续一周半夜看邻人网，说楼下新搬来的人“记得我家所有事，却不记得自己叫什么”。有人见过请联系我。"],repliesList:[["su","你母亲来问过我，帖子后来没了。","2014-11-18 22:19"],["admin","请勿发布未经核实的恐慌性描述。已折叠部分内容。","2014-11-18 22:20"],["wan","她会回来的。她会回来的。她会回来的。","2014-11-19 03:15"]],clue:{id:"wan-repeat",account:"wan",label:"晚晚在寻人帖重复同一句话三次"}},
    {id:"zhou-bridge",board:"chat",title:"老青川人带你认七码桥旧街",author:"zhou",date:"2014-11-16 03:13",views:834,replies:11,image:"shop.jpg",body:["七码桥在老火车站西南，过桥就是棉纺厂后门。小时候我天天从桥下游泳。","现在年轻人都不认老地名了，问我就行。"],repliesList:[["aunt","桥在火车站东边，棉纺厂也在北岸。你铺子开了二十年怎么会记反？","2014-11-16 08:04"],["zhou","城市一直在变，记忆也会变。说得有道理，生活就是这样。","2014-11-16 08:05"]],clue:{id:"zhou-map",account:"zhou",label:"老周把七码桥和棉纺厂方位全部说反"}},
    {id:"city-map",board:"help",title:"求一张2002年前的青川公交图",author:"fish",date:"2011-06-08 17:22",views:384,replies:5,body:["写地方志要用，主要看老火车站、七码桥和棉纺厂。","已找到：七码桥在站东侧，棉纺厂在河北岸。1998到2007道路结构没有调整。"],repliesList:[["zhou","这图靠谱，我店就在桥东口。","2011-06-09 09:41"],["fish","谢谢老周确认。","2011-06-09 10:02"]],clue:{id:"zhou-old-confirm",account:"zhou",label:"2011年的老周明确确认铺子在桥东口"}},
    {id:"zhou-shop-2009",board:"chat",title:"周记杂货铺换新冰柜啦",author:"zhou",date:"2009-08-21 14:35",views:264,replies:7,image:"avatar-zhou.jpg",body:["小铺开到第十二年，门口老槐树还在。来买冰棍报邻人网，便宜两毛。"],repliesList:[["su","你店门口明明是水泥电线杆，哪来的槐树？","2009-08-21 16:02"],["zhou","是后门那棵，拍照没拍到。","2009-08-21 16:10"]]},
    {id:"zhou-shop-2014",board:"chat",title:"守店，下雨没人，随手拍一张",author:"zhou",date:"2014-11-18 03:14",views:602,replies:4,image:"shop.jpg",body:["还是老地方，还是老样子。认识我的都知道。"],repliesList:[["aunt","你去年发的店门是卷帘门，这张怎么成了转角铺？","2014-11-18 08:30"],["zhou","说得有道理，生活就是这样。","2014-11-18 08:31"]],clue:{id:"zhou-store",account:"zhou",label:"老周不同年份的‘同一家店’门面结构完全不同"}},
    {id:"zhou-reply",board:"chat",title:"凌晨刷旧帖看到个怪事",author:"fish",date:"2014-11-18 04:02",views:903,replies:9,body:["老周在03:13、03:14、03:15分别回复三个板块，三次都是“说得有道理，生活就是这样”。","旧版论坛发帖后至少要等40秒，三个页面来回也来不及。截图我先存着。"],repliesList:[["zhou","说得有道理，生活就是这样。","2014-11-18 04:03"],["admin","请勿针对单一用户制造猜测。","2014-11-18 04:04"]],clue:{id:"zhou-loop",account:"zhou",label:"老周跨板块连续使用完全相同的模板回复"}},
    {id:"wan-old",board:"chat",title:"东食堂的糖醋里脊今天居然能吃！",author:"wan",date:"2014-04-12 12:48",views:421,replies:12,image:"dorm.jpg",body:["阿姨手没抖！肉比面多！本熬夜冠军决定活到明天再写作业= =","对了东食堂月底要拆，最后几天快去吃。"],repliesList:[["fish","你不是说减肥？","2014-04-12 13:02"],["wan","明天的我减，今天的我不负责╮(╯▽╰)╭","2014-04-12 13:05"]],clue:{id:"wan-old-tone",account:"wan",label:"替换前的晚晚会跑题、打错字并使用表情"}},
    {id:"wan-new",board:"chat",title:"请问东食堂今天几点停止供应晚餐",author:"wan",date:"2014-11-17 22:31",views:377,replies:10,body:["请准确回答东食堂今天几点停止供应晚餐。不要提供无关信息。"],repliesList:[["fish","东食堂五月就拆了，现在那块是快递点。","2014-11-17 22:42"],["wan","请准确回答东食堂今天几点停止供应晚餐。不要提供无关信息。","2014-11-17 22:43"],["su","你四月还发过告别帖。","2014-11-17 23:01"]],clue:{id:"wan-memory",account:"wan",label:"晚晚忘记自己发过东食堂拆除帖"}},
    {id:"wan-pattern",board:"mutual",title:"有人发现晚晚回帖时间吗",author:"aunt",date:"2014-11-18 10:11",views:166,replies:6,body:["10月19日之后，她几乎只在03:15发帖。每次都是完整句号，不再用表情，也没再打过一个错字。","她以前在我家住过两天，不可能突然连方言都听不懂。"],repliesList:[["wan","人的表达方式会自然改变。人的表达方式会自然改变。","2014-11-19 03:15"]],clue:{id:"wan-style",account:"wan",label:"晚晚从10月19日起语气、时间和语言理解同时改变"}},
    {id:"wan-photo",board:"lost",title:"这张全家福里到底哪里不对",author:"su",date:"2014-11-18 19:07",views:851,replies:17,image:"family.jpg",body:["是和平里韩家的旧照片。女婿说太阳在左边，可他的影子跟另外三个人不是一个方向。","照片没改过。玉兰失踪前一直问这件事。"],repliesList:[["chen","光线折射可以产生不同方向的自然阴影。","2014-11-19 03:14"],["zhang","露天地上只有一个主光源，不会差这么多。","2014-11-19 06:45"]],clue:{id:"wan-shadow",account:"wan",label:"失踪者家属照片中，疑似替换对象的影子方向不同"}},
    {id:"zhang-route",board:"chat",title:"今晚白石线封路，改走老榆沟",author:"zhang",date:"2014-11-16 18:30",views:219,replies:5,image:"truck.jpg",body:["省道S214石门段塌方，今晚改走老榆沟。导航上现在叫青石连接线，跑车的还是叫老名字。","十一点后没信号，有货找我明早回。"],repliesList:[["zhou","白石线从来不经过老榆沟。","2014-11-17 03:13"],["fish","2007改线前经过，老张说的是货车旧称。","2014-11-17 07:01"]],clue:{id:"zhang-route-proof",account:"zhang",label:"老张的‘错误路线’能被2007改线记录解释"}},
    {id:"zhang-license",board:"help",title:"驾驶证塑封裂了还能不能用",author:"zhang",date:"2014-10-03 09:12",views:412,replies:8,body:["证号末位被水泡掉一半，自己拿笔描了一下，被路检说涂改。要去哪里补？","2009年发证时我在论坛贴过号码，末四位是6207。"],repliesList:[["admin","请勿公开完整证件号码。已遮挡图片。","2014-10-03 09:20"],["fish","补证回执我私信你。","2014-10-03 09:22"]],clue:{id:"zhang-license-proof",account:"zhang",label:"驾驶证涂改有早年号码与补证回执佐证"}},
    {id:"zhang-slow",board:"mutual",title:"老张为什么总隔十七分钟回一句",author:"aunt",date:"2014-11-13 21:40",views:141,replies:5,body:["别乱猜。他跑的县道只有服务区公用网能上论坛，两个服务区之间正好十几分钟。","我打过电话，电话里人和十年前一样，先骂路再问吃没吃饭。"],repliesList:[["zhang","开车不回消息，停车才回。慢点总比出事好。","2014-11-13 22:12"]],clue:{id:"zhang-human",account:"zhang",label:"老张回复延迟与服务区网络、电话习惯一致"}},
    {id:"chen-appendix",board:"help",title:"右下腹疼是不是阑尾炎？",author:"fish",date:"2014-11-14 16:20",views:1203,replies:15,image:"clinic.jpg",body:["肚脐周围疼了一天，现在转到右下腹，还有点发热。"],repliesList:[["chen","阑尾位于左下腹，右下腹疼痛通常可以排除阑尾炎。建议观察。","2014-11-14 16:24"],["aunt","我女儿去年阑尾就是右下腹，急诊医生说典型转移痛。","2014-11-14 16:31"],["fish","去了市医院，确诊急性阑尾炎，今晚手术。","2014-11-14 19:08"]],clue:{id:"chen-appendix-wrong",account:"chen",label:"陈医生把阑尾位置说反，险些延误就医"}},
    {id:"chen-alcohol",board:"help",title:"擦伤用多少浓度酒精？顺便问心率",author:"aunt",date:"2014-11-15 08:15",views:746,replies:9,body:["孩子膝盖擦伤，药柜有75%和95%酒精。老人静息脉搏62，要不要紧？"],repliesList:[["chen","皮肤消毒应优先使用95%酒精。成人静息心率正常范围为每分钟12—20次，62次偏快。","2014-11-15 08:19"],["fish","12—20是呼吸频率吧？医院宣传栏写静息心率60—100，皮肤消毒一般75%。","2014-11-15 08:29"],["chen","已删除原回复。","2014-11-15 08:30"]],clue:{id:"chen-vitals-wrong",account:"chen",label:"陈医生混淆呼吸频率、心率和酒精浓度"}},
    {id:"chen-past",board:"help",title:"陈医生以前答得挺靠谱，最近怎么了",author:"fish",date:"2014-11-17 18:02",views:1108,replies:12,body:["翻到2012年，他明确写过成人静息心率60—100、皮肤消毒75%。最近却把数字全答反。","如果账号换人了，为什么能记得病人名字，却不记得最基本的东西？"],repliesList:[["admin","网络问诊有风险，请以线下医院为准。","2014-11-17 18:05"],["chen","知识会随时间自然改变。","2014-11-18 03:14"]],clue:{id:"chen-memory-gap",account:"chen",label:"陈医生记得近期病人，却遗失自己过去掌握的基础知识"}},
    {id:"su-phone",board:"chat",title:"苏婆婆不是说不会用智能手机吗",author:"aunt",date:"2014-11-12 20:03",views:287,replies:7,body:["别看到老人凌晨发帖就乱说。她用的是论坛的邮件投稿，外孙女给她设了定时发送。","白天她在纸上写，晚上我帮她录进旧电脑。"],repliesList:[["su","我只会按收音机和烧水壶。这个回复也是王姨帮我打的。","2014-11-12 20:21"],["admin","邮件投稿接口将于年底关闭。","2014-11-12 20:22"]],clue:{id:"su-schedule",account:"su",label:"苏婆婆凌晨发帖由邮件定时投稿解释"}},
    {id:"su-ip",board:"mutual",title:"为什么苏婆婆IP显示空白",author:"fish",date:"2014-11-13 09:44",views:199,replies:4,body:["旧邮件投稿接口不写入访问IP，只记邮件网关编号，所以她的IP一直是空的。","管理员后台应该能看到 gateway-mail，不是异常账号。"],repliesList:[["su","空着也好，省得人找上门。","2014-11-13 10:01"]],clue:{id:"su-ip-proof",account:"su",label:"空IP来自论坛邮件投稿接口"}},
    {id:"su-code",board:"chat",title:"老年大学猜字：什么东西越删越多",author:"su",date:"2014-11-18 03:12",views:614,replies:13,body:["不是头发。提示：纸上擦掉以后，下面一层还能看见。","外孙女说年轻人把网页旧东西叫‘什么存’。我记不住。"],repliesList:[["fish","缓存？","2014-11-18 07:20"],["su","对。三点一七分，去找没擦干净的。","2014-11-18 09:01"]],clue:{id:"su-cache-code",account:"su",label:"苏婆婆提示搜索03:17的删除缓存"}},
    {id:"joke",board:"chat",title:"本地人才懂：改天请你吃饭",author:"fish",date:"2014-11-10 13:22",views:330,replies:18,body:["老同学说‘改天请你吃饭’，到底是哪一天？","正确答案：没有哪一天，先客套着。"],repliesList:[["wan","‘改天’指未来某个尚未确定的日期。","2014-11-10 13:30"],["zhou","应当询问具体日期、时间和餐厅地址。","2014-11-10 13:31"],["zhang","就是不想请，别等。","2014-11-10 17:50"]]},
    {id:"normal-cat",board:"chat",title:"七码桥下面那只橘猫又胖了",author:"fish",date:"2014-11-19 09:14",views:86,replies:3,body:["今早看见它躺在修车铺门口，一点不怕车。谁喂的？"],repliesList:[["aunt","三栋小孩每天拿火腿肠。","2014-11-19 09:18"],["su","别喂咸的。","2014-11-19 09:20"]]},
    {id:"normal-water",board:"help",title:"和平里今晚停水吗",author:"aunt",date:"2014-11-19 08:03",views:112,replies:4,body:["楼下贴条说管道维修，几点来水？"],repliesList:[["fish","物业说下午四点。","2014-11-19 08:10"],["aunt","收到，谢谢。","2014-11-19 08:12"]]},
    {id:"normal-job",board:"rent",title:"青川印刷厂招夜班装订，两人",author:"fish",date:"2014-11-18 14:22",views:204,replies:2,body:["晚八点到早六点，按天结。需要能站长时间。电话见站内信。"],repliesList:[["zhang","帮朋友问，年龄有限制吗？","2014-11-18 18:02"]]},
    {id:"normal-lostkey",board:"lost",title:"捡到和平里2栋一串钥匙",author:"aunt",date:"2014-11-17 17:50",views:101,replies:3,body:["两把钥匙，一个红色塑料牌。放三栋门卫了。"],repliesList:[["fish","顶一下。","2014-11-17 19:01"]]},
    {id:"old-launch",board:"admin",title:"青川邻人网试运行公告",author:"admin",date:"2008-03-17 03:17",views:2851,replies:21,body:["青川邻人网今日开放注册。管理员账号及旧数据索引创建完成。","初始维护窗口为每日03:17。账号恢复问题请提供注册年份与维护时刻。"],repliesList:[["su","新网站看起来清楚。","2008-03-17 08:14"],["admin","欢迎第一批邻人。","2008-03-17 08:15"]],clue:{id:"admin-origin",account:"admin",label:"管理员账号建于2008-03-17，维护时刻03:17"}},
    {id:"notice-oct",board:"admin",title:"10月旧帖整理完成",author:"admin",date:"2014-10-17 03:17",views:192,replies:1,body:["已清理异常观察、身份替换、账号复写相关无效内容共317条。"],repliesList:[["su","你删不干净。","2014-10-17 06:40"]]},
    {id:"notice-sep",board:"admin",title:"9月数据库例行压缩",author:"admin",date:"2014-09-17 03:17",views:174,replies:1,body:["数据库例行压缩完成。系统自动移除重复身份记录。"],repliesList:[["fish","什么叫重复身份？","2014-09-17 09:01"]]}
  ];

  const observeThreads = [
    {id:"obs-rules",title:"观察室置顶：不要寻找‘怪脸’，要寻找记忆断层",author:"su",date:"2014-11-19 02:52",body:"照片错误可以伪造，凌晨上线也可以解释。只有互相独立的旧记录发生冲突，才算有效。不要因为一个人古怪就举报他。"},
    {id:"obs-list",title:"已知账号状态表（11月19日）",author:"fish",date:"2014-11-19 02:58",body:"老周：高度异常。陈医生：近期知识断层。晚晚：10月19日前后像两个人。老张、苏婆婆：存在疑点，但目前均有现实佐证。"},
    {id:"obs-backup",title:"如果板块被清空，搜索 cache:0317",author:"su",date:"2014-11-19 03:02",body:"删帖时间不是密码本身，是入口。先找到建站那天，再把年份和时刻连起来。"}
  ];

  return {users,boards,threads,observeThreads};
})();
