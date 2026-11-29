// Profile facts supplied by Mince Li, November 2026.
(() => {
const zh=window.SITE_CONTENT.zh,en=window.SITE_CONTENT.en;
Object.assign(zh,{
heroTitle:'工学博士 · 讲师 · 硕士生导师 · 系主任助理',
heroIntro:'2024年7月加入<strong>安徽大学电气工程与自动化学院</strong>。围绕新能源汽车与先进储能系统，研究智能能量管理、状态估计与寿命预测，以及容量配置与多目标优化。',
aboutParagraph1:'本科毕业于北京交通大学，博士毕业于中国科学技术大学控制科学与工程专业，师从陈宗海教授。研究从机理建模与状态感知出发，连接智能决策、优化控制和硬件验证，重点关注氢–电混合动力汽车与电池储能系统的效率、安全和寿命。',
aboutParagraph2:'主持国家自然科学基金青年科学基金项目（C类）与安徽省自然科学基金青年项目（C类），参与国家重点研发计划等纵向项目及校企技术合作。截至2026年11月，Google Scholar总被引3251次，H指数21；材料列示授权发明专利5项、授权实用新型3项。',
researchLead:'研究主线：系统如何配置，状态如何感知，能量如何决策。',
statPapers:'一作 / 通讯期刊论文',statCitations:'学术引用 · 2026.11',statPatents:'授权发明专利',
research:[{number:'01',title:'氢–电混动智能能量管理',description:'面向复杂工况与网联环境，研究自适应模糊控制、预测控制及强化学习，协调氢耗、效率、安全与系统寿命。代表工作发表于 IEEE TTE、Applied Energy、ECM 与 IJHE。'},{number:'02',title:'状态估计与寿命预测',description:'融合分数阶机理模型、迁移学习和时序学习，研究电池荷电状态、核心温度与健康状态估计，以及燃料电池衰退行为和长期电压预测。'},{number:'03',title:'容量配置与拓扑优化',description:'面向电池–超级电容及燃料电池混合动力系统，研究容量配置、拓扑评估与能量管理联合优化，兼顾经济性、老化与动态性能。'}],
contactHeading:'欢迎围绕智能能量管理、电池健康管理与优化控制开展学术交流与合作。',
footerNote:'安徽大学 · 电气工程与自动化学院 · 内容更新于2026年11月'
});
Object.assign(en,{heroTitle:'Ph.D. · Lecturer · Master’s Supervisor · Assistant to the Department Head',heroIntro:'I joined the <strong>School of Electrical Engineering and Automation, Anhui University</strong> in July 2024. My research focuses on intelligent energy management, state estimation and lifetime prediction, and joint sizing and control optimization.',aboutParagraph2:'I lead NSFC and Anhui Provincial Natural Science Foundation young investigator projects. As of November 2026, my Google Scholar profile records 3,251 citations and an h-index of 21. My supplied patent portfolio includes five granted invention patents and three granted utility models.',statPapers:'First / corresponding journal papers',statCitations:'Citations · Nov 2026',statPatents:'Granted invention patents',researchLead:'Connecting system design, state perception, and energy decisions.',research:[{number:'01',title:'Intelligent energy management',description:'Adaptive fuzzy control, predictive control and reinforcement learning for fuel-cell hybrid vehicles under complex driving conditions, balancing efficiency, safety and lifetime.'},{number:'02',title:'State estimation & lifetime prediction',description:'Fractional-order modeling, transfer learning and time-series learning for battery state and core-temperature estimation, and fuel-cell degradation forecasting.'},{number:'03',title:'Sizing & topology optimization',description:'Joint capacity sizing, topology evaluation and energy management for hybrid energy storage and fuel-cell powertrains, considering cost, aging and dynamic performance.'}],footerNote:'Anhui University · Updated November 2026'});
zh.education.unshift({date:'2024.07 — 至今',title:'讲师 · 安徽大学',place:'电气工程与自动化学院；现任系主任助理、硕士生导师'});
en.education.unshift({date:'Jul 2024 — present',title:'Lecturer · Anhui University',place:'School of Electrical Engineering and Automation'});
zh.news[0].text='中国仿真学会高等教育教学成果一等奖，排名3/6。';
zh.news.push({date:'2025',text:'师德考核优秀、年度考核优秀；中共安徽大学委员会嘉奖。'},{date:'2026',text:'ECITech宣传主席；MLCIPR、ICPRE技术程序委员会委员。'});
const paper={year:'2026',venue:'电工技术学报',title:'基于双向长短期记忆网络和注意力机制的质子交换膜燃料电池衰退行为预测',authors:'杨朵，吕浩然，李民策*，田佳强，廖粤峰',description:'电工技术学报，41(02): 701–713+724.',links:{paper:'https://doi.org/10.19595/j.cnki.1000-6753.tces.250149'}};
zh.publications.primary.splice(3,0,paper);
const additions=[
['2026','IEEE TII','CycleDegrade: An Explicit Periodicity Modeling Approach for Long-Term Fuel Cell Voltage Degradation Forecasting','D. Yang, H. Lv, M. Li, Y. Liao, Y. Yan','IEEE Transactions on Industrial Informatics.','10.1109/TII.2026.3731609'],
['2026','Chain','Decoding lithium-ion battery aging: State of health assessment and lifecycle regulation via artificial intelligence','Y. Cheng, J. Tian, M. Li, X. Dong, T. Pan, D. Yang, K. Li, J. Liu','Chain, 2026.'],
['2026','EAAI','Multi-agent switching energy management strategy for fuel cell hybrid vehicles using an enhanced deep reinforcement learning algorithm','D. Yang, X. Liu, Y. Liao, M. Li','Engineering Applications of Artificial Intelligence, 181: 115448.'],
['2026','IEEE TIE','Event-Triggered Physics-Informed Deep Learning Approach to Coestimation of State of Charge and State of Health for Lithium-Ion Batteries','Z. Zhang, Y. Fan, J. Tian, Y. Guo, M. Li, T. Pan, X. Zhang','IEEE Transactions on Industrial Electronics.'],
['2025','J. Energy Storage','State of health estimation for lithium-ion batteries using attention gated recurrent unit network with partial charging curve reconstruction','X. Liu, Z. Gao, J. Tian, M. Li, T. Pan, Z. Wei, X. Zhang, P. Wang','Journal of Energy Storage, 132: 117602.'],
['2025','Energy','Online impedance-based temperature and states co-estimation for sodium-ion batteries using fractional-order model','C. Jiang, Y. Wang, Z. Sun, M. Li, Z. Chen','Energy, 334: 137427.'],
['2025','IEEE TPEL','Simultaneous prediction of SOH and RUL for lithium-ion batteries using transferable knowledge sharing network','K. Zhong, Z. Liu, J. Tian, C. Fan, M. Li, Y. Wang, X. Liu, P. Wang','IEEE Transactions on Power Electronics, 40(9): 13741–13751.'],
['2025','IEEE JESTIE','Echelon Utilization of Retired Batteries: Solutions, Challenges, and Prospects','J. Tian, Y. Zhou, X. Zhang, J. Wang, X. Liu, M. Li, T. Pan, D. Zhang, P. Wang','IEEE Journal of Emerging and Selected Topics in Industrial Electronics.'],
['2022','WEVJ','Fuel cell hybrid electric vehicles: A Review of topologies and energy management strategies','P. Yu, M. Li, Y. Wang, Z. Chen','World Electric Vehicle Journal, 13(9): 172.']];
zh.publications.collaborative.push(...additions.map(([year,venue,title,authors,description,doi])=>({year,venue,title,authors,description,links:doi?{paper:'https://doi.org/'+doi}:{}})));
zh.publications.collaborative.sort((a,b)=>b.year-a.year);
for(const p of zh.publications.collaborative){if(p.venue==='Measurement')p.year='2025';if(p.venue==='IEEE TITS')p.description='IEEE Transactions on Intelligent Transportation Systems, 23(9): 24183–24193.';if(p.venue==='Energy Technology')p.description='Energy Technology, 2024, 2400055.';}
const sections=[
['projects','科研项目','Research projects',[
['信息物理融合驱动的网联氢–电混合动力汽车多目标能量管理研究','国家自然科学基金青年科学基金项目（C类） · 主持','62503001 · 2026.01–2028.12'],
['动态安全约束下氢–电混合动力汽车能量管理实时优化方法研究','安徽省自然科学基金青年项目（C类） · 主持','2508085QF244 · 2025.09–2027.08'],
['参与纵向项目','国家自然科学基金面上项目：氢–电混合动力系统寿命预测与能量管控（62373340）；国家重点研发计划课题：模型驱动的设计/制造/服务全域一体化（2020YFB1712402）。另参与虚拟电厂电动汽车充放电导引（2208085UD12）及5G智能电池管理系统研发（GXXT-2019-002）。','']]],
['engineering','工程实践与知识产权','Engineering & patents',[
['51 kW级燃料电池控制器','研制集成能量管理模块的控制器硬件平台，支持多协议通信、硬件在环测试接口与实时控制，为算法部署和实验验证提供载体。',''],
['校企合作与技术服务','参与上海电气轨交UPS锂电池建模及BMS核心算法研究、安徽理安极燃料电池管理系统研究，以及国网安徽六安电力储能故障诊断与安全预警项目。',''],
['代表性授权发明专利','基于Ⅱ型模糊决策框架的燃料电池混合动力汽车能量管理方法（CN121849112B，第一发明人）；纯电动汽车复合电源系统容量配比方法及系统（CN112434374B）。','专利材料共16项：授权发明5项、公开发明8项、授权实用新型3项']]],
['teaching','教学与学生培养','Teaching & mentoring',[
['本科生与研究生课程','本科：单片机原理及应用（CBL）、单片机实验、人工智能导论（含双语）、通信原理。研究生：动力电池智能管理技术、人工智能技术前沿。','2025–2026年累计327学时；年均指导本科毕业设计约6人、硕士研究生约3人'],
['教学研究','2026年中国仿真学会高等教育教学成果一等奖（3/6）；2024年新入职教师“精彩一课”一等奖。教改论文《面向生成式人工智能的单片机课程教学设计与探讨》获《教育教学论坛》录用。',''],
['学生创新与竞赛','2026年全球校园人工智能算法精英大赛全国三等奖、安徽省计量及仪器类毕业设计大赛二等奖；2025年计算机设计大赛安徽省二等奖2项、“西门子杯”华东三赛区三等奖。指导本科生以第一作者发表EI会议论文3篇。','第一指导教师：国家级大创项目1项，省级大创项目2项（结项1项、在研1项）']]]];
zh.detailSections=sections.map(([id,title,,items])=>({id,title,items}));
en.detailSections=[
{id:'projects',title:'Research Projects',items:[
['Cyber–Physical Integration for Multi-Objective Energy Management of Connected Fuel Cell–Battery Hybrid Vehicles','National Natural Science Foundation of China, Young Scientists Fund (Category C) · Principal Investigator','Grant No. 62503001 · Jan 2026–Dec 2028'],
['Real-Time Energy Management Optimization for Fuel Cell–Battery Hybrid Vehicles under Dynamic Safety Constraints','Anhui Provincial Natural Science Foundation, Young Scientists Fund (Category C) · Principal Investigator','Grant No. 2508085QF244 · Sep 2025–Aug 2027'],
['Contributions to Government-Funded Research','Participated in an NSFC General Program project on lifetime prediction and energy management of fuel cell–battery hybrid systems (62373340), and a National Key R&D Program task on model-driven integration across design, manufacturing and service (2020YFB1712402). Other projects address bidirectional guidance of EV charging and discharging through virtual power plants (2208085UD12), and the development of 5G-enabled intelligent battery management systems (GXXT-2019-002).','']
]},
{id:'engineering',title:'Engineering Practice & Intellectual Property',items:[
['51 kW-Class Fuel Cell Controller','Developed a controller hardware platform integrating energy management modules, with support for multiple communication protocols, hardware-in-the-loop testing interfaces and real-time control, enabling algorithm deployment and experimental validation.',''],
['Industry Collaboration & Technical Services','Contributed to lithium-ion battery modeling for rail-transit UPS systems and core BMS algorithms with Shanghai Electric; fuel cell management systems with Anhui Li’anji Technology; and fault diagnosis and early safety warning for electrical energy storage with State Grid’s Lu’an branch in Anhui.',''],
['Selected Granted Invention Patents','Energy management for fuel cell hybrid vehicles using a type-II fuzzy decision framework (CN121849112B; first inventor); capacity sizing method and system for hybrid power sources in battery electric vehicles (CN112434374B).','Portfolio: 16 patents and applications, including 5 granted invention patents, 8 published invention patent applications, and 3 granted utility model patents.']
]},
{id:'teaching',title:'Teaching & Student Mentoring',items:[
['Undergraduate & Graduate Courses','Undergraduate: Microcontroller Principles and Applications (CBL), Microcontroller Laboratory, Introduction to Artificial Intelligence (including a bilingual offering), and Communication Principles. Graduate: Intelligent Battery Management Technology and Frontiers of Artificial Intelligence.','327 teaching hours in 2025–2026; approximately 6 undergraduate thesis students and 3 master’s students supervised annually.'],
['Teaching Research & Recognition','First Prize, Higher Education Teaching Achievement Award of the China Simulation Federation (2026; third of six contributors); First Prize in Anhui University’s teaching demonstration for newly appointed faculty (2024). The teaching research paper “Teaching Design and Exploration for a Microcontroller Course in the Era of Generative AI” has been accepted by Education and Teaching Forum.',''],
['Student Innovation & Competitions','Students received a national Third Prize in the Global Campus Artificial Intelligence Algorithm Elite Competition and an Anhui provincial Second Prize in the Metrology and Instrumentation Graduation Design Competition in 2026. In 2025, students won two Anhui provincial Second Prizes in the Chinese Collegiate Computing Competition and a Third Prize in the East China Region III preliminary round of the Siemens Cup competition. Supervised undergraduates have published three EI-indexed conference papers as first authors.','Lead supervisor for 1 national-level and 2 provincial-level undergraduate innovation and entrepreneurship training projects; the provincial projects include 1 completed and 1 ongoing project.']
]}
];
// Keep English aligned with the current Chinese profile, rather than the older bio.
Object.assign(en, {
  heroIntro: 'I joined the <strong>School of Electrical Engineering and Automation, Anhui University</strong> in July 2024. My research addresses new-energy vehicles and advanced energy storage systems, focusing on intelligent energy management, state estimation and lifetime prediction, and capacity sizing and multi-objective optimization.',
  aboutParagraph1: 'I received my bachelor’s degree from Beijing Jiaotong University and my Ph.D. in Control Science and Engineering from the University of Science and Technology of China, supervised by Prof. Zonghai Chen. My research starts with physics-based modeling and state perception, connecting intelligent decision-making, optimal control and hardware validation, with a focus on efficiency, safety and lifetime in fuel cell–battery hybrid vehicles and battery energy storage systems.',
  aboutParagraph2: 'I lead projects funded by the National Natural Science Foundation of China Young Scientists Fund (Category C) and the Anhui Provincial Natural Science Foundation Young Scientists Fund (Category C). I also participate in government-funded research, including the National Key R&D Program, and university–industry technical collaborations. As of November 2026, my Google Scholar profile records 3,251 citations and an h-index of 21; my patent portfolio includes five granted invention patents and three granted utility model patents.',
  status: 'Open to academic exchange, student supervision and research collaboration',
  researchLead: 'Research themes: how to configure systems, perceive their states, and make energy management decisions.',
  contactHeading: 'I welcome academic exchange and collaboration in intelligent energy management, battery health management and optimal control.',
  footerNote: 'Anhui University · School of Electrical Engineering and Automation · Updated November 2026',
  research: [
    {number:'01',title:'Intelligent Energy Management for Fuel Cell–Battery Hybrid Vehicles',description:'Adaptive fuzzy control, predictive control and reinforcement learning for complex driving conditions and connected environments, balancing hydrogen consumption, efficiency, safety and system lifetime. Representative work appears in IEEE TTE, Applied Energy, ECM and IJHE.'},
    {number:'02',title:'State Estimation & Lifetime Prediction',description:'Integrating fractional-order physics-based models, transfer learning and time-series learning for battery state-of-charge, core-temperature and state-of-health estimation, as well as fuel-cell degradation behavior and long-term voltage prediction.'},
    {number:'03',title:'Capacity Sizing & Topology Optimization',description:'Joint optimization of capacity sizing, topology evaluation and energy management for battery–supercapacitor and fuel-cell hybrid power systems, considering cost-effectiveness, aging and dynamic performance.'}
  ]
});
en.education[0].place='School of Electrical Engineering and Automation; currently Assistant to the Department Head and Master’s Supervisor';
en.news[0].text='First Prize, Higher Education Teaching Achievement Award of the China Simulation Federation; third of six contributors.';
en.news.push(
  {date:'2025',text:'Rated Excellent in both the faculty ethics assessment and the annual performance evaluation; received a commendation from the CPC Anhui University Committee.'},
  {date:'2026',text:'Publicity Chair for ECITech; Technical Program Committee member for MLCIPR and ICPRE.'}
);
// Official English title and author romanization from the journal landing page:
// https://dgjsxb.ces-transaction.com/EN/abstract/abstract10769.shtml
// The journal lists pp. 701–713; p. 724 belongs to the following article.
paper.description='电工技术学报，41(02): 701–713.';
en.publications={
  primary:zh.publications.primary.map(item=>item===paper?{
    ...item,
    venue:'Trans. China Electrotech. Soc.',
    title:'Prediction of Degradation Behavior in Proton Exchange Membrane Fuel Cells Based on Bi-Long Short-Term Memory and Attention Mechanism',
    authors:'D. Yang, H. Lü, M. Li*, J. Tian, Y. Liao',
    description:'Transactions of China Electrotechnical Society, 41(2): 701–713. (In Chinese)'
  }:item),
  collaborative:zh.publications.collaborative
};
const anchor=document.querySelector('#contact');
for(const {id} of zh.detailSections){const s=document.createElement('section');s.id=id;s.className='content-section section-shell';anchor.before(s);}
const metrics=document.querySelectorAll('.metric-grid strong');metrics[0].textContent='10';metrics[1].textContent='3,251';metrics[2].textContent='5';
})();
