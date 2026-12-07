/* Content data and translations — Personal site of Huang Xiaopeng */
const DATA = {
  edu: {
    zh: [
      { date: "2027.09 – 2028.09", title: "都柏林大学（UCD）· 工程管理硕士", sub: "MEngSc Engineering Management · 已获条件录取（2026.10），QS 2027 世界大学排名前 100", pts: [] },
      { date: "2025.09 – 至今", title: "广州华立学院 · 机械设计制造及其自动化（本科）", sub: "GPA 3.97 / 5.00（90.34 / 100）", pts: ["主修：机械原理、机械设计、液压与气压传动、机电传动控制等"] },
      { date: "2022.09 – 2025.06", title: "广东水利电力职业技术学院 · 数字化设计与制造技术（专科）", sub: "GPA 4.25 / 5.00（90.26 / 100）", pts: ["主修：机械制图与 AutoCAD、机械制造工艺学、CAE 有限元分析等"] }
    ],
    en: [
      { date: "09/2027 – 09/2028", title: "University College Dublin (UCD) · MEngSc Engineering Management", sub: "Conditional offer (Oct 2026) · QS World University Top 100, 2027", pts: [] },
      { date: "09/2025 – Present", title: "Guangzhou Huali College · B.Eng. Mechanical Design, Manufacturing & Automation", sub: "GPA 3.97 / 5.00 (90.34 / 100)", pts: ["Courses: Theory of Machines, Machine Design, Hydraulic & Pneumatic Transmission, Electromechanical Control"] },
      { date: "09/2022 – 06/2025", title: "Guangdong Polytechnic of Water Resources and Electric Engineering · Diploma", sub: "Digital Design and Manufacturing Technology · GPA 4.25 / 5.00 (90.26 / 100)", pts: ["Courses: Engineering Drawing & AutoCAD, Manufacturing Technology, CAE Finite Element Analysis"] }
    ]
  },
  exp: {
    zh: [
      { date: "2026.08 – 至今", title: "深圳科创学院（InnoX）· 项目中心实验室实习生", sub: "硬件孵化平台 · 原型实验室", pts: [
        "负责原型实验室日常运行与维护，落实 7S 管理规范，支持学院硬件创业团队的产品开发与设计项目",
        "使用 FDM / SLA / SLS 3D 打印与 CNC 设备制作功能样机并快速迭代；通过打印排期与资源优化，样机质量提升 20% 以上，设备利用率提升 30% 以上",
        "参与斯坦福大学 BOSP 计划学术交流，与国际学生团队合作完成产品设计与样机制作；面向可制造性提出改进建议，样机结构强度提升 30% 以上，打印效率提升 50% 以上",
        "协助沙特国王科技大学（KAUST）创新船项目完成 FDM / SLA / SLS 样机制作、测试与改进，样件结构强度提升 30% 以上"
      ] }
    ],
    en: [
      { date: "08/2026 – Present", title: "Shenzhen InnoX Academy · Prototyping Laboratory Intern", sub: "Hard-tech incubation platform", pts: [
        "Support daily operation and maintenance of the prototyping laboratory, assisting startup teams in product development and design projects",
        "Produce functional prototypes with FDM, SLA, SLS 3D printers and CNC tools; optimized printer scheduling raised print quality by over 20% and equipment utilization by more than 30%",
        "Collaborated with Stanford University BOSP teams on product design and fabrication; DFM recommendations improved structural strength by over 30% and printing efficiency by more than 50%",
        "Supported KAUST Innovation Ship project with FDM / SLA / SLS prototype fabrication, testing and refinement; structural strength improved by over 30%"
      ] }
    ]
  },
  proj: {
    zh: [
      { title: "安芯插座 · 双重保护防触电插座", tag: "CREO 11.0 · ZW3D · CAE", desc: "毕业设计 · 实用新型专利 ZL 2024 2 1324288.3", pts: [
        "拆解分析市售插座安全缺陷，主导提出基于活动机械接电结构的防触电方案（纯机械结构、不依赖芯片），完成两次安全判定后才通电",
        "使用 Creo 11.0 与中望 3D 完成三维建模与虚拟装配，CAE 有限元分析优化接电结构：强度提升 50% 以上，重量降低 30%",
        "太尔时代 FDM 3D 打印制作样机并开展通电实验，一次通过验证；完全插入才通电（220V），单脚或未插入即断电（0V），触电风险降低 50% 以上",
        "针对未插入、单脚插入、完全插入三种状态建立安全判定逻辑，完成通电与断电行为验证",
        "署名实用新型专利《一种双重保护防触电插座》（ZL 2024 2 1324288.3）"
      ], media: ["socket-exploded", "socket-drawing"] },
      { title: `插座电气连接结构创新 ·
基于 ZW3D 的产品设计`, tag: "ZW3D · 模块化设计 · FEA", desc: "结构再设计 · 模块化装配与绝缘策略", pts: [
        "以微动开关为核心控制元件重构内部连接机构，确保双插脚完全啮合前插座保持断电",
        "引入“火线内凹”策略：主导电体置于面板下方 33.7 mm，最大限度减少手指意外接触",
        "建立模块化装配框架，可快速重构为多插位变体（如六插位排插）",
        "ZW3D 有限元验证 ABS 上盖与底座分别承受 9.8 MPa 与 1.2 MPa 载荷，最大应力远低于屈服极限；样机单脚插入测试确认可靠断电",
        "完成从结构方案、虚拟装配到样机验证的闭环，兼顾绝缘、防误插与多插位扩展"
      ], media: ["socket-exploded", "socket-drawing"] },
      { title: "二级减速器结构设计与工程图绘制", tag: "SOLIDWORKS · ANSYS · 工程图", desc: "三维建模 · 虚拟装配 · 接触应力校核", pts: [
        "完成减速器零件三维建模、虚拟装配与爆炸视图，输出齿轮、轴、箱座、箱盖等全套二维工程图",
        "基于 ANSYS 开展齿轮传动接触应力与轴类有限元分析，校核结构强度",
        "在虚拟装配中检查齿轮、轴系与箱体的装配关系，为工程图输出建立统一基准",
        "结合齿轮接触应力与轴系校核结果复核关键尺寸，形成减速器结构设计结论"
      ], media: ["gearbox-render", "gear-stress"] }
    ],
    en: [
      { title: "Anxin Socket — Double-Protection Anti-shock Socket", tag: "CREO 11.0 · ZW3D · CAE", desc: "Graduation project · Utility model patent ZL 2024 2 1324288.3", pts: [
        "Designed a see-saw mechanical lever mechanism (purely mechanical, no chip) that supplies power only after two safety checks and full insertion of both plug pins",
        "Built 3D models, virtual assemblies and FEA in Creo 11.0 and ZW3D; structural strength improved by over 50% while weight reduced by 30%",
        "Tiertime FDM prototypes passed electrical validation at first trial: powered at 220V only when fully inserted, cut to 0V on single-pin insertion; shock risk reduced by over 50%",
        "Built a three-state safety logic matrix (unplugged / single-pin / fully inserted) and validated the power-on and cut-off behaviour",
        "Co-inventor of utility model patent ZL 2024 2 1324288.3"
      ], media: ["socket-exploded", "socket-drawing"] },
      { title: "Socket Electrical Connection Structure — ZW3D Design", tag: "ZW3D · MODULAR DESIGN · FEA", desc: "Structural redesign · modular assembly and insulation strategy", pts: [
        "Redesigned the internal connection mechanism with micro-switches as core control elements, keeping the socket de-energised until both pins fully engage",
        "Live-wire recessing strategy: main live conductor placed 33.7 mm below the panel to minimise accidental finger contact",
        "Modular assembly framework allowing easy reconfiguration for multi-outlet variants such as six-socket strips",
        "ZW3D FEA verified ABS cover and base withstand 9.8 MPa and 1.2 MPa respectively, with maximum stress far below yield limits; single-pin insertion test confirmed reliable cut-off",
        "Closed the loop from concept and virtual assembly to prototype validation, balancing insulation, mis-insertion protection and multi-outlet scalability"
      ], media: ["socket-exploded", "socket-drawing"] },
      { title: "Two-stage Gearbox Design & Drafting", tag: "SOLIDWORKS · ANSYS · DRAFTING", desc: "3D modelling · virtual assembly · contact stress verification", pts: [
        "3D modeling, virtual assembly and exploded view of a two-stage gearbox; full 2D drawings of gears, shafts, housing and cover",
        "Contact stress and shaft FEA in ANSYS to verify structural strength",
        "Checked gear, shaft and housing assembly relationships in the virtual assembly to establish a consistent drafting datum",
        "Reviewed critical dimensions against contact-stress and shaft FEA results to close the design"
      ], media: ["gearbox-render", "gear-stress"] }
    ]
  },
  skills: {
    zh: [
      { h: "工程设计软件", items: ["Creo", "中望3D ZW3D", "SolidWorks", "UG/NX", "AutoCAD", "ZWCAD", "Geomagic Wrap", "Geomagic Design X", "UP Studio", "Bambu Studio"] },
      { h: "制造与设备", items: ["数控车床", "数控铣床", "加工中心", "3D 扫描仪", "FDM / SLA / SLS 打印机", "线切割", "激光切割"] },
      { h: "办公与协作", items: ["Word", "PowerPoint", "Excel", "技术文档", "项目排期"] }
    ],
    en: [
      { h: "DESIGN SOFTWARE", items: ["Creo", "ZW3D", "SolidWorks", "UG/NX", "AutoCAD", "ZWCAD", "Geomagic Wrap", "Geomagic Design X", "UP Studio", "Bambu Studio"] },
      { h: "MANUFACTURING", items: ["CNC Lathe", "CNC Milling", "Machining Center", "3D Scanner", "FDM / SLA / SLS Printer", "Wire EDM", "Laser Cutting"] },
      { h: "OFFICE & COLLABORATION", items: ["Word", "PowerPoint", "Excel", "Technical Writing", "Project Scheduling"] }
    ]
  },
  works: [
    { id: "gearbox-render", video: "assets/works/gearbox-assembly.mp4", poster: "assets/works/gearbox-exploded.png", zh: "减速器爆炸模拟", en: "Gearbox Explosion Simulation", tagZh: "运动仿真", tagEn: "Motion Simulation", cat: "gearbox", wide: true },
    { id: "gripper-assembly", src: "assets/works/gripper-assembly.png", zh: "机械夹爪 · 结构建模", en: "Robot Gripper — Assembly Modeling", tagZh: "SolidWorks 装配建模", tagEn: "SolidWorks Assembly", cat: "extra", wide: true },
    { id: "gearbox-exploded", src: "assets/works/gearbox-exploded.png", zh: "减速器爆炸视图", en: "Exploded View", tagZh: "结构拆解", tagEn: "Structure Breakdown", cat: "gearbox" },
    { id: "carton-palletizing", src: "assets/works/carton-palletizing.png", zh: "纸箱自动封装码垛线", en: "Carton Packaging & Palletizing Line", tagZh: "SolidWorks 整线设计", tagEn: "SolidWorks Line Design", cat: "extra" },
    { id: "cnc-programming", src: "assets/works/cnc-programming.png", zh: "数控编程 · NX CAM", en: "CNC Programming — NX CAM", tagZh: "UG/NX 刀路编程", tagEn: "NX CAM Toolpath", cat: "extra" },
    { id: "gear-stress", video: "assets/works/gear-stress.mp4", poster: "assets/works/gearbox-fea.png", zh: "齿轮传动接触应力云图", en: "Gear Contact Stress FEA", tagZh: "ANSYS 有限元仿真", tagEn: "ANSYS FEA", cat: "video" },
    { id: "shaft-stress", video: "assets/works/shaft-stress.mp4", poster: "assets/works/shaft-fea.png", zh: "轴类有限元分析", en: "Shaft FEA", tagZh: "强度校核仿真", tagEn: "Strength Check", cat: "video" },
    { id: "socket-exploded", src: "assets/works/socket-exploded.jpg", zh: "安芯插座爆炸装配", en: "Anti-shock Socket Exploded View", tagZh: "Creo 结构设计", tagEn: "Creo Design", cat: "socket" },
    { id: "socket-drawing", src: "assets/works/socket-drawing.png", zh: "插座总装工程图", en: "Socket Assembly Drawing", tagZh: "二维工程图", tagEn: "2D Drafting", cat: "socket" }
  ],
  honors: {
    zh: [
      { group: "专利成果", items: [{ t: "一种双重防触电插座 · 实用新型专利 ZL 2024 2 1324288.3", img: 5 }] },
      { group: "硕士录取", items: [
        { t: "都柏林大学（UCD）· 工程管理硕士 MEngSc 条件录取（2027 秋入学）", img: 19 },
        { t: "科克大学（UCC）· 机械工程硕士 MEngSc 条件录取（2027 秋入学）", img: 20 }
      ] },
      { group: "语言成绩", items: [{ t: "IELTS Academic 总分 5.5（听 5.0 · 读 5.5 · 写 5.5 · 说 5.0）", img: 18 }] },
      { group: "国家级", items: [
        { t: "第九届“创客中国”产教融合创新创业大赛 创客组三等奖", img: 6 },
        { t: "CATICS 3D 团队一等奖（全国第 19 名）", img: 1 },
        { t: "全国三维数字化创新设计大赛（龙鼎奖）全国三等奖", img: 2 }
      ] },
      { group: "省级", items: [
        { t: "2025 广东省工科大学生实验综合技能竞赛 · 3D 与数控设计与制作组 一等奖", img: 0 },
        { t: "广东省职业院校技能大赛 · 数字化设计与制造赛项 三等奖", img: 3 },
        { t: "第十七届“高教杯”成图大赛广东省选拔赛 三等奖（轻量化设计晋级国赛）", img: 7 }
      ] },
      { group: "校级", items: [
        { t: "中国国际大学生创新大赛（2024）校赛一等奖（晋级省赛）", img: 4 },
        { t: "2024–2025 学年优秀大学生标兵", img: 16 },
        { t: "2024–2025 学年学业一等奖学金", img: 12 },
        { t: "2023–2024 学年学业一等奖学金", img: 11 },
        { t: "2022–2023 学年学业二等奖学金", img: 10 },
        { t: "2024–2025 学年素质分二等奖学金", img: 17 },
        { t: "2024–2025 学年优秀学生干部", img: 15 },
        { t: "2023–2024 学年优秀学生干部", img: 14 },
        { t: "2022–2023 学年优秀学生干部", img: 13 },
        { t: "CaTICs 2D 团队二等奖", img: 8 },
        { t: "校级优秀毕业设计作品三等奖", img: 9 }
      ] }
    ],
    en: [
      { group: "PATENT", items: [{ t: "Anti-shock Socket — Utility Model Patent ZL 2024 2 1324288.3", img: 5 }] },
      { group: "POSTGRADUATE OFFERS", items: [
        { t: "University College Dublin — MEngSc Engineering Management, Conditional Offer (2027 intake)", img: 19 },
        { t: "University College Cork — MEngSc Mechanical Engineering, Conditional Offer (2027 intake)", img: 20 }
      ] },
      { group: "ENGLISH PROFICIENCY", items: [{ t: "IELTS Academic Overall 5.5 (L 5.0 · R 5.5 · W 5.5 · S 5.0)", img: 18 }] },
      { group: "NATIONAL", items: [
        { t: "3rd Prize, Maker China Integrated Innovation & Entrepreneurship Competition (National)", img: 6 },
        { t: "First Prize (Team), CATICS 3D Design — 19th Nationwide", img: 1 },
        { t: "Third Prize (Longding Award), National 3D Digital Design Competition", img: 2 }
      ] },
      { group: "PROVINCIAL", items: [
        { t: "First Prize, Guangdong Undergraduate Engineering Experimental Skills Competition (3D Printing & CNC Machining)", img: 0 },
        { t: "Third Prize, Guangdong Vocational Skills Competition, Digital Design & Manufacturing", img: 3 },
        { t: "Third Prize, Higher Education Cup Graphics Competition, Guangdong; advanced to national final (lightweight design)", img: 7 }
      ] },
      { group: "UNIVERSITY", items: [
        { t: "First Prize, University Innovation & Entrepreneurship Competition; advanced to provincial round", img: 4 },
        { t: "Model Student, 2024–2025", img: 16 },
        { t: "Academic Scholarship, 1st Class, 2024–2025", img: 12 },
        { t: "Academic Scholarship, 1st Class, 2023–2024", img: 11 },
        { t: "Academic Scholarship, 2nd Class, 2022–2023", img: 10 },
        { t: "Merit Scholarship, 2nd Class, 2024–2025", img: 17 },
        { t: "Outstanding Student Cadre, 2024–2025", img: 15 },
        { t: "Outstanding Student Cadre, 2023–2024", img: 14 },
        { t: "Outstanding Student Cadre, 2022–2023", img: 13 },
        { t: "Second Prize (Team), CATICS 2D", img: 8 },
        { t: "Third Prize, Outstanding Graduation Design (University)", img: 9 }
      ] }
    ]
  },
  gallery: [
    { src: "assets/awards/provincial-first-prize.png", zh: "广东省工科大学生竞赛一等奖", en: "Provincial First Prize" },
    { src: "assets/awards/catics-3d-first.jpg", zh: "CATICS 3D 团队一等奖", en: "CATICS 3D First Prize (Team)" },
    { src: "assets/awards/national-3d-third.jpg", zh: "全国三维数字化创新设计大赛 · 龙鼎奖", en: "National 3D Competition — Longding Award" },
    { src: "assets/awards/provincial-skill-third.png", zh: "省职业院校技能大赛三等奖", en: "Provincial Skill Competition Third Prize" },
    { src: "assets/awards/innovation-first.jpg", zh: "中国国际大学生创新大赛校赛一等奖", en: "University Innovation Competition — First Prize" },
    { src: "assets/awards/patent.png", zh: "实用新型专利证书", en: "Utility Model Patent Certificate" },
    { src: "assets/awards/chuangke-third.jpg", zh: "创客中国创新创业大赛 · 创客组三等奖", en: "Maker China Innovation Competition — Third Prize" },
    { src: "assets/awards/gaojiaobei-third.jpg", zh: "高教杯成图大赛广东省选拔赛三等奖", en: "Higher Education Cup Graphics Competition, Guangdong — Third Prize" },
    { src: "assets/awards/catics-2d-second.jpg", zh: "CaTICs 2D 团队二等奖", en: "CATICS 2D Second Prize (Team)" },
    { src: "assets/awards/graduation-design-third.jpg", zh: "校级优秀毕业设计作品三等奖", en: "Outstanding Graduation Design, University — Third Prize" },
    { src: "assets/awards/scholarship-22-second.jpg", zh: "2022–2023 学年学业二等奖学金", en: "Academic Scholarship, 2nd Class, 2022–2023" },
    { src: "assets/awards/scholarship-23-first.jpg", zh: "2023–2024 学年学业一等奖学金", en: "Academic Scholarship, 1st Class, 2023–2024" },
    { src: "assets/awards/scholarship-24-first.jpg", zh: "2024–2025 学年学业一等奖学金", en: "Academic Scholarship, 1st Class, 2024–2025" },
    { src: "assets/awards/cadre-22.jpg", zh: "2022–2023 学年优秀学生干部", en: "Outstanding Student Cadre, 2022–2023" },
    { src: "assets/awards/cadre-23.jpg", zh: "2023–2024 学年优秀学生干部", en: "Outstanding Student Cadre, 2023–2024" },
    { src: "assets/awards/cadre-24.jpg", zh: "2024–2025 学年优秀学生干部", en: "Outstanding Student Cadre, 2024–2025" },
    { src: "assets/awards/model-24.jpg", zh: "2024–2025 学年优秀大学生标兵", en: "Model Student, 2024–2025" },
    { src: "assets/awards/merit-24-second.jpg", zh: "2024–2025 学年素质分二等奖学金", en: "Merit Scholarship, 2nd Class, 2024–2025" },
    { src: "assets/awards/ielts-55.png", zh: "雅思成绩单 · IELTS Academic 5.5", en: "IELTS Academic Report — Overall 5.5" },
    { src: "assets/awards/offer-ucd.png", zh: "UCD 工程管理硕士条件录取通知书", en: "UCD MEngSc Engineering Management Conditional Offer" },
    { src: "assets/awards/offer-ucc.png", zh: "UCC 机械工程硕士条件录取通知书", en: "UCC MEngSc Mechanical Engineering Conditional Offer" }
  ]
};

/* ============================================================
   I18N
============================================================ */
const I18N = {
  zh: {
    nav_about:"关于", nav_cv:"简历", nav_works:"项目", nav_honors:"荣誉", nav_skills:"技能", nav_contact:"联系",
    hero_kicker:"PORTFOLIO 2026 · MECHANICAL ENGINEERING",
    hero_role:"机械设计制造及其自动化", hero_role2:"结构设计 · CAE 仿真 · 增材制造",
    hero_tag:"从三维建模、有限元仿真到样机制造与验证，专注把结构方案做成能通过实测的产品。",
    hero_cta1:"查看项目", hero_cta2:"下载简历",
    hero_fact1:"实用新型专利 1 项", hero_fact2:"国家级奖项 3 项", hero_fact3:"省级奖项 3 项",
    sec_about_title:"关于我", sec_about_desc:"一个把设计放进装配、把样机送上测试台的机械工程师预备役。",
    about_label:"WHO I AM", stats_label:"RECORD / 数字",
    about_lead:"我用三维建模定义结构，用有限元分析验证强度，再把它打印、装配、通电测试。",
    about_p1:"从数字化设计与制造技术专科，到机械设计制造及其自动化本科（GPA 3.97 / 5.00），再到深圳科创学院的原型实验室——我一直在做同一件事：让图纸上的结构真正运转起来。已获都柏林大学工程管理硕士条件录取（2027 秋入学）。",
    stat_patent:"实用新型专利", stat_national:"国家级奖项", stat_provincial:"省级奖项", stat_school:"校级荣誉", stat_scholar:"奖学金",
    now_label:"NOW / 现在", now_title:"深圳科创学院 · 项目中心实验室实习生",
    now_desc:"维护原型实验室日常运行，用 FDM / SLA / SLS 与 CNC 为硬件团队制作功能样机；通过打印排期与资源优化，样机质量提升 20%+，设备利用率提升 30%+。",
    next_label:"NEXT / 下一步", next_title:"都柏林大学 · 工程管理硕士",
    next_desc:"MEngSc Engineering Management，已获条件录取（2027 秋）。希望把工程判断带进产品与团队管理。",
    focus_label:"FOCUS / 专注", focus_desc:"从概念到样机的完整链路，每一环都亲手做过。",
    focus_1:"结构设计", focus_2:"CAE 有限元分析", focus_3:"增材制造", focus_4:"工程图", focus_5:"虚拟装配", focus_6:"数控加工",
    tools_label:"TOOLKIT / 工具",
    sec_cv_title:"简历", sec_cv_desc:"教育背景、实习经历与完整的中英文 PDF 版简历。",
    rail_title:"PROFILE SNAPSHOT", rail_edu:"当前学历", rail_edu_v:"机械设计制造及其自动化 · 本科",
    rail_loc:"常驻", rail_loc_v:"深圳 / 佛山，广东", rail_lang:"语言", rail_lang_v:"中文 · English（IELTS 5.5）", rail_update:"更新",
    cv_download_cn:"中文简历 PDF", cv_download_en:"English CV PDF", cv_edu:"教育背景", cv_exp:"实习经历",
    resume_title:"简历预览", resume_desc:"中文简历 1 页，English CV 3 页。点击页面或按钮查看、下载完整 PDF。",
    glance_label:"AT A GLANCE / 速览", glance_now:"深圳科创学院 · 项目中心实验室实习生",
    glance_next:"都柏林大学 · 工程管理硕士（条件录取，2027 秋）", glance_open:"结构设计 · CAE 仿真 · 硬件原型",
    glance_quote:"“把图纸上的结构，做成能通过实测的产品。”",
    resume_cn_title:"中文简历", resume_en_title:"English CV", resume_open:"打开完整 PDF", resume_download:"下载 PDF",
    sec_works_title:"项目与作品", sec_works_desc:"两个防触电插座结构从 0 到 1，二级减速器的建模、仿真与工程图，以及夹爪、码垛线与数控编程补充作品。",
    archive_title:"作品档案", filter_all:"全部", filter_gearbox:"减速器", filter_socket:"安芯插座", filter_video:"仿真视频", filter_extra:"新作",
    sec_honors_title:"荣誉与证书", sec_honors_desc:"1 项实用新型专利、3 项国家级奖项、3 项省级奖项，以及可逐一查证的获奖证书与录取通知。",
    honor_hint:"悬停预览 · 点击查看原件",
    sec_skills_title:"技能与工作流", sec_skills_desc:"软件、设备与一条从概念到样机的完整验证链路。",
    process_1_t:"概念与机构", process_1_d:"需求拆解、方案构思、安全判定与机械结构设计。",
    process_2_t:"建模与装配", process_2_d:"Creo / SolidWorks / ZW3D 零件建模、虚拟装配与干涉校核。",
    process_3_t:"仿真与校核", process_3_d:"ANSYS / ZW3D 有限元分析，验证强度、刚度与接触应力。",
    process_4_t:"样机与验证", process_4_d:"FDM / SLA / SLS 打印、CNC 加工、装配与通电实测。",
    contact_line1:"一起把想法", contact_line2:"做成实物",
    contact_desc:"欢迎结构设计、CAE 仿真或硬件原型相关的实习、项目合作与交流。",
    contact_copy:"复制邮箱", contact_phone_k:"PHONE / 电话",
    contact_loc_k:"LOCATION / 地点", contact_loc_v:"深圳 / 佛山，广东，中国", contact_loc_sub:"现于深圳科创学院实习",
    contact_cv_k:"RESUME / 简历", contact_cv_cn:"中文简历 PDF", contact_cv_en:"English CV PDF", contact_top:"回到顶部", footer_note:"结构设计 / CAE / 增材制造",
    copied:"邮箱已复制到剪贴板"
  },
  en: {
    nav_about:"About", nav_cv:"CV", nav_works:"Works", nav_honors:"Honors", nav_skills:"Skills", nav_contact:"Contact",
    hero_kicker:"PORTFOLIO 2026 · MECHANICAL ENGINEERING",
    hero_role:"Mechanical Design, Manufacturing & Automation", hero_role2:"STRUCTURE · CAE · ADDITIVE MANUFACTURING",
    hero_tag:"From 3D modelling and finite element simulation to prototype fabrication and validation — turning structural concepts into products that pass real tests.",
    hero_cta1:"View Projects", hero_cta2:"Download CV",
    hero_fact1:"1 Utility Model Patent", hero_fact2:"3 National Awards", hero_fact3:"3 Provincial Awards",
    sec_about_title:"About", sec_about_desc:"A mechanical engineer in training who puts designs into assemblies and prototypes onto the test bench.",
    about_label:"WHO I AM", stats_label:"RECORD",
    about_lead:"I define structures in 3D, verify strength with FEA, then print, assemble and power-test them.",
    about_p1:"From a diploma in Digital Design & Manufacturing, to a B.Eng. in Mechanical Design, Manufacturing & Automation (GPA 3.97 / 5.00), to the prototyping lab at Shenzhen InnoX Academy — the work has stayed the same: making drawings actually run. I hold a conditional offer for the MEngSc in Engineering Management at University College Dublin (2027 intake).",
    stat_patent:"Utility Model Patent", stat_national:"National Awards", stat_provincial:"Provincial Awards", stat_school:"University Honors", stat_scholar:"Scholarships",
    now_label:"NOW", now_title:"Shenzhen InnoX Academy · Prototyping Lab Intern",
    now_desc:"Running the prototyping lab's daily operations; producing functional prototypes with FDM / SLA / SLS and CNC. Scheduling improvements raised part quality by 20%+ and equipment utilisation by 30%+.",
    next_label:"NEXT", next_title:"University College Dublin · MEngSc Engineering Management",
    next_desc:"Engineering Management (MEngSc), conditional offer for 2027. Bringing engineering judgement into products and teams.",
    focus_label:"FOCUS", focus_desc:"A complete chain from concept to prototype — every link built by hand.",
    focus_1:"Structure Design", focus_2:"CAE / FEA", focus_3:"Additive Manufacturing", focus_4:"Engineering Drawing", focus_5:"Virtual Assembly", focus_6:"CNC Machining",
    tools_label:"TOOLKIT",
    sec_cv_title:"Curriculum Vitae", sec_cv_desc:"Education, experience and complete Chinese / English PDF resumes.",
    rail_title:"PROFILE SNAPSHOT", rail_edu:"Current degree", rail_edu_v:"B.Eng. Mechanical Design, Manufacturing & Automation",
    rail_loc:"Based in", rail_loc_v:"Shenzhen / Foshan, Guangdong", rail_lang:"Languages", rail_lang_v:"Chinese · English (IELTS 5.5)", rail_update:"Updated",
    cv_download_cn:"Chinese CV PDF", cv_download_en:"English CV PDF", cv_edu:"Education", cv_exp:"Experience",
    resume_title:"Resume preview", resume_desc:"Chinese CV: 1 page. English CV: 3 pages. Click a page or button to view or download the full PDF.",
    glance_label:"AT A GLANCE", glance_now:"Shenzhen InnoX Academy · Lab Intern",
    glance_next:"University College Dublin · MEngSc Management (Conditional, Autumn 2027)", glance_open:"Structural design · CAE simulation · Hardware prototyping",
    glance_quote:"“Turn drawings into parts that survive real testing.”",
    resume_cn_title:"Chinese CV", resume_en_title:"English CV", resume_open:"Open full PDF", resume_download:"Download PDF",
    sec_works_title:"Projects & Works", sec_works_desc:"Two anti-shock socket structures from zero to one, a two-stage gearbox modelled, simulated and drafted, plus gripper, palletizing and CNC programming studies.",
    archive_title:"Works Archive", filter_all:"All", filter_gearbox:"Gearbox", filter_socket:"Socket", filter_video:"Simulation", filter_extra:"New Work",
    sec_honors_title:"Honors & Certificates", sec_honors_desc:"One utility model patent, three national awards, three provincial awards, plus verifiable certificates and offers.",
    honor_hint:"Hover to preview · click to open original",
    sec_skills_title:"Skills & Workflow", sec_skills_desc:"Software, machines and a complete concept-to-prototype validation chain.",
    process_1_t:"Concept & Mechanism", process_1_d:"Requirement breakdown, concept design, safety logic and mechanical structure.",
    process_2_t:"Modelling & Assembly", process_2_d:"Part modelling, virtual assembly and interference checks in Creo / SolidWorks / ZW3D.",
    process_3_t:"Simulation & Verification", process_3_d:"ANSYS / ZW3D FEA for strength, stiffness and contact stress.",
    process_4_t:"Prototype & Test", process_4_d:"FDM / SLA / SLS printing, CNC machining, assembly and live electrical testing.",
    contact_line1:"Let's turn ideas", contact_line2:"into real hardware",
    contact_desc:"Open to internships and collaborations in structural design, CAE simulation or hardware prototyping.",
    contact_copy:"Copy email", contact_phone_k:"PHONE",
    contact_loc_k:"LOCATION", contact_loc_v:"Shenzhen / Foshan, Guangdong, China", contact_loc_sub:"Interning at Shenzhen InnoX Academy",
    contact_cv_k:"RESUME", contact_cv_cn:"Chinese CV PDF", contact_cv_en:"English CV PDF", contact_top:"Back to top", footer_note:"Structure / CAE / Additive Manufacturing",
    copied:"Email copied to clipboard"
  }
};

