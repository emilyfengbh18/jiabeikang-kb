const records = [
  {
    id: "product-training-overview",
    title: "产品介绍与产品培训资料总览",
    module: "产品",
    submodule: "产品介绍与培训",
    flags: ["内部参考", "合规风险"],
    summary: "包含新品英文介绍、单品产品定义、产品提案、市场报告、剂型培训等资料，适合业务员查产品方向、卖点和内部培训信息。",
    keywords: ["产品介绍", "产品培训", "新品提案", "剂型介绍", "英文资料", "产品定义"],
    keyInfo: [
      "涵盖软糖、胶囊、滴剂、粉末、口服液、片剂、啫喱等剂型培训。",
      "含 Jiabeikang New Products、May Product Proposal、虾青素、DHM、女性皮质醇等产品提案资料。",
      "纳豆激酶、铁蛋白、肌醇、牛内脏等文件偏市场调研、竞品分析和产品定义。"
    ],
    customer: [
      "可整理成客户版产品目录或单品介绍后发送。",
      "客户版需删除内部成本、竞品链接、未审核功效和敏感表述。"
    ],
    internal: [
      "原始产品提案、市场报告、竞品分析和产品定义表建议作为内部参考。",
      "产品卖点、适用人群、成分和剂型信息需与真实配方及标签资料交叉核对。"
    ],
    confirm: [
      "价格、MOQ、交期、库存、样品政策、检测报告和证书有效性需人工确认。",
      "部分产品方向是否仍在售或是否有新版本资料需人工确认。"
    ],
    risk: [
      "涉及血压、胆固醇、抗凝、贫血、宿醉、护肝、抗癌、激素平衡、睡眠等表达，不能直接作为保健品宣传话术。",
      "对外使用前必须按目标市场法规和真实文件改写。"
    ],
    sources: [
      { path: "./source_files/source_041.pdf", name: "（已压缩）各种剂型培训文件.pdf" },
      { path: "./source_files/jiabeikang_new_products_english_version_2.pdf", name: "（已压缩）Jiabeikang New Products - English Version.pdf" },
      { path: "./source_files/jiabeikang_new_products_english_version.pdf", name: "Jiabeikang New Products - English Version.pdf" },
      { path: "./source_files/jiabeikang_s_may_product_proposal_english_version.pdf", name: "Jiabeikang's May Product Proposal (English Version).pdf" },
      { path: "./source_files/astaxanthin_product_proposal_en_landscape.pdf", name: "Astaxanthin_Product_Proposal_EN_Landscape.pdf" },
      { path: "./source_files/dhm_product_proposal_us_amazon_feb_2026.pdf", name: "DHM_Product_Proposal_US_Amazon_Feb_2026.pdf" },
      { path: "./source_files/female_cortisol_supplement_market_report_en.pdf", name: "Female_Cortisol_Supplement_Market_Report_EN.pdf" },
      { path: "./source_files/source_033.xlsx", name: "纳豆激酶胶囊-产品定义.xlsx" },
      { path: "./source_files/2606.xlsx", name: "铁蛋白+肌醇+牛内脏产品分析&产品提案2606.xlsx" },
      { path: "./source_files/source_025.jpg", name: "淀粉酶和钢模区别.jpg" }
    ]
  },
  {
    id: "ready-stock-formulas-2025",
    title: "2025 JBK 现货产品清单（含配方）",
    module: "产品",
    submodule: "现货产品目录",
    flags: ["内部参考", "需确认", "合规风险"],
    summary: "2025 JBK ready stock with formulas，包含产品图片、Formula、Product Name、Specification、Product Code。",
    keywords: ["现货产品", "Ready Stock", "含配方", "产品编码", "产品目录", "Formula"],
    keyInfo: [
      "覆盖软糖、胶囊、软胶囊、粉剂、滴剂、果冻、饮品、树脂、蜂蜜条等剂型。",
      "字段包括 Photo、Formula、Product Name、Specification、Product Code。",
      "可用于业务员快速查看现货产品方向和基础规格。"
    ],
    customer: [
      "可整理成客户版现货产品目录，仅保留产品名称、剂型、规格、产品编码和产品图片。",
      "配方、内部编码规则和敏感产品名建议先审核后再外发。"
    ],
    internal: [
      "Formula、产品编码、装箱规格和全表建议内部使用。",
      "适合与价格表、库存表、COA、标签资料配套查询。"
    ],
    confirm: [
      "实时库存、价格、MOQ、交期、是否仍可售，资料中未提供，需人工确认。",
      "每个产品是否有最新标签、检测报告或 COA 需人工确认。"
    ],
    risk: [
      "Weight loss、Fat Burner、Skin Whitening、Breast Enlargement、Hip/Butt Enlargement、GLP-1、BPC-157、Testosterone、Anti-Aging、Nerve Calming 等方向对外需合规审核。"
    ],
    sources: [
      { path: "./source_files/2025_jbk_ready_stock_with_formulas_06_11_20250611102918.pdf", name: "2025 JBK ready stock with formulas(含配方)06.11_20250611102918.pdf" }
    ]
  },
  {
    id: "ready-stock-efficacy-2025",
    title: "现货产品功效表 2025",
    module: "产品",
    submodule: "现货产品卖点",
    flags: ["内部参考", "合规风险", "需确认"],
    summary: "现货产品名称、规格、装箱规格和功效/卖点表，适合内部快速了解产品方向。",
    keywords: ["现货产品功效表", "产品功效", "EFFICACY", "规格", "装箱"],
    keyInfo: [
      "字段包括 Photo、Name、Specification、Packing size、EFFICACY。",
      "包含维生素、胶原蛋白、谷胱甘肽、BBL、Maca、生物素、鱼油、GABA、KETO、益生菌、Shilajit 等产品方向。"
    ],
    customer: [
      "不建议原文发客户。",
      "可按具体产品提炼为合规版卖点，如 support、help maintain、contribute to wellness。"
    ],
    internal: [
      "用于业务员内部检索产品方向、规格和初步卖点。",
      "对外话术需结合真实配方、标签和目标市场法规重新写。"
    ],
    confirm: [
      "功效描述是否对应真实配方、检测和标签，需人工确认。",
      "产品是否仍为现货、价格和交期需人工确认。"
    ],
    risk: [
      "原表含 whitening、weight loss、fat burner、breast/hip enlargement、testosterone、BPC-157、antibacterial、antiviral、anti-aging 等敏感表达。"
    ],
    sources: [
      { path: "./source_files/2025_20250110192348.pdf", name: "现货产品功效表 (2025)_20250110192348.pdf" }
    ]
  },
  {
    id: "dosage-shape-reference",
    title: "剂型规格、口味与模具参考图",
    module: "产品",
    submodule: "剂型与包装资料",
    flags: ["可发客户", "需确认"],
    summary: "胶囊尺寸、口味、片剂模具、软胶囊形状、软糖模具等参考图，适合客户确认外观方向。",
    keywords: ["胶囊尺寸", "口味", "片剂模具", "软胶囊形状", "软糖模具", "gummy mold"],
    keyInfo: [
      "胶囊尺寸图包含 00#、0#、1#、2#、3#、4# 的长度、直径、容量和约灌装量。",
      "口味图包含葡萄、苹果、草莓、桃子、蓝莓、百香果、梨、柠檬、石榴、树莓、橙子、樱桃、西瓜、菠萝等。",
      "软糖模具包含小熊、爱心熊、花瓣、树莓、爱心、子弹头、半圆、考拉、苹果、夹心树莓、夹心方块、方形等。"
    ],
    customer: [
      "可作为形状、口味、尺寸参考发客户。",
      "建议话术：以下为部分剂型、口味和模具参考，具体可选方案、克重、MOQ、打样效果和生产可行性需按项目确认。"
    ],
    internal: [
      "可用于打样前确认剂型、模具、颜色、口味和克重。",
      "适合和打样需求表、生产单模板搭配使用。"
    ],
    confirm: [
      "每个模具是否现成可用、开模费、MOQ、打样周期、不同口味是否适配具体配方，需人工确认。"
    ],
    risk: [
      "图片仅为外观参考，不能承诺最终效果完全一致。"
    ],
    sources: [
      { path: "./source_files/source_034.jpg", name: "胶囊尺寸.jpg" },
      { path: "./source_files/source_022.jpg", name: "口味.jpg" },
      { path: "./source_files/source_026.jpg", name: "片剂磨具.jpg" },
      { path: "./source_files/source_036.jpg", name: "软胶囊形状.jpg" },
      { path: "./source_files/2025.jpg", name: "软糖磨具2025.jpg" },
      { path: "./source_files/cb440187_aa65_484e_ba05_8e34a33bffcf.png", name: "企业微信截图_cb440187-aa65-484e-ba05-8e34a33bffcf.png" }
    ]
  },
  {
    id: "oral-dissolving-film",
    title: "新品口溶膜产品培训",
    module: "产品",
    submodule: "新品资料",
    flags: ["内部参考", "合规风险", "需确认"],
    summary: "口溶膜 Oral Dissolving Film 的产品认知、规格、打样、口味、颜色、尺寸和生产参数。",
    keywords: ["口溶膜", "Oral Film", "Oral Dissolving Film", "速溶膜", "打样费", "MOQ"],
    keyInfo: [
      "卷膜包装设计参考宽幅/长度为 45 x 80mm，设计时需预留边距。",
      "打样费：定制款 1500元/款；现有样品免费。",
      "建议尺寸 20 x 30mm 损耗率较低；厚度约 0.1mm；重量 300mg以内；有效成分约 45%-50%。",
      "崩解时间 5-30秒；生产周期为确认配方后约 15天；起订量 50万片，20万片也可做但单价高。"
    ],
    customer: [
      "可整理为客户版：口溶膜是一种便携型薄膜剂型，可在口腔中快速溶解，颜色、口味、尺寸和包装可按配方及打样结果确认。",
      "具体配方、规格、MOQ、价格和交期需按项目需求确认。"
    ],
    internal: [
      "Word 文件偏生产、打样、规格参数；PDF 偏产品认知和销售应用。",
      "打样费、损耗率、MOQ、生产周期、尺寸建议、卷膜设计注意事项建议内部使用。"
    ],
    confirm: [
      "客户项目是否适合口溶膜剂型、具体规格和成本需人工确认。",
      "目标市场是否允许相关成分和剂型需法规确认。"
    ],
    risk: [
      "培训 PDF 中出现药品、止痛药、抗过敏、抗焦虑、急救、心绞痛、口腔消炎、戒烟、CBD/THC、快速见效等表达，不适合作为保健品外宣话术。"
    ],
    sources: [
      { path: "./source_files/source_023.docx", name: "口溶膜.docx" },
      { path: "./source_files/source_024.pdf", name: "新品口溶膜产品培训.pdf" }
    ]
  },
  {
    id: "company-profile",
    title: "公司介绍英文宣传册",
    module: "公司资料",
    submodule: "公司介绍",
    flags: ["可发客户", "需确认"],
    summary: "英文版公司宣传册，定位为膳食补充剂一站式合同制造商，展示公司概况、工厂和服务能力。",
    keywords: ["公司介绍", "企业介绍", "Jiabeikang", "OEM", "ODM", "Company Profile"],
    keyInfo: [
      "公司名：JIABEIKANG (Guangzhou) Pharmaceutical Holdings Co., Ltd.",
      "展示内容包括公司概况、工厂/车间、生产区域、员工规模、GMP 标准车间、研发配方、内部实验室检测、包装设计、标签合规支持、批次文件和营销支持。",
      "封面或页面中出现 ISO、Halal、GMP、FDA、Gluten Free 等图标或字样。"
    ],
    customer: [
      "可作为英文版公司介绍资料发海外客户。",
      "建议先确认是否为最新版，并确认联系方式、地址、资质图标是否准确。"
    ],
    internal: [
      "公司规模、员工数、车间数、生产面积、实验室面积等按宣传册记录。",
      "客户索要资质证明时，最好配套发对应证书文件。"
    ],
    confirm: [
      "ISO、Halal、GMP、FDA、Gluten Free 是否有对应有效证书或注册文件，需人工确认。",
      "Free at Sample Stage、free packaging design 等免费服务适用条件需人工确认。"
    ],
    risk: [
      "FDA 相关表达要谨慎，不能说成 FDA 认证或 FDA 批准产品，应以真实文件表述为准。"
    ],
    sources: [
      { path: "./customer_packages/company_profile_certificates/package_007.pdf", name: "（已压缩）公司.pdf" }
    ]
  },
  {
    id: "customer-pack-company-certificates",
    title: "客户资料包：公司介绍 + 常用资质证书",
    module: "客户资料包",
    submodule: "公司介绍 / 资质证书",
    flags: ["可发客户", "需确认"],
    summary: "已整理成可复制发送的完整 PDF 文件包，包含公司介绍、FFR、GMP、HACCP、FSSC 22000 和同一主体说明。",
    keywords: ["客户资料包", "公司介绍", "资质证书", "证书", "GMP", "HACCP", "FSSC", "FFR", "PDF"],
    keyInfo: [
      "该资料包中的文件均为完整 PDF，不拆页、不转图片。",
      "业务员可直接点击 ZIP 资料包或单个 PDF 文件，作为附件发送给客户。",
      "包含公司介绍 PDF、FDA Food Facility Registration、NSF GMP、HACCP、FSSC 22000、Red Kangaroo & Jiabeikang 同一主体说明。"
    ],
    customer: [
      "可按客户需求选择发送公司介绍和对应证书 PDF。",
      "建议随邮件/聊天说明：证书和注册信息以原文件有效期及官方核验结果为准。"
    ],
    internal: [
      "发送前需确认客户需要的是公司介绍、工厂体系认证，还是单品检测报告。",
      "如客户只问 GMP/HACCP/FSSC，不建议一次性发送无关证书。"
    ],
    confirm: [
      "证书实时有效性、二维码/官网查询结果、是否覆盖客户目标产品和目标市场，需人工确认。",
      "FDA FFR 只能表述为食品设施注册，不应表述为 FDA 认证或 FDA 批准。"
    ],
    risk: [
      "对外不能扩大证书覆盖范围，不能把体系认证说成单品认证。",
      "公司介绍中的资质图标如需对外强调，需有对应真实文件支持。"
    ],
    sources: [
      { path: "./customer_packages/company_profile_certificates.zip", name: "公司介绍+资质证书.zip" },
      { path: "./customer_packages/company_profile_certificates/package_007.pdf", name: "（已压缩）公司.pdf" },
      { path: "./customer_packages/company_profile_certificates/food_facility_registration_ffr_view_registration.pdf", name: "Food Facility Registration (FFR) - View Registration.pdf" },
      { path: "./customer_packages/company_profile_certificates/gmp_red_kangaroo_international_biotechnology_guangzhou_co_ltd_275.pdf", name: "GMP-Red Kangaroo International Biotechnology (Guangzhou) Co., Ltd-27年5月-加码.pdf" },
      { path: "./customer_packages/company_profile_certificates/haccp_red_kangaroo_international_biotechnology_guangzhou_co_ltd_286.pdf", name: "HACCP-Red Kangaroo International Biotechnology (Guangzhou) Co., Ltd.-28年6月.pdf" },
      { path: "./customer_packages/company_profile_certificates/iso_fssc22000_red_kangaroo_international_biotechnology_guangzhou_co_ltd_287.pdf", name: "ISO-FSSC22000-Red Kangaroo International Biotechnology (Guangzhou) Co., Ltd-28年7月.pdf" },
      { path: "./customer_packages/company_profile_certificates/red_kongaroo_jiabeikang.pdf", name: "Red Kongaroo & Jiabeikang 同一主体.pdf" }
    ]
  },
  {
    id: "certifications-main",
    title: "认证资质：FFR / NSF GMP / HACCP / FSSC 22000",
    module: "认证检测",
    submodule: "体系认证",
    flags: ["可发客户", "需确认"],
    summary: "Red Kangaroo 主体下的 FDA FFR、NSF GMP、HACCP、FSSC 22000 及 Jiabeikang 同一主体说明。",
    keywords: ["认证资质", "NSF", "GMP", "HACCP", "FSSC22000", "FDA FFR", "同一主体"],
    keyInfo: [
      "FDA Food Facility Registration：状态 VALID，到期 2026-12-31。",
      "NSF GMP Certificate of Conformity：到期 2027-05-25，产品类别包括 Capsule、Gummy、Powder、Tablet。",
      "NSF HACCP：有效期 2025-06-26 至 2028-06-25，范围包括 tablet candy、gel candy、solid beverages products。",
      "FSSC 22000 / ISO 22000：有效至 2028-07-08，范围包括 gummy candy、tablet candy、solid drinks。",
      "Red Kangaroo 与 Jiabeikang 的名称差异可用同一主体说明辅助解释。"
    ],
    customer: [
      "证书可按客户需求提供。",
      "FFR 可说明为 FDA Food Facility Registration，不能表述为 FDA 认证。"
    ],
    internal: [
      "Nina 文件夹中的 FFR、GMP、HACCP、FSSC 和同一主体说明与前面已入库版本完全重复，不需要重复入库。",
      "证书使用时需确认客户询问的是公司资质、工厂体系还是单品检测。"
    ],
    confirm: [
      "证书实时有效性、官网可查状态、二维码验证结果，资料中未提供实时核验结果，需人工确认。",
      "证书是否覆盖客户指定产品、工厂和目标市场需人工确认。"
    ],
    risk: [
      "NSF GMP/HACCP/FSSC 证书应按证书原文表述，不要扩大到未覆盖产品或未覆盖工厂。",
      "FDA FFR 是食品设施注册，不等于 FDA 认证、FDA 批准或 FDA 背书。"
    ],
    sources: [
      { path: "./customer_packages/company_profile_certificates/food_facility_registration_ffr_view_registration.pdf", name: "Food Facility Registration (FFR) - View Registration.pdf" },
      { path: "./customer_packages/company_profile_certificates/gmp_red_kangaroo_international_biotechnology_guangzhou_co_ltd_275.pdf", name: "GMP-Red Kangaroo International Biotechnology (Guangzhou) Co., Ltd-27年5月-加码.pdf" },
      { path: "./customer_packages/company_profile_certificates/haccp_red_kangaroo_international_biotechnology_guangzhou_co_ltd_286.pdf", name: "HACCP-Red Kangaroo International Biotechnology (Guangzhou) Co., Ltd.-28年6月.pdf" },
      { path: "./customer_packages/company_profile_certificates/iso_fssc22000_red_kangaroo_international_biotechnology_guangzhou_co_ltd_287.pdf", name: "ISO-FSSC22000-Red Kangaroo International Biotechnology (Guangzhou) Co., Ltd-28年7月.pdf" },
      { path: "./customer_packages/company_profile_certificates/red_kongaroo_jiabeikang.pdf", name: "Red Kongaroo & Jiabeikang 同一主体.pdf" }
    ]
  },
  {
    id: "sgs-creatine-gummy",
    title: "SGS 肌酸软糖检测报告 QDF25-0060953-01A1",
    module: "认证检测",
    submodule: "单品检测报告",
    flags: ["内部参考", "需确认"],
    summary: "SGS 肌酸软糖检测报告，报告编号 QDF25-0060953-01A1，发布于 2025-08-07。",
    keywords: ["SGS", "肌酸软糖", "检测报告", "Creatine Gummies", "QDF25-0060953-01A1"],
    keyInfo: [
      "客户名称：红袋鼠国际生物科技（广州）有限公司。",
      "样品名称：肌酸软糖；样品描述：瓶装样品。",
      "样品接收日期：2025-07-21；检测周期：2025-07-21 至 2025-07-28。",
      "检测结果：肌酸一水合物 7.1 g/份；肌酸 6.2 g/份。",
      "备注：每份 4 粒，每粒 5g，由客户提供；原报告 QDF25-0060953-01 已作废，由本报告替代。"
    ],
    customer: [
      "不建议直接作为营销宣传资料外发。",
      "如客户确需报告，应人工确认使用权限后提供完整报告，不要摘取结果做夸大宣传。"
    ],
    internal: [
      "应放入检测报告，不应放在 NSF 认证。",
      "适合回答肌酸软糖是否有 SGS 检测资料。"
    ],
    confirm: [
      "报告是否可外发、是否需要授权、是否对应客户当前批次和产品，需人工确认。"
    ],
    risk: [
      "报告注明检测结果仅与被检测物品有关，且仅作为科研、教学或内部质量控制之用。"
    ],
    sources: [
      { path: "./source_files/qdf25_0060953_01a1_o_gzafl202501858686.pdf", name: "QDF25-0060953-01A1 (O-GZAFL202501858686)肌酸软糖检测认证.pdf" }
    ]
  },
  {
    id: "sampling-order-logistics",
    title: "跟单物流：打样、下单、样品流程与一件代发 SOP",
    module: "跟单物流",
    submodule: "流程 SOP",
    flags: ["内部参考", "需确认"],
    summary: "跟单物流培训资料，包含打样需求表、下单和样品流程、一件代发全流程 SOP。",
    keywords: ["跟单物流", "下单流程", "样品流程", "打样需求表", "一件代发", "SOP", "物流跟踪"],
    keyInfo: [
      "打样需求表要求：粉剂、硬胶囊、口服液、滴剂等打样信息填写规范。",
      "下单&样品流程：产品名称、规格、数量、内包、包装工艺、标签、瓶盖、膜、打码、装箱重量等字段。",
      "一件代发 SOP：客户开发、商机确认、业务接手、报价方案、打样寄样、成交签约、收款、系统对接、订单处理、仓库发货、物流跟踪、售后处理、复购升级。"
    ],
    customer: [
      "原文件不建议直接发客户。",
      "可提炼成客户版流程说明：下单前需确认产品名称、规格、数量、包装、标签设计和物流方式；样品打样需明确剂型、配方方向、包装要求和是否需要真实添加或概念样。"
    ],
    internal: [
      "内部岗位分工、CRM/ERP/WMS 等系统工具、KPI、财务确认、报价模板和审批信息仅供内部参考。",
      "一件代发流程适合业务员解释订单履约节点。"
    ],
    confirm: [
      "具体打样周期、样品费用、下单起订量、物流时效、售后赔付规则、是否支持某个国家/平台的一件代发，需人工确认。"
    ],
    risk: [
      "对外表达物流和售后时避免绝对化，如保证24小时发货、一定无异常；建议使用常规情况下、以实际订单和物流安排为准。"
    ],
    sources: [
      { path: "./source_files/source_044.pdf", name: "（已压缩）打样需求表要求.pdf" },
      { path: "./source_files/source_039.pdf", name: "（已压缩）下单&样品流程及要求.pdf" },
      { path: "./source_files/sop.png", name: "一件代发sop全流程.png" }
    ]
  },
  {
    id: "templates-main",
    title: "外贸资料与文档模板总览",
    module: "模板",
    submodule: "报价 / 发票 / 生产单",
    flags: ["内部参考", "可发客户", "需确认"],
    summary: "生产单、PI、CI、PL、Quotation、项目跟进表、生产进度表、产品开发定金 PI 案例等模板资料。",
    keywords: ["模板", "生产单", "PI", "CI", "PL", "Quotation", "Invoice", "报价单", "项目跟进", "生产进度"],
    keyInfo: [
      "报价单主模板：Quotation.xlsx。",
      "PI / CI / PL 主模板：JBK Invoice Sample 2025年8月(1).xlsxpi模板.xlsx；旧版 WPS 模板归档。",
      "生产单主模板：生产单-模版 2026.xlsx。",
      "项目跟进模板：Gummy series process；生产进度跟进模板：Production Follow-up Chart。",
      "产品开发定金 PI 案例：PI For Product Development 2026.7.1.pdf。"
    ],
    customer: [
      "Quotation、PI、CI、PL 填好并审核后可发客户。",
      "模板需替换客户信息、产品、数量、价格、账号、联系方式后再发送。"
    ],
    internal: [
      "生产单、项目跟进、生产进度表属于内部协作资料，不建议发客户。",
      "Nina 文件夹中的 Quotation PDF 和 PI PDF 是真实案例，不是空白模板。"
    ],
    confirm: [
      "报价单中的交期、样品费、付款条款、产能、银行账户是否最新版，需人工确认。",
      "Invoice 中 HS Code、金额、箱规、毛重、体积、客户信息每次出单都需人工核对。",
      "产品开发定金 2000 美元、违约金 0.5%/天、仓储费 4美元/平方米/天是否为通用条款，需人工确认。"
    ],
    risk: [
      "模板和案例中可能含真实客户、联系人、电话、银行账户、价格和付款条款，不能直接外发或转发。",
      "银行信息属于敏感资料，对外发送前必须确认收款主体和账户无误。"
    ],
    sources: [
      { path: "./source_files/2026.xlsx", name: "生产单-模版 2026.xlsx" },
      { path: "./source_files/jbk_invoice_sample_20258_1_xlsxpi.xlsx", name: "JBK Invoice Sample 2025年8月(1).xlsxpi模板.xlsx" },
      { path: "./source_files/quotation.xlsx", name: "Quotation.xlsx" },
      { path: "./source_files/gummy_series_process_xlsx.xlsx", name: "Gummy series process.（项目跟进表）xlsx.xlsx" },
      { path: "./source_files/production_follow_up_chart.xlsx", name: "Production Follow-up Chart.xlsx" },
      { path: "./source_files/quotation.pdf", name: "Quotation .pdf" },
      { path: "./source_files/pi_for_product_development_2026_7_1.pdf", name: "PI For Product Development 2026.7.1.pdf" },
      { path: "./source_files/sample_invoice2026_6_30.pdf", name: "Sample Invoice2026.6.30.pdf" }
    ]
  },
  {
    id: "foreign-trade-manual",
    title: "外贸部业务 SOP 实操总手册",
    module: "外贸 SOP",
    submodule: "总手册",
    flags: ["内部参考"],
    summary: "外贸新人、开发专员、业务员和外贸经理带教使用的业务 SOP 实操手册，共 81 页。",
    keywords: ["外贸SOP", "外贸实操手册", "新人培训", "客户开发", "询盘回复", "报价流程", "CRM"],
    keyInfo: [
      "外贸业务主线：产品知识、资料准备、询盘回复、客户开发、服务客户、持续学习、培训考核。",
      "新人 1-4 周学习和产出要求：产品学习表、FAQ、模拟邮件、客户背调、开发记录、完整客户案例复盘。",
      "强调所有客户必须进入 CRM，所有报价必须留底，所有承诺必须写清交期、付款和责任边界。",
      "包含产品学习、竞品背调、车间学习、客户问交期/样品/质量问题的标准回答方向。"
    ],
    customer: [
      "不建议发客户。"
    ],
    internal: [
      "用于业务员培训、SOP 查询和主管带教。",
      "适合回答客户开发步骤、报价前确认事项、交期解释、合规话术和 CRM 记录要求。"
    ],
    confirm: [
      "若手册内模板或流程与后续新版制度冲突，应以最新正式制度为准。"
    ],
    risk: [
      "手册包含内部话术、考核和流程要求，不应外发。"
    ],
    sources: [
      { path: "./source_files/sop_pptx.pdf", name: "（已压缩）总手册-外贸部业务SOP实操手册 pptx.pdf" }
    ]
  },
  {
    id: "competitor-products",
    title: "同行产品与竞品参考资料",
    module: "市场竞品",
    submodule: "同行产品",
    flags: ["内部参考", "需确认", "合规风险"],
    summary: "同行工厂、保健品品牌同行、合作客户和品牌热销品参考，包含 Amazon 产品截图。",
    keywords: ["同行产品", "竞品资料", "保健品品牌同行", "保健品工厂同行", "Amazon竞品", "热销品"],
    keyInfo: [
      "目录包含保健品工厂同行、保健品品牌同行、保健品合作客户、品牌热销品。",
      "可参考海外品牌的产品包装、卖点呈现、规格、价格区间和评论量。",
      "包含胶原蛋白软糖、Shilajit、宠物营养滴剂、复合营养品等截图。"
    ],
    customer: [
      "不建议直接发客户。"
    ],
    internal: [
      "用于内部选品灵感、竞品观察、包装风格参考和开发信素材方向。",
      "不能把同行资料包装成加蓓康产品信息。"
    ],
    confirm: [
      "同行信息、品牌历史、热销数据、价格、评分、购买量、合作客户真实性和更新时间需人工确认。"
    ],
    risk: [
      "不能照搬竞品功效宣传语，尤其不能把同行或平台页面内容改成加蓓康产品功效。",
      "竞品截图中可能含疾病、免疫、抗生素、能量支持等敏感表达。"
    ],
    sources: [
      { path: "./source_files/ppt.pdf", name: "（已压缩）同行产品ppt.pdf" }
    ]
  },
  {
    id: "meeting-product-process",
    title: "会议纪要：保健品品类与生产流程解析",
    module: "会议纪要",
    submodule: "产品跟单",
    flags: ["内部参考", "合规风险"],
    summary: "06-22 会议纪要，围绕保健品主要品类、生产流程、出口运输、样品政策、价格定位和概念添加问题。",
    keywords: ["会议纪要", "产品跟单", "生产流程", "软糖工艺", "胶囊", "样品政策", "概念添加"],
    keyInfo: [
      "软糖为主要产品，常规模具包括爱心熊、小苹果等；爱心熊为常备模具，生产周期稳定约 15天，冷门模具可能 20-25天。",
      "软糖存在果胶、复合胶、淀粉膜和钢膜工艺差异，高温运输易导致融化粘连甚至发霉。",
      "硬胶囊和软胶囊有不同工艺，软胶囊一上机即生产约 30万粒，无法手工打样。",
      "样品收费一般为 100美元/两瓶，业务可根据客户潜力申请免费打样；寄样运费通常由客户承担。",
      "强调客户要求检测时需明确真实添加和检测需求。"
    ],
    customer: [
      "不建议原文发客户。",
      "可提炼成客户版生产流程说明和打样注意事项。"
    ],
    internal: [
      "用于业务员理解剂型、生产、物流、样品政策和跟单注意事项。",
      "适合回答客户关于交期、模具、运输、样品和真实添加的问题。"
    ],
    confirm: [
      "样品费、免费寄样名额、生产周期、起订量等是否仍按会议口径执行需人工确认。"
    ],
    risk: [
      "纪要中出现壮阳、概念添加、真实添加等敏感内容，只能内部理解和风险提醒。",
      "对外不可使用治疗、壮阳、保证检测等医疗化或绝对化表达。"
    ],
    sources: [
      { path: "./source_files/06_22.docx", name: "纪要_06-22 保健品品类与生产流程解析.docx" }
    ]
  },
  {
    id: "meeting-sampling-oa",
    title: "会议纪要：打样流程、OA 流程与数据规范",
    module: "会议纪要",
    submodule: "打样跟单",
    flags: ["内部参考", "需确认"],
    summary: "06-27 两份打样会议纪要，明确 OA 打样申请、字段填写、样品变更、工程师反馈和流程留痕要求。",
    keywords: ["会议纪要", "打样流程", "OA打样", "数据规范", "字段填写", "样品变更", "流程留痕"],
    keyInfo: [
      "每次申请原则上仅限一个品项，每个 SKU 应单独发起一个打样流程。",
      "客户名称、出口国家、需求数量、剂型、模具、颜色、口味、胶囊材质、配方含量、检测类型、收款信息、客户级别、业务代码、邮寄地址等需按规范填写。",
      "同一配方不同口味可合并，前提是共用配方编号；不同添加量建议分别发起流程。",
      "样品变更：未打样可驳回修改，已打样需重新提交申请。",
      "所有沟通建议通过 OA 备注并 @ 当前节点人员，减少私聊和拉群，确保可追溯。"
    ],
    customer: [
      "不建议发客户。"
    ],
    internal: [
      "用于业务员提交打样前自查字段是否完整。",
      "适合和打样需求表要求、下单样品流程资料配套使用。"
    ],
    confirm: [
      "OA 系统是否已正式上线、旧模式是否仍并行、最新字段要求是否有调整需人工确认。",
      "正常打样周期 3-5 天、原料到位后 3 天内出样等口径需按当前工厂排期确认。"
    ],
    risk: [
      "真实添加、检测样、概念添加、保色保味添加等字段需谨慎记录，避免售后纠纷。",
      "mg 与 mcg 单位混淆属于高风险问题。"
    ],
    sources: [
      { path: "./source_files/06_27.pdf", name: "纪要_06-27 打样流程与数据规范.pdf" },
      { path: "./source_files/06_27_oa.pdf", name: "纪要_06-27 打样OA流程规范.pdf" }
    ]
  },
  {
    id: "meeting-new-product-development",
    title: "会议纪要：新品开发策略与竞品分析",
    module: "会议纪要",
    submodule: "新品开发",
    flags: ["内部参考", "合规风险", "需确认"],
    summary: "06-27 新品开发会议纪要，围绕肌醇代谢平衡粉、铁蛋白生发产品和牛内脏胶囊三款新品。",
    keywords: ["新品开发", "竞品分析", "肌醇", "铁蛋白", "牛内脏", "PMOS", "PCOS"],
    keyInfo: [
      "新品来源主要从新品飙升榜筛选，重点方向包括肌醇、女性铁蛋白补充剂、女性牛内脏产品。",
      "肌醇代谢平衡粉强调 40:1 肌醇与手性肌醇比例、独立条包、混合莓果味和 PMOS 新认知下的市场机会。",
      "铁蛋白产品包含液体饮和软糖方向，强调温和补铁、VC 与铁协同、颜色变深和铁锈味问题。",
      "牛内脏胶囊强调草饲来源、降低添加量、改善用户适应过程和 0 号胶囊剂型。",
      "行动项包括提供样品、发布外贸售价、安排打样流程培训。"
    ],
    customer: [
      "不建议原文发客户。",
      "可以在合规审核后整理为客户版新品方向介绍。"
    ],
    internal: [
      "用于新品选品、竞品分析和业务员理解产品开发逻辑。",
      "适合回答这三个新品方向为什么开发、客户痛点是什么、剂型选择如何考虑。"
    ],
    confirm: [
      "PMOS/PCOS 医学事件、文献来源、产品外贸售价、样品状态和配方落地情况需人工确认。",
      "具体成分含量、成本和包装方案需按正式产品资料确认。"
    ],
    risk: [
      "涉及 PCOS/PMOS、缺铁性贫血、脱发、激素平衡、副作用、恶心、噩梦等敏感内容，对外需合规改写。",
      "不能以医学疾病治疗逻辑宣传保健品。"
    ],
    sources: [
      { path: "./source_files/06_27_2.pdf", name: "纪要_06-27 新品开发策略与竞品分析.pdf" }
    ]
  }
];

const state = {
  module: "全部",
  visibility: "全部",
  query: "",
  selectedId: null
};

const moduleNav = document.getElementById("moduleNav");
const cardList = document.getElementById("cardList");
const detailPanel = document.getElementById("detailPanel");
const searchInput = document.getElementById("searchInput");
const resultTitle = document.getElementById("resultTitle");
const resultCount = document.getElementById("resultCount");
const resetButton = document.getElementById("resetButton");
const statsGrid = document.getElementById("statsGrid");

function normalizeSource(source) {
  if (typeof source === "string") {
    return { path: source, name: source.split("/").pop() };
  }
  return source;
}

function fileHref(source) {
  return encodeURI(normalizeSource(source).path);
}

function localSourceHref(source) {
  return normalizeSource(source).path;
}

function isPackageSource(source) {
  return normalizeSource(source).path.includes("./customer_packages/");
}

function localPackageHref(source) {
  return normalizeSource(source).path;
}

function sourceMeta(source) {
  const item = normalizeSource(source);
  const path = item.path;
  const name = item.name || path.split("/").pop();
  const extension = (name.includes(".") ? name.split(".").pop() : "file").toLowerCase();
  const imageTypes = ["jpg", "jpeg", "png", "webp", "gif"];
  const preservedTypes = ["jpg", "jpeg", "png", "pdf", "xlsx", "xls", "doc", "docx", "ppt", "pptx", "zip"];
  const officeTypes = ["xlsx", "xls", "doc", "docx", "ppt", "pptx"];
  let group = "FILE";

  if (extension === "pdf") group = "PDF";
  if (imageTypes.includes(extension)) group = "IMAGE";
  if (officeTypes.includes(extension)) group = "OFFICE";
  if (extension === "zip") group = "ZIP";

  return {
    path,
    name,
    extension,
    group,
    label: extension.toUpperCase(),
    isImage: imageTypes.includes(extension),
    isPreserved: preservedTypes.includes(extension)
  };
}

function primarySourceHref(source, meta = sourceMeta(source)) {
  return meta.path;
}

function sourceTypes(record) {
  const types = (record.sources || []).map((source) => sourceMeta(source).label);
  return Array.from(new Set(types));
}

function sourceCount() {
  return records.reduce((total, record) => total + (record.sources || []).length, 0);
}

function imageAndPdfCount() {
  return records.reduce((total, record) => {
    return total + (record.sources || []).filter((source) => {
      const meta = sourceMeta(source);
      return meta.isImage || meta.extension === "pdf";
    }).length;
  }, 0);
}

function textForSearch(record) {
  return [
    record.title,
    record.module,
    record.submodule,
    record.summary,
    ...(record.keywords || []),
    ...(record.keyInfo || []),
    ...(record.customer || []),
    ...(record.internal || []),
    ...(record.confirm || []),
    ...(record.risk || []),
    ...(record.sources || []).map((source) => { const item = normalizeSource(source); return `${item.name} ${item.path}`; })
  ].join(" ").toLowerCase();
}

function matchesRecord(record) {
  const moduleMatch = state.module === "全部" || record.module === state.module;
  const visibilityMatch = state.visibility === "全部" || record.flags.includes(state.visibility);
  const queryMatch = !state.query || textForSearch(record).includes(state.query.toLowerCase());
  return moduleMatch && visibilityMatch && queryMatch;
}

function filteredRecords() {
  return records.filter(matchesRecord);
}

function flagClass(flag) {
  if (flag === "可发客户") return "customer";
  if (flag === "内部参考") return "internal";
  if (flag === "合规风险") return "risk";
  if (flag === "需确认") return "confirm";
  return "";
}

function renderModules() {
  const modules = ["全部", ...Array.from(new Set(records.map((record) => record.module)))];
  moduleNav.innerHTML = modules.map((module) => {
    const count = module === "全部" ? records.length : records.filter((record) => record.module === module).length;
    const active = module === state.module ? " is-active" : "";
    return `
      <button class="module-button${active}" data-module="${module}">
        <span class="module-name">${module}</span>
        <span class="module-count">${count}</span>
      </button>
    `;
  }).join("");
}

function renderStats() {
  const stats = [
    ["资料卡片", records.length],
    ["源文件保留", sourceCount()],
    ["图片/PDF", imageAndPdfCount()],
    ["可发客户", records.filter((record) => record.flags.includes("可发客户")).length],
    ["需确认/风险", records.filter((record) => record.flags.includes("需确认") || record.flags.includes("合规风险")).length]
  ];

  statsGrid.innerHTML = stats.map(([label, value]) => `
    <div class="stat-card">
      <span>${label}</span>
      <strong>${value}</strong>
    </div>
  `).join("");
}

function renderCards() {
  const list = filteredRecords();
  resultTitle.textContent = state.module === "全部" ? "全部资料" : state.module;
  resultCount.textContent = `${list.length} 条匹配资料`;

  if (!list.length) {
    cardList.innerHTML = `<div class="no-results">没有找到匹配资料。请换一个关键词，或重置筛选。</div>`;
    renderDetail(null);
    return;
  }

  if (!state.selectedId || !list.some((record) => record.id === state.selectedId)) {
    state.selectedId = list[0].id;
  }

  cardList.innerHTML = list.map((record) => {
    const selected = record.id === state.selectedId ? " is-selected" : "";
    const types = sourceTypes(record);
    const sources = (record.sources || []).slice(0, 4);
    return `
      <article class="kb-card${selected}" data-id="${record.id}" tabindex="0">
        <div class="card-topline">
          <span class="chip">${record.module}</span>
          <span class="chip">${record.submodule}</span>
          ${record.flags.map((flag) => `<span class="chip ${flagClass(flag)}">${flag}</span>`).join("")}
        </div>
        <h3>${record.title}</h3>
        <p>${record.summary}</p>
        <div class="filetype-line">
          ${types.map((type) => `<span class="chip file">${type}</span>`).join("")}
        </div>
        <div class="card-source-list" aria-label="相关源文件">
          ${sources.map((source) => {
            const meta = sourceMeta(source);
            const primaryHref = primarySourceHref(source, meta);
            return `
              <a class="card-source-link" href="${primaryHref}" target="_blank" rel="noopener" download title="${normalizeSource(source).path}">
                <span>${meta.label}</span>
                ${meta.name}
              </a>
            `;
          }).join("")}
          ${(record.sources || []).length > sources.length ? `<span class="card-source-more">还有 ${(record.sources || []).length - sources.length} 个源文件，点卡片看全部</span>` : ""}
        </div>
        <div class="keyword-line">
          ${record.keywords.slice(0, 6).map((keyword) => `<span class="keyword">${keyword}</span>`).join("")}
        </div>
      </article>
    `;
  }).join("");

  renderDetail(records.find((record) => record.id === state.selectedId));
}

function renderList(items) {
  if (!items || !items.length) return `<p>资料中未提供，需人工确认。</p>`;
  return `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function renderSources(sources) {
  if (!sources || !sources.length) return `<p>资料中未提供，需人工确认。</p>`;

  return `
    <div class="source-list">
      ${sources.map((source) => {
        const meta = sourceMeta(source);
        const primaryHref = primarySourceHref(source, meta);
        const preview = meta.isImage
          ? `<img src="${primaryHref}" alt="${meta.name}" loading="lazy" />`
          : `<span>${meta.label}</span>`;

        return `
          <article class="source-card">
            <div class="source-preview">${preview}</div>
            <div class="source-body">
              <a class="source-name" href="${primaryHref}" title="${normalizeSource(source).path}" target="_blank" rel="noopener">${meta.name}</a>
              <div class="source-path">${normalizeSource(source).path}</div>
              <div class="source-actions">
                <a class="source-action primary" href="${primaryHref}" target="_blank" rel="noopener" download>打开/下载知识库文件</a>
                <span class="chip file">${meta.label}</span>
                <span class="chip">知识库内已保留</span>
              </div>
            </div>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function renderDetail(record) {
  if (!record) {
    detailPanel.innerHTML = `
      <div class="empty-state">
        <div class="empty-badge">资料详情</div>
        <h2>没有匹配资料</h2>
        <p>请调整搜索关键词或筛选条件。</p>
      </div>
    `;
    return;
  }

  detailPanel.innerHTML = `
    <div class="detail-header">
      <h2>${record.title}</h2>
      <div class="detail-meta">
        <span class="chip">${record.module}</span>
        <span class="chip">${record.submodule}</span>
        ${record.flags.map((flag) => `<span class="chip ${flagClass(flag)}">${flag}</span>`).join("")}
      </div>
    </div>

    <section class="detail-section">
      <h3>关键信息</h3>
      ${renderList(record.keyInfo)}
    </section>

    <section class="detail-section">
      <h3>可直接发客户 / 可整理后外发</h3>
      ${renderList(record.customer)}
    </section>

    <section class="detail-section">
      <h3>仅供内部参考</h3>
      ${renderList(record.internal)}
    </section>

    <section class="detail-section">
      <h3>需人工确认</h3>
      ${renderList(record.confirm)}
    </section>

    <section class="detail-section">
      <h3>合规风险提醒</h3>
      ${renderList(record.risk)}
    </section>

    <section class="detail-section">
      <h3>源文件库</h3>
      ${renderSources(record.sources)}
    </section>
  `;
}

function updateFilterButtons() {
  document.querySelectorAll(".filter-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.visibility === state.visibility);
  });
}

function renderAll() {
  renderModules();
  renderStats();
  updateFilterButtons();
  renderCards();
}

moduleNav.addEventListener("click", (event) => {
  const button = event.target.closest(".module-button");
  if (!button) return;
  state.module = button.dataset.module;
  state.selectedId = null;
  renderAll();
});

cardList.addEventListener("click", (event) => {
  if (event.target.closest("a")) return;
  const card = event.target.closest(".kb-card");
  if (!card) return;
  state.selectedId = card.dataset.id;
  renderCards();
});

cardList.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".kb-card");
  if (!card) return;
  event.preventDefault();
  state.selectedId = card.dataset.id;
  renderCards();
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    state.visibility = button.dataset.visibility;
    state.selectedId = null;
    renderAll();
  });
});

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value.trim();
  state.selectedId = null;
  renderCards();
});

resetButton.addEventListener("click", () => {
  state.module = "全部";
  state.visibility = "全部";
  state.query = "";
  state.selectedId = null;
  searchInput.value = "";
  renderAll();
});

renderAll();
