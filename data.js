window.SURVEY_DATA = {
  "title": "From Visual Synthesis to Interactive Worlds",
  "subtitle": "Toward Production-Ready 3D Asset Generation",
  "authors": [
    {
      "name": "Jiafeng Wu",
      "affiliations": [
        1,
        2
      ],
      "marks": "†‡",
      "equal": true,
      "internship": true,
      "lead": false,
      "corresponding": false
    },
    {
      "name": "Zhuofan Lou",
      "affiliations": [
        1,
        3
      ],
      "marks": "†‡",
      "equal": true,
      "internship": true,
      "lead": false,
      "corresponding": false
    },
    {
      "name": "Jian Liu",
      "affiliations": [
        1
      ],
      "marks": "§",
      "equal": false,
      "internship": false,
      "lead": true,
      "corresponding": false
    },
    {
      "name": "Dazhao Du",
      "affiliations": [
        1
      ],
      "marks": "",
      "equal": false,
      "internship": false,
      "lead": false,
      "corresponding": false
    },
    {
      "name": "Chunchao Guo",
      "affiliations": [
        4
      ],
      "marks": "",
      "equal": false,
      "internship": false,
      "lead": false,
      "corresponding": false
    },
    {
      "name": "Song Guo",
      "affiliations": [
        1
      ],
      "marks": "¶",
      "equal": false,
      "internship": false,
      "lead": false,
      "corresponding": true
    }
  ],
  "affiliations": [
    "The Hong Kong University of Science and Technology",
    "Huazhong University of Science and Technology",
    "Sichuan University",
    "Tencent"
  ],
  "footnotes": {
    "∗": "The project page collects papers, BibTeX entries, and related resources at https://christinebobby.github.io/production-ready-3d-survey/.",
    "†": "Both authors contributed equally to this research.",
    "‡": "Work done during internship at The Hong Kong University of Science and Technology.",
    "§": "Project lead.",
    "¶": "Corresponding author."
  },
  "abstract": "A 3D model that renders well can still be difficult to edit or animate. We organize research on 3D generation by asset class and production stage, following objects, characters, and scenes from training data to use in games and simulators. We examine how mesh topology affects deformation, how material maps support relighting, and how scene layouts constrain interaction. These dependencies suggest tests to run after export. In four reconstructions of the same scissors, the blades moved without crossing, yet the finger loops intersected in two cases.",
  "sections": [
    {
      "id": 1,
      "name": "Introduction",
      "page": 1
    },
    {
      "id": 2,
      "name": "Background: 3D Representations and Generative Paradigms",
      "page": 3
    },
    {
      "id": 3,
      "name": "Data Foundations and Benchmarks",
      "page": 6
    },
    {
      "id": 4,
      "name": "General Objects and Props",
      "page": 8
    },
    {
      "id": 5,
      "name": "Characters and Avatars",
      "page": 12
    },
    {
      "id": 6,
      "name": "Scenes and Environments",
      "page": 16
    },
    {
      "id": 7,
      "name": "Evaluation Metrics and Protocols",
      "page": 20
    },
    {
      "id": 8,
      "name": "Open Challenges and Future Directions",
      "page": 22
    },
    {
      "id": 9,
      "name": "Conclusion",
      "page": 23
    }
  ],
  "references": [
    {
      "id": 1,
      "title": "Learning Representations and Generative Models for 3D Point Clouds",
      "alias": "Point cloud generation / MMD",
      "authors": "Panos Achlioptas, Olga Diamanti, Ioannis Mitliagkas, Leonidas Guibas",
      "year": "2018",
      "kind": "Conference paper",
      "venue": "International Conference on Machine Learning (ICML) · PMLR 80 · pp. 40–49",
      "link": "https://proceedings.mlr.press/v80/achlioptas18a.html",
      "doi": "",
      "sections": [
        4,
        7
      ],
      "pages": [
        8,
        20
      ],
      "refPage": 23,
      "loc": "§4.1, §7.1",
      "note": "讨论点集生成的匹配距离和覆盖率。最小匹配距离按每个参考形状到最近生成形状的距离求平均。",
      "bibkey": "achlioptas2018learning"
    },
    {
      "id": 2,
      "title": "Open-Universe Indoor Scene Generation using LLM Program Synthesis and Uncurated Object Databases",
      "alias": "Open-Universe",
      "authors": "Rio Aguina-Kang, Maxim Gumin, Do Heon Han, Stewart Morris, Seung Jean Yoo, Aditya Ganeshan, R. Kenny Jones, Qiuhong Anna Wei, Kailiang Fu, Daniel Ritchie",
      "year": "2024",
      "kind": "Preprint",
      "venue": "arXiv:2403.09675v1",
      "link": "https://arxiv.org/abs/2403.09675v1",
      "doi": "",
      "sections": [
        6
      ],
      "pages": [
        17,
        18
      ],
      "refPage": 23,
      "loc": "§6.2, Table 5",
      "note": "语言模型生成布局程序，求解空间关系后，从外部库检索物体网格。",
      "bibkey": "aguinakang2024openuniverse"
    },
    {
      "id": 3,
      "title": "A survey on Deep Learning Advances on Different 3D Data Representations",
      "alias": "3D representations",
      "authors": "Eman Ahmed, Alexandre Saint, Abd El Rahman Shabayek, Kseniya Cherenkova, Rig Das, Gleb Gusev, Djamila Aouada, Bjorn Ottersten",
      "year": "2018",
      "kind": "Preprint",
      "venue": "arXiv:1808.01462v2",
      "link": "https://arxiv.org/abs/1808.01462v2",
      "doi": "",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 23,
      "loc": "§2.1",
      "note": "综述以顶点和多边形面定义网格，并将其与图上的表示联系起来。",
      "bibkey": "ahmed2018survey"
    },
    {
      "id": 4,
      "title": "WorldShop: Training-Free Scene Editing for Interactive World Models",
      "alias": "WorldShop",
      "authors": "Kiymet Akdemir, Yusuf Dalva, Pinar Yanardag",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2612.41455v1",
      "link": "https://arxiv.org/abs/2612.41455v1",
      "doi": "",
      "sections": [
        6
      ],
      "pages": [
        19
      ],
      "refPage": 23,
      "loc": "§6.4",
      "note": "将重叠观察拼成全景并回写潜在记忆。100 个局部案例和 100 个全局案例的回访成功率按窗口独立统计。",
      "bibkey": "akdemir2026worldshop"
    },
    {
      "id": 5,
      "title": "Tex2Shape: Detailed Full Human Body Geometry From a Single Image",
      "alias": "Tex2Shape",
      "authors": "Thiemo Alldieck, Gerard Pons-Moll, Christian Theobalt, Marcus Magnor",
      "year": "2019",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 2293–2303",
      "link": "https://doi.org/10.1109/iccv.2019.00238",
      "doi": "10.1109/iccv.2019.00238",
      "sections": [
        5
      ],
      "pages": [
        12,
        13
      ],
      "refPage": 23,
      "loc": "§5, §5.2, Table 3",
      "note": "从图像估计法线与位移贴图，将细节附着到参数化人体的表面。",
      "bibkey": "alldieck2019tex2shape"
    },
    {
      "id": 6,
      "title": "PolyDiff: Generating 3D Polygonal Meshes with Diffusion Models",
      "alias": "PolyDiff",
      "authors": "Antonio Alliegro, Yawar Siddiqui, Tatiana Tommasi, Matthias Nießner",
      "year": "2023",
      "kind": "Preprint",
      "venue": "arXiv:2312.11417v1",
      "link": "https://arxiv.org/abs/2312.11417v1",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 23,
      "loc": "§4.2",
      "note": "把网格表示为量化三角形集合，用离散扩散恢复面坐标，连接关系需另行处理。",
      "bibkey": "alliegro2023polydiff"
    },
    {
      "id": 7,
      "title": "PanoHead: Geometry-Aware 3D Full-Head Synthesis in 360°",
      "alias": "PanoHead",
      "authors": "Sizhe An, Hongyi Xu, Yichun Shi, Guoxian Song, Umit Y. Ogras, Linjie Luo",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 20950–20959",
      "link": "https://doi.org/10.1109/cvpr52729.2023.02007",
      "doi": "10.1109/cvpr52729.2023.02007",
      "sections": [
        5
      ],
      "pages": [
        14,
        15
      ],
      "refPage": 23,
      "loc": "§5.3, Table 4",
      "note": "用带深度分层的三维特征表示改善头部正面与背面之间的混淆。",
      "bibkey": "an2023panohead"
    },
    {
      "id": 8,
      "title": "UltraTex: Aligning Physical Knowledge for High-Fidelity PBR Texture Generation",
      "alias": "UltraTex",
      "authors": "Jingzhi Bao, Xiaohe Ma, Hong Li, Yuanming Hu, Xiaoguang Han",
      "year": "2026",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 45(6) · Art. 265 · 17 pp.",
      "link": "https://doi.org/10.1145/3842583",
      "doi": "10.1145/3842583",
      "sections": [
        4
      ],
      "pages": [
        12
      ],
      "refPage": 23,
      "loc": "§4.3",
      "note": "按反照率和着色法线、金属度和粗糙度分阶段建模，讨论透明材料局限。",
      "bibkey": "bao2026ultratex"
    },
    {
      "id": 9,
      "title": "Mip-NeRF 360: Unbounded Anti-Aliased Neural Radiance Fields",
      "alias": "Mip-NeRF 360",
      "authors": "Jonathan T. Barron, Ben Mildenhall, Dor Verbin, Pratul P. Srinivasan, Peter Hedman",
      "year": "2022",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 5460–5469",
      "link": "https://doi.org/10.1109/cvpr52688.2022.00539",
      "doi": "10.1109/cvpr52688.2022.00539",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 23,
      "loc": "§2.1",
      "note": "回顾锥台区域采样和积分位置编码，说明像素覆盖范围对混叠的影响。",
      "bibkey": "barron2022mip"
    },
    {
      "id": 10,
      "title": "Zip-NeRF: Anti-Aliased Grid-Based Neural Radiance Fields",
      "alias": "Zip-NeRF",
      "authors": "Jonathan T. Barron, Ben Mildenhall, Dor Verbin, Pratul P. Srinivasan, Peter Hedman",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 19640–19648",
      "link": "https://doi.org/10.1109/iccv51070.2023.01804",
      "doi": "10.1109/iccv51070.2023.01804",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 23,
      "loc": "§2.1",
      "note": "分别处理空间混叠和沿射线采样的混叠，在网格编码中引入多尺度采样。",
      "bibkey": "barron2023zip"
    },
    {
      "id": 11,
      "title": "DeePSD: Automatic Deep Skinning And Pose Space Deformation For 3D Garment Animation",
      "alias": "DeePSD",
      "authors": "Hugo Bertiche, Meysam Madadi, Emilio Tylson, Sergio Escalera",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 5451–5460",
      "link": "https://doi.org/10.1109/iccv48922.2021.00542",
      "doi": "10.1109/iccv48922.2021.00542",
      "sections": [
        5
      ],
      "pages": [
        16
      ],
      "refPage": 23,
      "loc": "§5.4",
      "note": "为给定服装预测蒙皮和姿态相关的形变，目标包括拓扑不同的服装网格。",
      "bibkey": "bertiche2021deepsd"
    },
    {
      "id": 12,
      "title": "FAUST: Dataset and Evaluation for 3D Mesh Registration",
      "alias": "FAUST",
      "authors": "Federica Bogo, Javier Romero, Matthew Loper, Michael J. Black",
      "year": "2014",
      "kind": "Conference paper",
      "venue": "IEEE Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 3794–3801",
      "link": "https://doi.org/10.1109/cvpr.2014.491",
      "doi": "10.1109/cvpr.2014.491",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 23,
      "loc": "Table 1",
      "note": "10 位参与者各 30 个姿势，共 300 件扫描。",
      "bibkey": "bogo2014faust"
    },
    {
      "id": 13,
      "title": "SF3D: Stable Fast 3D Mesh Reconstruction with UV-unwrapping and Illumination Disentanglement",
      "alias": "SF3D",
      "authors": "Mark Boss, Zixuan Huang, Aaryaman Vasishta, Varun Jampani",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 16240–16250",
      "link": "https://doi.org/10.1109/cvpr52734.2025.01514",
      "doi": "10.1109/cvpr52734.2025.01514",
      "sections": [
        4
      ],
      "pages": [
        9,
        10,
        11,
        12
      ],
      "refPage": 23,
      "loc": "§4.1, §4.3, Table 2, Figure 4",
      "note": "从单图重建表面，展开 UV 并降低输入光照对纹理的影响。表格按首个可交付的网格和 UV 归类。",
      "bibkey": "sf3d2024"
    },
    {
      "id": 14,
      "title": "Genie: Generative Interactive Environments",
      "alias": "Genie",
      "authors": "Jake Bruce, Michael D Dennis, Ashley Edwards, Jack Parker-Holder, Yuge Shi, Edward Hughes, Matthew Lai, Aditi Mavalankar, Richie Steigerwald, Chris Apps, Yusuf Aytar, Sarah Maria Elisabeth Bechtle, Feryal Behbahani, Stephanie C.Y. Chan, Nicolas Heess, Lucy Gonzalez, Simon Osindero, Sherjil Ozair, Scott Reed, Jingwei Zhang, Konrad Zolna, Jeff Clune, Nando De Freitas, Satinder Singh, Tim Rocktäschel",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "International Conference on Machine Learning (ICML) · PMLR 235 · pp. 4603–4623",
      "link": "https://proceedings.mlr.press/v235/bruce24a.html",
      "doi": "",
      "sections": [
        1,
        8
      ],
      "pages": [
        1,
        22
      ],
      "refPage": 24,
      "loc": "§1, §8.3",
      "note": "从视频学习潜在动作，用动作条件控制后续内容的生成。",
      "bibkey": "bruce2024genie"
    },
    {
      "id": 15,
      "title": "Learning Gradient Fields for Shape Generation",
      "alias": "ShapeGF",
      "authors": "Ruojin Cai, Guandao Yang, Hadar Averbuch-Elor, Zekun Hao, Serge Belongie, Noah Snavely, Bharath Hariharan",
      "year": "2020",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2020) · pp. 364–381",
      "link": "https://doi.org/10.1007/978-3-030-58580-8_22",
      "doi": "10.1007/978-3-030-58580-8_22",
      "sections": [
        4
      ],
      "pages": [
        8
      ],
      "refPage": 24,
      "loc": "§4.1",
      "note": "用学习得到的梯度场引导三维点逐步靠近物体表面。",
      "bibkey": "cai2020learning"
    },
    {
      "id": 16,
      "title": "HuMMan: Multi-modal 4D Human Dataset for Versatile Sensing and Modeling",
      "alias": "HuMMan",
      "authors": "Zhongang Cai, Daxuan Ren, Ailing Zeng, Zhengyu Lin, Tao Yu, Wenjia Wang, Xiangyu Fan, Yang Gao, Yifan Yu, Liang Pan, Fangzhou Hong, Mingyuan Zhang, Chen Change Loy, Lei Yang, Ziwei Liu",
      "year": "2022",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2022) · pp. 557–577",
      "link": "https://doi.org/10.1007/978-3-031-20071-7_33",
      "doi": "10.1007/978-3-031-20071-7_33",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 24,
      "loc": "Table 1",
      "note": "规模采用论文的参与者数。下载页按任务发布多个子集。",
      "bibkey": "cai2022humman"
    },
    {
      "id": 17,
      "title": "PartGround: Benchmarking, Analyzing, and Improving VLM-Based 3D Generation",
      "alias": "PartGround-Bench",
      "authors": "Peizhou Cao, Xinyu Lian, Weixin Li",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2612.33941v1",
      "link": "https://arxiv.org/abs/2612.33941v1",
      "doi": "",
      "sections": [
        7
      ],
      "pages": [
        20
      ],
      "refPage": 24,
      "loc": "§7.1",
      "note": "指定部件及共同对齐后检查局部几何、材质和相对位置。",
      "bibkey": "cao2026partground"
    },
    {
      "id": 18,
      "title": "TexFusion: Synthesizing 3D Textures with Text-Guided Image Diffusion Models",
      "alias": "TexFusion",
      "authors": "Tianshi Cao, Karsten Kreis, Sanja Fidler, Nicholas Sharp, Kangxue Yin",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 4146–4158",
      "link": "https://doi.org/10.1109/iccv51070.2023.00385",
      "doi": "10.1109/iccv51070.2023.00385",
      "sections": [
        4
      ],
      "pages": [
        12
      ],
      "refPage": 24,
      "loc": "§4.3",
      "note": "在共享潜在纹理贴图上汇集不同视角的去噪结果。",
      "bibkey": "cao2023texfusion"
    },
    {
      "id": 19,
      "title": "DreamAvatar: Text-and-Shape Guided 3D Human Avatar Generation via Diffusion Models",
      "alias": "DreamAvatar",
      "authors": "Yukang Cao, Yan-Pei Cao, Kai Han, Ying Shan, Kwan-Yee K. Wong",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 958–968",
      "link": "https://doi.org/10.1109/cvpr52733.2024.00097",
      "doi": "10.1109/cvpr52733.2024.00097",
      "sections": [
        5
      ],
      "pages": [
        13,
        14
      ],
      "refPage": 24,
      "loc": "§5.2, Table 3",
      "note": "把规范空间和姿态空间的表示联系起来，文字提示与人体参数共同约束合成。",
      "bibkey": "cao2024dreamavatar"
    },
    {
      "id": 20,
      "title": "Efficient Geometry-aware 3D Generative Adversarial Networks",
      "alias": "EG3D",
      "authors": "Eric R. Chan, Connor Z. Lin, Matthew A. Chan, Koki Nagano, Boxiao Pan, Shalini de Mello, Orazio Gallo, Leonidas Guibas, Jonathan Tremblay, Sameh Khamis, Tero Karras, Gordon Wetzstein",
      "year": "2022",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 16102–16112",
      "link": "https://doi.org/10.1109/cvpr52688.2022.01565",
      "doi": "10.1109/cvpr52688.2022.01565",
      "sections": [
        2,
        5
      ],
      "pages": [
        4,
        14,
        15
      ],
      "refPage": 24,
      "loc": "§2.1, §5.3, Table 4",
      "note": "三平面提供空间特征，经解码和体渲染得到不同视点的图像。",
      "bibkey": "chan2022efficient"
    },
    {
      "id": 21,
      "title": "Matterport3D: Learning from RGB-D Data in Indoor Environments",
      "alias": "Matterport3D",
      "authors": "Angel Chang, Angela Dai, Thomas Funkhouser, Maciej Halber, Matthias Nießner, Manolis Savva, Shuran Song, Andy Zeng, Yinda Zhang",
      "year": "2017",
      "kind": "Conference paper",
      "venue": "International Conference on 3D Vision (3DV) · pp. 667–676",
      "link": "https://doi.org/10.1109/3dv.2017.00081",
      "doi": "10.1109/3dv.2017.00081",
      "sections": [
        3
      ],
      "pages": [
        6,
        7
      ],
      "refPage": 24,
      "loc": "§3.3, Table 1",
      "note": "按建筑计，不是房间数量。",
      "bibkey": "chang2017matterport3d"
    },
    {
      "id": 22,
      "title": "ShapeNet: An Information-Rich 3D Model Repository",
      "alias": "ShapeNetCore",
      "authors": "Angel X. Chang, Thomas Funkhouser, Leonidas Guibas, Pat Hanrahan, Qixing Huang, Zimo Li, Silvio Savarese, Manolis Savva, Shuran Song, Hao Su, Jianxiong Xiao, Li Yi, Fisher Yu",
      "year": "2015",
      "kind": "Preprint",
      "venue": "arXiv:1512.03012v1",
      "link": "https://arxiv.org/abs/1512.03012v1",
      "doi": "",
      "sections": [
        1,
        3,
        4
      ],
      "pages": [
        3,
        6,
        7,
        8
      ],
      "refPage": 24,
      "loc": "§1, §3.1, §4.1, Table 1",
      "note": "ShapeNetCore 部分，作者发布页要求申请。",
      "bibkey": "chang2015shapenet"
    },
    {
      "id": 23,
      "title": "TaskPart: Downstream-Oriented Part Decomposition of 3D Assets",
      "alias": "TaskPart",
      "authors": "Jiahao Chang, Chongjie Ye, Chuanyu Pan, Bowen Zhao, Hieu T. Nguyen, Yuanming Hu, Xiaoguang Han",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2612.11164v1",
      "link": "https://arxiv.org/abs/2612.11164v1",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 24,
      "loc": "§4.1",
      "note": "下游任务决定拆分规则，可编辑部件与独立运动部件可有不同粒度。",
      "bibkey": "chang2026taskpart"
    },
    {
      "id": 24,
      "title": "GameGen-X: Interactive Open-world Game Video Generation",
      "alias": "GameGen-X",
      "authors": "Haoxuan Che, Xuanhua He, Quande Liu, Cheng Jin, Hao Chen",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR) · pp. 37546–37593",
      "link": "https://proceedings.iclr.cc/paper_files/paper/2025/hash/5d2e24df9cfaad3189833b819c40b392-Abstract-Conference.html",
      "doi": "",
      "sections": [
        8
      ],
      "pages": [
        22
      ],
      "refPage": 24,
      "loc": "§8.3",
      "note": "在开放世界游戏视频中研究交互控制，输出按可控视频理解。",
      "bibkey": "che2024gamegenx"
    },
    {
      "id": 25,
      "title": "PhysGen3D: Crafting a Miniature Interactive World from a Single Image",
      "alias": "PhysGen3D",
      "authors": "Boyuan Chen, Hanxiao Jiang, Shaowei Liu, Saurabh Gupta, Yunzhu Li, Hao Zhao, Shenlong Wang",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 6178–6189",
      "link": "https://doi.org/10.1109/cvpr52734.2025.00579",
      "doi": "10.1109/cvpr52734.2025.00579",
      "sections": [
        1,
        6,
        7,
        8
      ],
      "pages": [
        3,
        18,
        19,
        21,
        22
      ],
      "refPage": 24,
      "loc": "§1, §6.2, §6.4, §7.3, §8.2",
      "note": "以输入图片的相机为基准重建局部交互环境，并在其中模拟物体运动。",
      "bibkey": "chen2025physgen3d"
    },
    {
      "id": 26,
      "title": "Text2Tex: Text-driven Texture Synthesis via Diffusion Models",
      "alias": "Text2Tex",
      "authors": "Dave Zhenyu Chen, Yawar Siddiqui, Hsin-Ying Lee, Sergey Tulyakov, Matthias Nießner",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 18512–18522",
      "link": "https://doi.org/10.1109/iccv51070.2023.01701",
      "doi": "10.1109/iccv51070.2023.01701",
      "sections": [
        4
      ],
      "pages": [
        12
      ],
      "refPage": 24,
      "loc": "§4.3",
      "note": "根据当前视角的深度和已覆盖范围逐步补绘、更新三维网格纹理。",
      "bibkey": "chen2023text2tex"
    },
    {
      "id": 27,
      "title": "Text2Shape: Generating Shapes from Natural Language by Learning Joint Embeddings",
      "alias": "Text2Shape",
      "authors": "Kevin Chen, Christopher B. Choy, Manolis Savva, Angel X. Chang, Thomas Funkhouser, Silvio Savarese",
      "year": "2019",
      "kind": "Conference paper",
      "venue": "Asian Conference on Computer Vision (ACCV 2018) · pp. 100–116",
      "link": "https://doi.org/10.1007/978-3-030-20893-6_7",
      "doi": "10.1007/978-3-030-20893-6_7",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 24,
      "loc": "Table 1",
      "note": "按椅子和桌子的描述数计，会议年份与论文集出版年份有别。",
      "bibkey": "chen2018text2shape"
    },
    {
      "id": 28,
      "title": "PartGen: Part-level 3D Generation and Reconstruction with Multi-View Diffusion Models",
      "alias": "PartGen",
      "authors": "Minghao Chen, Roman Shapovalov, Iro Laina, Tom Monnier, Jianyuan Wang, David Novotny, Andrea Vedaldi",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 5881–5892",
      "link": "https://doi.org/10.1109/cvpr52734.2025.00552",
      "doi": "10.1109/cvpr52734.2025.00552",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 24,
      "loc": "§4.1",
      "note": "用部件级生成先验重建可分别处理的组成部分。",
      "bibkey": "chen2025partgen"
    },
    {
      "id": 29,
      "title": "Layout2Scene: 3D Semantic Layout Guided Scene Generation via Geometry and Appearance Diffusion Priors",
      "alias": "Layout2Scene",
      "authors": "Minglin Chen, Longguang Wang, Sheng Ao, Ye Zhang, Kai Xu, Yulan Guo",
      "year": "2025",
      "kind": "Preprint",
      "venue": "arXiv:2501.02519v1",
      "link": "https://arxiv.org/abs/2501.02519v1",
      "doi": "",
      "sections": [
        6
      ],
      "pages": [
        17,
        18,
        19
      ],
      "refPage": 24,
      "loc": "§6.2, §6.3, Table 5",
      "note": "将语义布局与文字结合，分别细化场景的几何与外观。",
      "bibkey": "chen2025layout2scene"
    },
    {
      "id": 30,
      "title": "Fantasia3D: Disentangling Geometry and Appearance for High-quality Text-to-3D Content Creation",
      "alias": "Fantasia3D",
      "authors": "Rui Chen, Yongwei Chen, Ningxin Jiao, Kui Jia",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 22189–22199",
      "link": "https://doi.org/10.1109/iccv51070.2023.02033",
      "doi": "10.1109/iccv51070.2023.02033",
      "sections": [
        4
      ],
      "pages": [
        8,
        9
      ],
      "refPage": 24,
      "loc": "§4.1, Table 2",
      "note": "用法线渲染引导 DMTet 几何优化，随后处理材质和着色。",
      "bibkey": "chen2023fantasia3d"
    },
    {
      "id": 31,
      "title": "SAM 3D: 3Dfy Anything in Images",
      "alias": "SAM 3D Objects",
      "authors": "Xingyu Chen, Fu-Jen Chu, Pierre Gleize, Kevin J Liang, Alexander Sax, Hao Tang, Weiyao Wang, Michelle Guo, Thibaut Hardin, Xiang Li, Aohan Lin, Jiawei Liu, Ziqi Ma, Anushka Sagar, Bowen Song, Xiaodong Wang, Jianing Yang, Bowen Zhang, Piotr Dollár, Georgia Gkioxari, Matt Feiszli, Jitendra Malik",
      "year": "2026",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 7189–7201",
      "link": "https://doi.org/10.1109/cvpr54509.2026.00678",
      "doi": "10.1109/cvpr54509.2026.00678",
      "sections": [
        4
      ],
      "pages": [
        9
      ],
      "refPage": 24,
      "loc": "§4.1, Table 2",
      "note": "根据图像和掩码估计物体粗几何与布局，再补充细节。",
      "bibkey": "sam3d2025objects"
    },
    {
      "id": 32,
      "title": "gDNA: Towards Generative Detailed Neural Avatars",
      "alias": "gDNA",
      "authors": "Xu Chen, Tianjian Jiang, Jie Song, Jinlong Yang, Michael J. Black, Andreas Geiger, Otmar Hilliges",
      "year": "2022",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 20395–20405",
      "link": "https://doi.org/10.1109/cvpr52688.2022.01978",
      "doi": "10.1109/cvpr52688.2022.01978",
      "sections": [
        5
      ],
      "pages": [
        13
      ],
      "refPage": 24,
      "loc": "§5.2, Table 3",
      "note": "以姿态扫描学习跨身份的前向蒙皮，生成不同形状和姿态的人体。",
      "bibkey": "chen2022gdna"
    },
    {
      "id": 33,
      "title": "Morphable Diffusion: 3D-Consistent Diffusion for Single-image Avatar Creation",
      "alias": "Morphable Diffusion",
      "authors": "Xiyi Chen, Marko Mihajlovic, Shaofei Wang, Sergey Prokudin, Siyu Tang",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 10359–10370",
      "link": "https://doi.org/10.1109/cvpr52733.2024.00986",
      "doi": "10.1109/cvpr52733.2024.00986",
      "sections": [
        5
      ],
      "pages": [
        14
      ],
      "refPage": 25,
      "loc": "§5.2",
      "note": "把可形变三维模型作为多视角扩散的几何条件，支持控制头部姿态和表情。",
      "bibkey": "chen2024morphable"
    },
    {
      "id": 34,
      "title": "TightCap: 3D Human Shape Capture with Clothing Tightness Field",
      "alias": "CTD (static)",
      "authors": "Xin Chen, Anqi Pang, Wei Yang, Peihao Wang, Lan Xu, Jingyi Yu",
      "year": "2022",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 41(1) · Art. 9 · 17 pp.",
      "link": "https://doi.org/10.1145/3478518",
      "doi": "10.1145/3478518",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 25,
      "loc": "Table 1",
      "note": "仅采用静态子集 228 件扫描，版本年份按期刊卷期。",
      "bibkey": "chen2021tightcap"
    },
    {
      "id": 35,
      "title": "TailorRig: Controllable and Structured Auxiliary Skeleton Generation for Garment-Aware Rigging",
      "alias": "TailorRig / Human-Mix",
      "authors": "Yajing Chen, Xin Chen, Saidan Lu, Yeqi Yuan, Weikai Chen, Changyu Hu, Cheng Zeng, Xin Wang",
      "year": "2026",
      "kind": "Conference paper",
      "venue": "ACM SIGGRAPH Asia Conference Papers · 11 pp.",
      "link": "https://doi.org/10.1145/3829340.3842223",
      "doi": "10.1145/3829340.3842223",
      "sections": [
        3,
        5
      ],
      "pages": [
        6,
        7,
        16
      ],
      "refPage": 25,
      "loc": "§3.2, §5.4, Table 1",
      "note": "模板与服装标签控制辅助骨链。38,088 个角色来自多种来源。论文表 1 报告筛选后 38,088 个角色，其中 7,824 个有辅助骨骼。公开归档按数据卡另计。",
      "bibkey": "chen2026tailorrig"
    },
    {
      "id": 36,
      "title": "MeshAnything: Artist-Created Mesh Generation with Autoregressive Transformers",
      "alias": "MeshAnything",
      "authors": "Yiwen Chen, Tong He, Di Huang, Weicai Ye, Sijin Chen, Jiaxiang Tang, Xin Chen, Zhongang Cai, Lei Yang, Gang Yu, Guosheng Lin, Chi Zhang",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR) · pp. 51369–51389",
      "link": "https://proceedings.iclr.cc/paper_files/paper/2025/hash/7fc69f53a6ca2664ef23a9597903ca6f-Abstract-Conference.html",
      "doi": "",
      "sections": [
        1,
        4,
        7,
        8
      ],
      "pages": [
        2,
        11,
        20,
        22
      ],
      "refPage": 25,
      "loc": "§1, §4.2, §7.2, §8.1",
      "note": "给定物体表面，用形状条件指导自回归的网格生成。作者名单按论文首页补全。",
      "bibkey": "chen2024meshanything"
    },
    {
      "id": 37,
      "title": "HunyuanVideo-Avatar: High-Fidelity Audio-Driven Human Animation for Multiple Characters",
      "alias": "HunyuanVideo-Avatar",
      "authors": "Yi Chen, Sen Liang, Zixiang Zhou, Ziyao Huang, Yifeng Ma, Junshu Tang, Qin Lin, Yuan Zhou, Qinglin Lu",
      "year": "2025",
      "kind": "Preprint",
      "venue": "arXiv:2505.20156v2",
      "link": "https://arxiv.org/abs/2505.20156v2",
      "doi": "",
      "sections": [
        5
      ],
      "pages": [
        14
      ],
      "refPage": 25,
      "loc": "§5.2",
      "note": "用参考图、音频与角色面部掩码生成说话视频。表格按最终视频归类。",
      "bibkey": "chen2025hunyuanvideo"
    },
    {
      "id": 38,
      "title": "ArtUV: Artist-style UV Unwrapping",
      "alias": "ArtUV / ArtUV-200K",
      "authors": "Yuguang Chen, Xinhai Liu, Yang Li, Victor Cheung, Zhuo Chen, Dongyu Zhang, Chunchao Guo",
      "year": "2026",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR) · pp. 84110–84123",
      "link": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/87726969ce38e9a676ca1fd4459ba77d-Abstract-Conference.html",
      "doi": "",
      "sections": [
        4,
        7
      ],
      "pages": [
        11,
        20
      ],
      "refPage": 25,
      "loc": "§4.3, §7.2",
      "note": "将接缝与参数化步骤分开，按 UV 岛计量训练数据。ArtUV-200K 约 20 万个 UV 岛，来自约 1.5 万件物体。",
      "bibkey": "chen2025artuv"
    },
    {
      "id": 39,
      "title": "MonoGaussianAvatar: Monocular Gaussian Point-based Head Avatar",
      "alias": "MonoGaussianAvatar",
      "authors": "Yufan Chen, Lizhen Wang, Qijing Li, Hongjiang Xiao, Shengping Zhang, Hongxun Yao, Yebin Liu",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "ACM SIGGRAPH Conference Papers · 9 pp.",
      "link": "https://doi.org/10.1145/3641519.3657499",
      "doi": "10.1145/3641519.3657499",
      "sections": [
        5
      ],
      "pages": [
        14,
        15
      ],
      "refPage": 25,
      "loc": "§5.3, Table 4",
      "note": "从单目人像视频学习规范头部和高斯变形场，用于新姿态与表情合成。",
      "bibkey": "chen2024monogaussianavatar"
    },
    {
      "id": 40,
      "title": "MeshAnything V2: Artist-Created Mesh Generation with Adjacent Mesh Tokenization",
      "alias": "MeshAnything V2",
      "authors": "Yiwen Chen, Yikai Wang, Yihao Luo, Zhengyi Wang, Zilong Chen, Jun Zhu, Chi Zhang, Guosheng Lin",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 13922–13931",
      "link": "https://doi.org/10.1109/iccv51701.2025.01292",
      "doi": "10.1109/iccv51701.2025.01292",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 25,
      "loc": "§4.2",
      "note": "利用相邻三角形共享的结构减少下一面需要记录的顶点信息。",
      "bibkey": "chen2025meshanything"
    },
    {
      "id": 41,
      "title": "3DTopia-XL: Scaling High-quality 3D Asset Generation via Primitive Diffusion",
      "alias": "3DTopia-XL",
      "authors": "Zhaoxi Chen, Jiaxiang Tang, Yuhao Dong, Ziang Cao, Fangzhou Hong, Yushi Lan, Tengfei Wang, Haozhe Xie, Tong Wu, Shunsuke Saito, Liang Pan, Dahua Lin, Ziwei Liu",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 26576–26586",
      "link": "https://doi.org/10.1109/cvpr52734.2025.02475",
      "doi": "10.1109/cvpr52734.2025.02475",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 25,
      "loc": "§4.3",
      "note": "PrimX 将几何和外观组织到局部三维基元中，支持网格和材质合成。",
      "bibkey": "chen2025primx"
    },
    {
      "id": 42,
      "title": "Text2Light: Zero-Shot Text-Driven HDR Panorama Generation",
      "alias": "Text2Light",
      "authors": "Zhaoxi Chen, Guangcong Wang, Ziwei Liu",
      "year": "2022",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 41(6) · Art. 195 · 16 pp.",
      "link": "https://doi.org/10.1145/3550454.3555447",
      "doi": "10.1145/3550454.3555447",
      "sections": [
        6
      ],
      "pages": [
        17,
        19
      ],
      "refPage": 25,
      "loc": "§6.3, Table 5",
      "note": "由文本条件得到全景结果，再恢复可用于环境照明的高动态范围贴图。",
      "bibkey": "chen2022text2light"
    },
    {
      "id": 43,
      "title": "DNA-Rendering: A Diverse Neural Actor Repository for High-Fidelity Human-centric Rendering",
      "alias": "DNA-Rendering",
      "authors": "Wei Cheng, Ruixiang Chen, Siming Fan, Wanqi Yin, Keyu Chen, Zhongang Cai, Jingbo Wang, Yang Gao, Zhengming Yu, Zhengyu Lin, Daxuan Ren, Lei Yang, Ziwei Liu, Chen Change Loy, Chen Qian, Wayne Wu, Dahua Lin, Bo Dai, Kwan-Yee Lin",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 19925–19936",
      "link": "https://doi.org/10.1109/iccv51070.2023.01829",
      "doi": "10.1109/iccv51070.2023.01829",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 25,
      "loc": "Table 1",
      "note": "按人物数计，数据页列出许可文件与申请办法。",
      "bibkey": "cheng2023dna"
    },
    {
      "id": 44,
      "title": "MVPaint: Synchronized Multi-View Diffusion for Painting Anything 3D",
      "alias": "MVPaint",
      "authors": "Wei Cheng, Juncheng Mu, Xianfang Zeng, Xin Chen, Anqi Pang, Chi Zhang, Zhibin Wang, Bin Fu, Gang Yu, Ziwei Liu, Liang Pan",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 585–594",
      "link": "https://doi.org/10.1109/cvpr52734.2025.00063",
      "doi": "10.1109/cvpr52734.2025.00063",
      "sections": [
        4
      ],
      "pages": [
        12
      ],
      "refPage": 25,
      "loc": "§4.3",
      "note": "同步多视角生成后，再处理未覆盖的纹理区域与接缝。",
      "bibkey": "cheng2025mvpaint"
    },
    {
      "id": 45,
      "title": "Monocular Expressive Body Regression Through Body-Driven Attention",
      "alias": "ExPose",
      "authors": "Vasileios Choutas, Georgios Pavlakos, Timo Bolkart, Dimitrios Tzionas, Michael J. Black",
      "year": "2020",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2020) · pp. 20–40",
      "link": "https://doi.org/10.1007/978-3-030-58607-2_2",
      "doi": "10.1007/978-3-030-58607-2_2",
      "sections": [
        5
      ],
      "pages": [
        13
      ],
      "refPage": 25,
      "loc": "Table 3",
      "note": "从单张 RGB 图像联合估计 SMPL-X 的全身、面部和手部参数。",
      "bibkey": "choutas2020monocular"
    },
    {
      "id": 46,
      "title": "Generalizable and Animatable Gaussian Head Avatar",
      "alias": "GAGAvatar",
      "authors": "Xuangeng Chu, Tatsuya Harada",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 37 (NeurIPS) · pp. 57642–57670",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/6a14c7f9fb3f42645cfa6bd5aa446819-Abstract-Conference.html",
      "doi": "10.52202/079017-1838",
      "sections": [
        5
      ],
      "pages": [
        14,
        15
      ],
      "refPage": 25,
      "loc": "§5.3, Table 4",
      "note": "从单张肖像重建用于外观与表情控制的高斯，区分身份外观和驱动信号。",
      "bibkey": "chu2024generalizable"
    },
    {
      "id": 47,
      "title": "ABO: Dataset and Benchmarks for Real-World 3D Object Understanding",
      "alias": "ABO",
      "authors": "Jasmine Collins, Shubham Goel, Kenan Deng, Achleshwar Luthra, Leon Xu, Erhan Gundogdu, Xi Zhang, Tomas F. Yago Vicente, Thomas Dideriksen, Himanshu Arora, Matthieu Guillaumin, Jitendra Malik",
      "year": "2022",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 21094–21104",
      "link": "https://doi.org/10.1109/cvpr52688.2022.02045",
      "doi": "10.1109/cvpr52688.2022.02045",
      "sections": [
        3
      ],
      "pages": [
        6,
        7
      ],
      "refPage": 25,
      "loc": "§3.1, §3.4, Table 1",
      "note": "只计含三维模型的商品子集。",
      "bibkey": "collins2022abo"
    },
    {
      "id": 48,
      "title": "SMPLicit: Topology-aware Generative Model for Clothed People",
      "alias": "SMPLicit",
      "authors": "Enric Corona, Albert Pumarola, Guillem Alenya, Gerard Pons-Moll, Francesc Moreno-Noguer",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 11870–11880",
      "link": "https://doi.org/10.1109/cvpr46437.2021.01170",
      "doi": "10.1109/cvpr46437.2021.01170",
      "sections": [
        5
      ],
      "pages": [
        13
      ],
      "refPage": 25,
      "loc": "§5.2, Table 3",
      "note": "将身体形状与衣物潜变量作为条件，用隐式表面描述服装。",
      "bibkey": "corona2021smplicit"
    },
    {
      "id": 49,
      "title": "Structured 3D Features for Reconstructing Controllable Avatars",
      "alias": "S3F",
      "authors": "Enric Corona, Mihai Zanfir, Thiemo Alldieck, Eduard Gabriel Bazavan, Andrei Zanfir, Cristian Sminchisescu",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 16954–16964",
      "link": "https://doi.org/10.1109/cvpr52729.2023.01626",
      "doi": "10.1109/cvpr52729.2023.01626",
      "sections": [
        5
      ],
      "pages": [
        13
      ],
      "refPage": 25,
      "loc": "§5.2, Table 3",
      "note": "将图像特征提升到人体周围的三维位置，以这些局部特征重建和驱动表面。",
      "bibkey": "corona2023structured3d"
    },
    {
      "id": 50,
      "title": "ScanNet: Richly-Annotated 3D Reconstructions of Indoor Scenes",
      "alias": "ScanNet",
      "authors": "Angela Dai, Angel X. Chang, Manolis Savva, Maciej Halber, Thomas Funkhouser, Matthias Nießner",
      "year": "2017",
      "kind": "Conference paper",
      "venue": "IEEE Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 2432–2443",
      "link": "https://doi.org/10.1109/cvpr.2017.261",
      "doi": "10.1109/cvpr.2017.261",
      "sections": [
        3
      ],
      "pages": [
        6,
        7
      ],
      "refPage": 25,
      "loc": "§3.3, Table 1",
      "note": "采用论文口径，场景扫描与独立物理空间有区别。",
      "bibkey": "dai2017scannet"
    },
    {
      "id": 51,
      "title": "Hyper3D Rodin AI 3D Asset Generator Gen 1.5 Officially Launches",
      "alias": "Rodin Gen 1.5",
      "authors": "Deemos Tech",
      "year": "2025",
      "kind": "Project or standard",
      "venue": "Model release announcement",
      "link": "https://hyper3d.ai/blog/deemos-tech-launches-hyper3d-rodin",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 25,
      "loc": "Figure 4",
      "note": "对应图中版本的发布公告。",
      "bibkey": "rodinGen2025"
    },
    {
      "id": 52,
      "title": "Objaverse-XL: A Universe of 10M+ 3D Objects",
      "alias": "Objaverse-XL",
      "authors": "Matt Deitke, Ruoshi Liu, Matthew Wallingford, Huong Ngo, Oscar Michel, Aditya Kusupati, Alan Fan, Christian Laforte, Vikram Voleti, Samir Yitzhak Gadre, Eli VanderBilt, Aniruddha Kembhavi, Carl Vondrick, Georgia Gkioxari, Kiana Ehsani, Ludwig Schmidt, Ali Farhadi",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 36 (NeurIPS) · pp. 35799–35813",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2023/hash/70364304877b5e767de4e9a2a511be0c-Abstract-Datasets_and_Benchmarks.html",
      "doi": "10.52202/075280-1554",
      "sections": [
        1,
        3,
        4,
        8
      ],
      "pages": [
        3,
        6,
        7,
        8,
        22
      ],
      "refPage": 25,
      "loc": "§1, §3.1, §3.4, §4.1, §8.1, Table 1",
      "note": "按多个来源汇集的资产数计。可获得性和使用条件随原始来源变化。",
      "bibkey": "deitke2023objaversexl"
    },
    {
      "id": 53,
      "title": "Objaverse: A Universe of Annotated 3D Objects",
      "alias": "Objaverse",
      "authors": "Matt Deitke, Dustin Schwenk, Jordi Salvador, Luca Weihs, Oscar Michel, Eli VanderBilt, Ludwig Schmidt, Kiana Ehsani, Aniruddha Kembhavi, Ali Farhadi",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 13142–13153",
      "link": "https://doi.org/10.1109/cvpr52729.2023.01263",
      "doi": "10.1109/cvpr52729.2023.01263",
      "sections": [
        1,
        3,
        4,
        8
      ],
      "pages": [
        3,
        6,
        7,
        8,
        22
      ],
      "refPage": 26,
      "loc": "§1, §3.1, §4.1, §8.1, Table 1",
      "note": "按原始发布版本计，不与 XL 的物体数相加。",
      "bibkey": "deitke2023objaverse"
    },
    {
      "id": 54,
      "title": "ProcTHOR: Large-Scale Embodied AI Using Procedural Generation",
      "alias": "ProcTHOR",
      "authors": "Matt Deitke, Eli VanderBilt, Alvaro Herrasti, Luca Weihs, Jordi Salvador, Kiana Ehsani, Winson Han, Eric Kolve, Ali Farhadi, Aniruddha Kembhavi, Roozbeh Mottaghi",
      "year": "2022",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 35 (NeurIPS) · pp. 5982–5994",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2022/hash/27c546ab1e4f1d7d638e6a8dfbad9a07-Abstract-Conference.html",
      "doi": "10.52202/068431-0433",
      "sections": [
        1,
        3,
        6,
        7,
        8
      ],
      "pages": [
        1,
        3,
        6,
        7,
        17,
        20,
        21,
        22
      ],
      "refPage": 26,
      "loc": "§1, §3.3, §6.1, §6.4, §7.3, §8.3, Table 1, Table 5",
      "note": "场景由房屋布局、放置规则及可交互资产组合而成。作者顺序及名单按论文首页核对。论文展示 1 万套房屋，环境生成程序可继续采样。",
      "bibkey": "deitke2022procthor"
    },
    {
      "id": 55,
      "title": "CityCraft: A Real Crafter for 3D City Generation",
      "alias": "CityCraft",
      "authors": "Jie Deng, Wenhao Chai, Junsheng Huang, Zhonghan Zhao, Qixuan Huang, Mingyan Gao, Jianshu Guo, Shengyu Hao, Wenhao Hu, Jenq-Neng Hwang, Xi Li, Gaoang Wang",
      "year": "2024",
      "kind": "Preprint",
      "venue": "arXiv:2406.04983v1",
      "link": "https://arxiv.org/abs/2406.04983v1",
      "doi": "",
      "sections": [
        1,
        6
      ],
      "pages": [
        3,
        17,
        19
      ],
      "refPage": 26,
      "loc": "§1, §6.1, §6.3",
      "note": "在城市布局和规划基础上检索资产，用 Blender 放置并组装场景。",
      "bibkey": "deng2024citycraft"
    },
    {
      "id": 56,
      "title": "FlashTex: Fast Relightable Mesh Texturing with LightControlNet",
      "alias": "FlashTex",
      "authors": "Kangle Deng, Timothy Omernick, Alexander Weiss, Deva Ramanan, Jun-Yan Zhu, Tinghui Zhou, Maneesh Agrawala",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2024) · pp. 90–107",
      "link": "https://doi.org/10.1007/978-3-031-73383-3_6",
      "doi": "10.1007/978-3-031-73383-3_6",
      "sections": [
        4
      ],
      "pages": [
        12
      ],
      "refPage": 26,
      "loc": "§4.3",
      "note": "从文本为给定三维形状生成可在不同光照下渲染的纹理和材质。",
      "bibkey": "deng2024flashtex"
    },
    {
      "id": 57,
      "title": "NeurCross: A Neural Approach to Computing Cross Fields for Quad Mesh Generation",
      "alias": "NeurCross",
      "authors": "Qiujie Dong, Huibiao Wen, Rui Xu, Shuangmin Chen, Jiaran Zhou, Shiqing Xin, Changhe Tu, Taku Komura, Wenping Wang",
      "year": "2025",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 44(4) · Art. 108 · 17 pp.",
      "link": "https://doi.org/10.1145/3731159",
      "doi": "10.1145/3731159",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 26,
      "loc": "§4.2",
      "note": "学习曲面的十字方向场，为四边形网格的走向提供约束。",
      "bibkey": "dong2025neurcross"
    },
    {
      "id": 58,
      "title": "Google Scanned Objects: A High-Quality Dataset of 3D Scanned Household Items",
      "alias": "GSO",
      "authors": "Laura Downs, Anthony Francis, Nate Koenig, Brandon Kinman, Ryan Hickman, Krista Reymann, Thomas B. McHugh, Vincent Vanhoucke",
      "year": "2022",
      "kind": "Conference paper",
      "venue": "International Conference on Robotics and Automation (ICRA) · pp. 2553–2560",
      "link": "https://doi.org/10.1109/icra46639.2022.9811809",
      "doi": "10.1109/icra46639.2022.9811809",
      "sections": [
        3,
        8
      ],
      "pages": [
        6,
        7,
        22
      ],
      "refPage": 26,
      "loc": "§3.1, §3.4, §8.1, Table 1",
      "note": "论文所报的扫描对象，研究主页附数据集链接。",
      "bibkey": "downs2022google"
    },
    {
      "id": 59,
      "title": "AtlasField: Learning Textured 3D Assets as Continuous Atlases",
      "alias": "AtlasField",
      "authors": "Slava Elizarov, Alexey Bokhovkin, Konstantinos Tertikas, Mehmet Kerim Yucel",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2612.08203v1",
      "link": "https://arxiv.org/abs/2612.08203v1",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 26,
      "loc": "§4.3",
      "note": "在图集上建模曲面与外观，评价焊接引起的误接和断开。",
      "bibkey": "elizarov2026atlasfield"
    },
    {
      "id": 60,
      "title": "Quad Remesher",
      "alias": "Quad Remesher",
      "authors": "Exoside",
      "year": "n.d.",
      "kind": "Project or standard",
      "venue": "Software documentation",
      "link": "https://exoside.com/quadremesher/",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 26,
      "loc": "§4.2",
      "note": "商业四边形重网格工具。",
      "bibkey": "exoside2019quadremesher"
    },
    {
      "id": 61,
      "title": "ExMesh++: From Multi-View Images to Relightable UV-PBR Mesh Assets via Topology-Adaptive Reconstruction and Decomposition",
      "alias": "ExMesh++",
      "authors": "Chuanjin Fan, Lifan Wu, Wenjie Chang, Hanzhi Chang, Wenfei Yang, Tianzhu Zhang",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2608.24109v2",
      "link": "https://arxiv.org/abs/2608.24109v2",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 26,
      "loc": "§4.3",
      "note": "多视图阶段共同调整网格和 UV，后续固定载体分解材质与灯光。",
      "bibkey": "fan2026exmesh"
    },
    {
      "id": 62,
      "title": "A Point Set Generation Network for 3D Object Reconstruction from a Single Image",
      "alias": "Point Set Generation Network",
      "authors": "Haoqiang Fan, Hao Su, Leonidas Guibas",
      "year": "2017",
      "kind": "Conference paper",
      "venue": "IEEE Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 2463–2471",
      "link": "https://doi.org/10.1109/cvpr.2017.264",
      "doi": "10.1109/cvpr.2017.264",
      "sections": [
        2,
        7
      ],
      "pages": [
        6,
        20
      ],
      "refPage": 26,
      "loc": "§2.2, §7.1",
      "note": "在单图点集重建中分别给出 Chamfer 距离和地球移动距离，说明最近邻与点集匹配的差别。",
      "bibkey": "fan2017point"
    },
    {
      "id": 63,
      "title": "LayoutGPT: Compositional Visual Planning and Generation with Large Language Models",
      "alias": "LayoutGPT",
      "authors": "Weixi Feng, Wanrong Zhu, Tsu-jui Fu, Varun Jampani, Arjun Akula, Xuehai He, Sugato Basu, Xin Eric Wang, William Yang Wang",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 36 (NeurIPS) · pp. 18225–18250",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2023/hash/3a7f9e485845dac27423375c934cb4db-Abstract-Conference.html",
      "doi": "10.52202/075280-0802",
      "sections": [
        6
      ],
      "pages": [
        17
      ],
      "refPage": 26,
      "loc": "§6.1",
      "note": "给语言模型提供上下文示例，使其按文字描述输出物体的位置和尺寸。",
      "bibkey": "feng2023layoutgpt"
    },
    {
      "id": 64,
      "title": "AI-Generated Content (AIGC) for Various Data Modalities: A Survey",
      "alias": "AIGC survey",
      "authors": "Lin Geng Foo, Hossein Rahmani, Jun Liu",
      "year": "2025",
      "kind": "Journal article",
      "venue": "ACM Computing Surveys 57(9) · Art. 243 · 66 pp.",
      "link": "https://doi.org/10.1145/3728633",
      "doi": "10.1145/3728633",
      "sections": [
        1
      ],
      "pages": [
        2
      ],
      "refPage": 26,
      "loc": "§1",
      "note": "按模态综述生成内容，包括图像、视频、文本、三维形状和场景。",
      "bibkey": "foo2025ai"
    },
    {
      "id": 65,
      "title": "3D-FRONT: 3D Furnished Rooms with layOuts and semaNTics",
      "alias": "3D-FRONT",
      "authors": "Huan Fu, Bowen Cai, Lin Gao, Ling-Xiao Zhang, Jiaming Wang, Cao Li, Qixun Zeng, Chengyue Sun, Rongfei Jia, Binqiang Zhao, Hao Zhang",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 10913–10922",
      "link": "https://doi.org/10.1109/iccv48922.2021.01075",
      "doi": "10.1109/iccv48922.2021.01075",
      "sections": [
        1,
        3,
        6
      ],
      "pages": [
        3,
        6,
        7,
        17
      ],
      "refPage": 26,
      "loc": "§1, §3.3, §6.1, Table 1",
      "note": "18,968 个布置好的房间。家具之间有跨物体的风格搭配。",
      "bibkey": "fu20213d"
    },
    {
      "id": 66,
      "title": "3D-FUTURE: 3D Furniture Shape with TextURE",
      "alias": "3D-FUTURE",
      "authors": "Huan Fu, Rongfei Jia, Lin Gao, Mingming Gong, Binqiang Zhao, Steve Maybank, Dacheng Tao",
      "year": "2021",
      "kind": "Journal article",
      "venue": "International Journal of Computer Vision 129(12) · pp. 3313–3337",
      "link": "https://doi.org/10.1007/s11263-021-01534-z",
      "doi": "10.1007/s11263-021-01534-z",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 26,
      "loc": "Table 1",
      "note": "论文中的设计家具模型数。旧版下载入口未核实。",
      "bibkey": "fu2021future"
    },
    {
      "id": 67,
      "title": "AnyHome: Open-Vocabulary Generation of Structured and Textured 3D Homes",
      "alias": "AnyHome",
      "authors": "Rao Fu, Zehao Wen, Zichen Liu, Srinath Sridhar",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2024) · pp. 52–70",
      "link": "https://doi.org/10.1007/978-3-031-72933-1_4",
      "doi": "10.1007/978-3-031-72933-1_4",
      "sections": [
        6
      ],
      "pages": [
        17,
        18
      ],
      "refPage": 26,
      "loc": "§6.2, Table 5",
      "note": "把住宅、房间和家具分层规划，将文本要求转成多房间环境。",
      "bibkey": "fu2024anyhome"
    },
    {
      "id": 68,
      "title": "Intelligent Generation of Graphical Game Assets: A Conceptual Framework and Systematic Review of the State of the Art",
      "alias": "GAGeTx",
      "authors": "Kaisei Fukaya, Damon Daylamani-Zad, Harry Agius",
      "year": "2025",
      "kind": "Journal article",
      "venue": "ACM Computing Surveys 57(5) · Art. 118 · 38 pp.",
      "link": "https://doi.org/10.1145/3708499",
      "doi": "10.1145/3708499",
      "sections": [
        1
      ],
      "pages": [
        2
      ],
      "refPage": 26,
      "loc": "§1",
      "note": "从图形资产的输入、输出类型和生成方式梳理游戏内容创作。",
      "bibkey": "fukaya2025intelligent"
    },
    {
      "id": 69,
      "title": "Dynamic Neural Radiance Fields for Monocular 4D Facial Avatar Reconstruction",
      "alias": "NerFace",
      "authors": "Guy Gafni, Justus Thies, Michael Zollhöfer, Matthias Nießner",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 8645–8654",
      "link": "https://doi.org/10.1109/cvpr46437.2021.00854",
      "doi": "10.1109/cvpr46437.2021.00854",
      "sections": [
        5
      ],
      "pages": [
        14,
        15
      ],
      "refPage": 26,
      "loc": "§5.3, Table 4",
      "note": "对视频中的人脸跟踪姿态和表情，以这些参数为条件学习动态辐射场。",
      "bibkey": "gafni2021nerface"
    },
    {
      "id": 70,
      "title": "OmniAvatar: Efficient Audio-Driven Avatar Video Generation with Adaptive Body Animation",
      "alias": "OmniAvatar",
      "authors": "Qijun Gan, Ruizi Yang, Jianke Zhu, Shaofei Xue, Steven Hoi",
      "year": "2025",
      "kind": "Preprint",
      "venue": "arXiv:2506.18866v1",
      "link": "https://arxiv.org/abs/2506.18866v1",
      "doi": "",
      "sections": [
        5
      ],
      "pages": [
        13,
        14,
        16
      ],
      "refPage": 26,
      "loc": "§5.2, Table 3, Figure 5",
      "note": "Gan 等人的音频驱动模型结合参考图像、音频和文本提示合成视频。",
      "bibkey": "gan2025omniavatar"
    },
    {
      "id": 71,
      "title": "GET3D: A Generative Model of High Quality 3D Textured Shapes Learned from Images",
      "alias": "GET3D",
      "authors": "Jun Gao, Tianchang Shen, Zian Wang, Wenzheng Chen, Kangxue Yin, Daiqing Li, Or Litany, Zan Gojcic, Sanja Fidler",
      "year": "2022",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 35 (NeurIPS) · pp. 31841–31854",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2022/hash/cebbd24f1e50bcb63d015611fe0fe767-Abstract-Conference.html",
      "doi": "10.52202/068431-2308",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 26,
      "loc": "§2.1",
      "note": "在可微的表面提取和渲染流程中学习显式几何及纹理，输出可渲染网格。",
      "bibkey": "gao2022get3d"
    },
    {
      "id": 72,
      "title": "TM-NET: Deep Generative Networks for Textured Meshes",
      "alias": "TM-NET",
      "authors": "Lin Gao, Tong Wu, Yu-Jie Yuan, Ming-Xian Lin, Yu-Kun Lai, Hao Zhang",
      "year": "2021",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 40(6) · Art. 263 · 15 pp.",
      "link": "https://doi.org/10.1145/3478513.3480503",
      "doi": "10.1145/3478513.3480503",
      "sections": [
        4
      ],
      "pages": [
        8,
        9
      ],
      "refPage": 26,
      "loc": "§4.1, Table 2",
      "note": "在可分部件的形状上分别编码几何与纹理，再由几何条件指引纹理生成。",
      "bibkey": "gao2021tm"
    },
    {
      "id": 73,
      "title": "SDM-NET: Deep Generative Network for Structured Deformable Mesh",
      "alias": "SDM-NET",
      "authors": "Lin Gao, Jie Yang, Tong Wu, Yu-Jie Yuan, Hongbo Fu, Yu-Kun Lai, Hao Zhang",
      "year": "2019",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 38(6) · Art. 243 · 15 pp.",
      "link": "https://doi.org/10.1145/3355089.3356488",
      "doi": "10.1145/3355089.3356488",
      "sections": [
        4
      ],
      "pages": [
        8
      ],
      "refPage": 26,
      "loc": "§4.1",
      "note": "以可变形网格部件表示物体，联合处理各部件的几何形状和相对布局。",
      "bibkey": "gao2019sdm"
    },
    {
      "id": 74,
      "title": "Surface simplification using quadric error metrics",
      "alias": "QEM",
      "authors": "Michael Garland, Paul S. Heckbert",
      "year": "1997",
      "kind": "Conference paper",
      "venue": "Proceedings of SIGGRAPH 1997 · pp. 209–216",
      "link": "https://doi.org/10.1145/258734.258849",
      "doi": "10.1145/258734.258849",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 26,
      "loc": "§4.2",
      "note": "用二次型估计顶点对收缩代价。一般的顶点对收缩还允许合并原本不连通的区域。",
      "bibkey": "10.1145/258734.258849"
    },
    {
      "id": 75,
      "title": "Arc2Avatar: Generating Expressive 3D Avatars from a Single Image via ID Guidance",
      "alias": "Arc2Avatar",
      "authors": "Dimitrios Gerogiannis, Foivos Paraperas Papantoniou, Rolandos Alexandros Potamias, Alexandros Lattas, Stefanos Zafeiriou",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 10770–10782",
      "link": "https://doi.org/10.1109/cvpr52734.2025.01006",
      "doi": "10.1109/cvpr52734.2025.01006",
      "sections": [
        5
      ],
      "pages": [
        14,
        15,
        16
      ],
      "refPage": 26,
      "loc": "§5.3, Table 4, Figure 5",
      "note": "在稠密采样的 FLAME 上初始化高斯，并以身份信息约束后续优化。",
      "bibkey": "gerogiannis2025arc2avatar"
    },
    {
      "id": 76,
      "title": "Learning Neural Parametric Head Models",
      "alias": "NPHM",
      "authors": "Simon Giebenhain, Tobias Kirschstein, Markos Georgopoulos, Martin Rünz, Lourdes Agapito, Matthias Nießner",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 21003–21012",
      "link": "https://doi.org/10.1109/cvpr52729.2023.02012",
      "doi": "10.1109/cvpr52729.2023.02012",
      "sections": [
        5
      ],
      "pages": [
        14,
        15
      ],
      "refPage": 27,
      "loc": "§5.3, Table 4",
      "note": "以头部扫描学习隐式几何，分别参数化身份和表情。",
      "bibkey": "giebenhain2023learning"
    },
    {
      "id": 77,
      "title": "Generative Adversarial Nets",
      "alias": "GAN",
      "authors": "Ian J. Goodfellow, Jean Pouget-Abadie, Mehdi Mirza, Bing Xu, David Warde-Farley, Sherjil Ozair, Aaron Courville, Yoshua Bengio",
      "year": "2014",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 27 (NeurIPS) · 9 pp.",
      "link": "https://papers.nips.cc/paper_files/paper/2014/hash/f033ed80deb0234979a61f95710dbe25-Abstract.html",
      "doi": "",
      "sections": [
        2
      ],
      "pages": [
        5
      ],
      "refPage": 27,
      "loc": "§2.2",
      "note": "原始极小极大目标以生成器和判别器的对抗博弈为基础。",
      "bibkey": "goodfellow2014generative"
    },
    {
      "id": 78,
      "title": "StylePeople: A Generative Model of Fullbody Human Avatars",
      "alias": "StylePeople",
      "authors": "Artur Grigorev, Karim Iskakov, Anastasia Ianina, Renat Bashirov, Ilya Zakharkin, Alexander Vakhitov, Victor Lempitsky",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 5147–5156",
      "link": "https://doi.org/10.1109/cvpr46437.2021.00511",
      "doi": "10.1109/cvpr46437.2021.00511",
      "sections": [
        5
      ],
      "pages": [
        13
      ],
      "refPage": 27,
      "loc": "§5.2, Table 3",
      "note": "将神经纹理附着在参数化人体网格上，利用神经渲染器合成穿衣人像。",
      "bibkey": "grigorev2021stylepeople"
    },
    {
      "id": 79,
      "title": "A Papier-Mâché Approach to Learning 3D Surface Generation",
      "alias": "AtlasNet",
      "authors": "Thibault Groueix, Matthew Fisher, Vladimir G. Kim, Bryan C. Russell, Mathieu Aubry",
      "year": "2018",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 216–224",
      "link": "https://doi.org/10.1109/cvpr.2018.00030",
      "doi": "10.1109/cvpr.2018.00030",
      "sections": [
        4
      ],
      "pages": [
        8,
        9
      ],
      "refPage": 27,
      "loc": "§4.1, Table 2",
      "note": "用多个二维参数域变形得到曲面片，可由图像或三维形状编码驱动。",
      "bibkey": "groueix2018papier"
    },
    {
      "id": 80,
      "title": "Generating Diverse and Natural 3D Human Motions from Text",
      "alias": "HumanML3D",
      "authors": "Chuan Guo, Shihao Zou, Xinxin Zuo, Sen Wang, Wei Ji, Xingyu Li, Li Cheng",
      "year": "2022",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 5142–5151",
      "link": "https://doi.org/10.1109/cvpr52688.2022.00509",
      "doi": "10.1109/cvpr52688.2022.00509",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 27,
      "loc": "Table 1",
      "note": "14,616 段动作对应 44,970 条文字描述。",
      "bibkey": "guo2022humanml3d"
    },
    {
      "id": 81,
      "title": "Deep Learning for 3D Point Clouds: A Survey",
      "alias": "Point cloud survey",
      "authors": "Yulan Guo, Hanyun Wang, Qingyong Hu, Hao Liu, Li Liu, Mohammed Bennamoun",
      "year": "2021",
      "kind": "Journal article",
      "venue": "IEEE Transactions on Pattern Analysis and Machine Intelligence 43(12) · pp. 4338–4364",
      "link": "https://doi.org/10.1109/tpami.2020.3005434",
      "doi": "10.1109/tpami.2020.3005434",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 27,
      "loc": "§2.1",
      "note": "综述点云处理任务，并讨论坐标、强度和颜色等特征。",
      "bibkey": "guo2020deep"
    },
    {
      "id": 82,
      "title": "PIAvatar: Physically Interactive Avatars via Deformation Gradient Decoupling",
      "alias": "PIAvatar",
      "authors": "Sang-Hun Han, Min-Gyu Park, Jisu Shin, Seunghyun Shin, Jin-Hwi Park, Hae-Gon Jeon",
      "year": "2026",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2026) · pp. 347–366",
      "link": "https://doi.org/10.1007/978-3-032-37464-6_19",
      "doi": "10.1007/978-3-032-37464-6_19",
      "sections": [
        5
      ],
      "pages": [
        14
      ],
      "refPage": 27,
      "loc": "§5.2",
      "note": "运动学控制与材料点法形变解耦，以人物接触为例。",
      "bibkey": "han2026piavatar"
    },
    {
      "id": 83,
      "title": "HeadSculpt: Crafting 3D Head Avatars with Text",
      "alias": "HeadSculpt",
      "authors": "Xiao Han, Yukang Cao, Kai Han, Xiatian Zhu, Jiankang Deng, Yi-Zhe Song, Tao Xiang, Kwan-Yee K. Wong",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 36 (NeurIPS) · pp. 4915–4936",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2023/hash/0fb98d483fa580e0354bcdd3a003a3f3-Abstract-Conference.html",
      "doi": "10.52202/075280-0218",
      "sections": [
        5
      ],
      "pages": [
        14,
        15
      ],
      "refPage": 27,
      "loc": "§5.2, §5.3, Table 4",
      "note": "利用面部关键点引入几何控制，为文字驱动的三维头部生成提供视角约束。",
      "bibkey": "han2023headsculpt"
    },
    {
      "id": 84,
      "title": "Meshtron: High-Fidelity, Artist-Like 3D Mesh Generation at Scale",
      "alias": "Meshtron",
      "authors": "Zekun Hao, David W. Romero, Tsung-Yi Lin, Ming-Yu Liu",
      "year": "2024",
      "kind": "Preprint",
      "venue": "arXiv:2412.09548v1",
      "link": "https://arxiv.org/abs/2412.09548v1",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 27,
      "loc": "§4.2",
      "note": "分层 Transformer 和截断序列训练用于扩展可预测的网格序列长度。",
      "bibkey": "hao2024meshtron"
    },
    {
      "id": 85,
      "title": "MeshCraft: Exploring Efficient and Controllable Mesh Generation with Flow-based DiTs",
      "alias": "MeshCraft",
      "authors": "Xianglong He, Junyi Chen, Di Huang, Zexiang Liu, Xiaoshui Huang, Wanli Ouyang, Chun Yuan, Yangguang Li",
      "year": "2025",
      "kind": "Preprint",
      "venue": "arXiv:2503.23022v1",
      "link": "https://arxiv.org/abs/2503.23022v1",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        9,
        10,
        11
      ],
      "refPage": 27,
      "loc": "§4.1, §4.2, Table 2",
      "note": "将面表示为连续词元，去噪时可以分别控制目标面数与输入图像的引导强度。",
      "bibkey": "he2025meshcraft"
    },
    {
      "id": 86,
      "title": "SparseFlex: High-Resolution and Arbitrary-Topology 3D Shape Modeling",
      "alias": "SparseFlex",
      "authors": "Xianglong He, Zi-Xin Zou, Chia-Hao Chen, Yuan-Chen Guo, Ding Liang, Chun Yuan, Wanli Ouyang, Yan-Pei Cao, Yangguang Li",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 14822–14833",
      "link": "https://doi.org/10.1109/iccv51701.2025.01375",
      "doi": "10.1109/iccv51701.2025.01375",
      "sections": [
        4
      ],
      "pages": [
        9,
        10
      ],
      "refPage": 27,
      "loc": "§4.1, Table 2",
      "note": "在稀疏网格上定义可提取表面的局部表示，讨论开放表面和内部结构。",
      "bibkey": "he2025sparseflex"
    },
    {
      "id": 87,
      "title": "T3Bench: Benchmarking Current Progress in Text-to-3D Generation",
      "alias": "T3Bench",
      "authors": "Yuze He, Yushi Bai, Matthieu Lin, Kairui Wen, Wang Zhao, Yubin Hu, Jenny Sheng, Ran Yi, Juanzi Li, Yong-Jin Liu",
      "year": "2026",
      "kind": "Journal article",
      "venue": "Science China Information Sciences 69(12) · Art. 222104",
      "link": "https://doi.org/10.1007/s11432-025-5103-5",
      "doi": "10.1007/s11432-025-5103-5",
      "sections": [
        7
      ],
      "pages": [
        21
      ],
      "refPage": 27,
      "loc": "§7.3",
      "note": "提示按单物体、带环境的单物体、多物体分级，质量与语义对齐分别计量。据 Science China Information Sciences 文章号 222104 和期刊作者名单著录。",
      "bibkey": "he2024t3bench"
    },
    {
      "id": 88,
      "title": "LAM: Large Avatar Model for One-shot Animatable Gaussian Head",
      "alias": "LAM",
      "authors": "Yisheng He, Xiaodong Gu, Xiaodan Ye, Chao Xu, Zhengyi Zhao, Yuan Dong, Weihao Yuan, Zilong Dong, Liefeng Bo",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "ACM SIGGRAPH Conference Papers · 12 pp.",
      "link": "https://doi.org/10.1145/3721238.3730706",
      "doi": "10.1145/3721238.3730706",
      "sections": [
        5
      ],
      "pages": [
        14,
        15,
        16
      ],
      "refPage": 27,
      "loc": "§5.3, §5.4, Table 4, Figure 5",
      "note": "用 FLAME 规范点作为查询，从参考图像特征预测头部高斯属性。",
      "bibkey": "he2025lam"
    },
    {
      "id": 89,
      "title": "ArticulateArena: A Metric for Articulated Kinematics",
      "alias": "ArticulateArena",
      "authors": "Yumeng He, Yongfei She, Huanyu Chen, Chun Yuan, Peihao Li, Joseph Masterjohn, Yin Yang, Ying Jiang, Chenfanfu Jiang",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2609.33931v1",
      "link": "https://arxiv.org/abs/2609.33931v1",
      "doi": "",
      "sections": [
        7
      ],
      "pages": [
        20
      ],
      "refPage": 27,
      "loc": "§7.2",
      "note": "比较一自由度关节所描述的运动。关节轴与有符号限位一同反向仍可表示同一运动。运动等价和零件间隙需要分别检验。",
      "bibkey": "he2026articulatearena"
    },
    {
      "id": 90,
      "title": "MaterialMVP: Illumination-Invariant Material Generation via Multi-View PBR Diffusion",
      "alias": "MaterialMVP",
      "authors": "Zebin He, Mingxin Yang, Shuhui Yang, Yixuan Tang, Tao Wang, Kaihao Zhang, Guanying Chen, Yuhong Liu, Jie Jiang, Chunchao Guo, Wenhan Luo",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 26294–26305",
      "link": "https://doi.org/10.1109/iccv51701.2025.02440",
      "doi": "10.1109/iccv51701.2025.02440",
      "sections": [
        1,
        4,
        7
      ],
      "pages": [
        2,
        3,
        8,
        11,
        12,
        20
      ],
      "refPage": 27,
      "loc": "§1, §4, §4.3, §7.1",
      "note": "从多视角信息恢复材质属性，处理照明对表面颜色估计的影响。",
      "bibkey": "he2025materialmvp"
    },
    {
      "id": 91,
      "title": "GANs Trained by a Two Time-Scale Update Rule Converge to a Local Nash Equilibrium",
      "alias": "FID",
      "authors": "Martin Heusel, Hubert Ramsauer, Thomas Unterthiner, Bernhard Nessler, Sepp Hochreiter",
      "year": "2017",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 30 (NeurIPS) · 12 pp.",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2017/hash/8a1d694707eb0fefe65871369074926d-Abstract.html",
      "doi": "",
      "sections": [
        7
      ],
      "pages": [
        20
      ],
      "refPage": 27,
      "loc": "§7.1",
      "note": "FID 用特征分布的均值和协方差计算距离，适用于样本集合比较。",
      "bibkey": "heusel2017gans"
    },
    {
      "id": 92,
      "title": "SiTH: Single-view Textured Human Reconstruction with Image-Conditioned Diffusion",
      "alias": "SiTH",
      "authors": "Hsuan-I Ho, Jie Song, Otmar Hilliges",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 538–549",
      "link": "https://doi.org/10.1109/cvpr52733.2024.00058",
      "doi": "10.1109/cvpr52733.2024.00058",
      "sections": [
        5
      ],
      "pages": [
        14
      ],
      "refPage": 27,
      "loc": "§5.2",
      "note": "从输入照片推测背面外观，再结合正反面信息重建带纹理的三维表面。",
      "bibkey": "ho2024sith"
    },
    {
      "id": 93,
      "title": "Denoising Diffusion Probabilistic Models",
      "alias": "DDPM",
      "authors": "Jonathan Ho, Ajay Jain, Pieter Abbeel",
      "year": "2020",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 33 (NeurIPS) · pp. 6840–6851",
      "link": "https://proceedings.neurips.cc/paper/2020/hash/4c5bcfec8584af0d967f1ab10179ca4b-Abstract.html",
      "doi": "",
      "sections": [
        2,
        4
      ],
      "pages": [
        5,
        10
      ],
      "refPage": 27,
      "loc": "§2.2, §4.1",
      "note": "给出去噪模型的噪声预测参数化及相应训练目标。",
      "bibkey": "ho2020denoising"
    },
    {
      "id": 94,
      "title": "Text2Room: Extracting Textured 3D Meshes from 2D Text-to-Image Models",
      "alias": "Text2Room",
      "authors": "Lukas Höllein, Ang Cao, Andrew Owens, Justin Johnson, Matthias Nießner",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 7875–7886",
      "link": "https://doi.org/10.1109/iccv51070.2023.00727",
      "doi": "10.1109/iccv51070.2023.00727",
      "sections": [
        6
      ],
      "pages": [
        18
      ],
      "refPage": 27,
      "loc": "§6.2",
      "note": "递进选择视角、补绘图像、对齐深度并融合到室内网格。",
      "bibkey": "hollein2023text2room"
    },
    {
      "id": 95,
      "title": "AvatarCLIP: Zero-Shot Text-Driven Generation and Animation of 3D Avatars",
      "alias": "AvatarCLIP",
      "authors": "Fangzhou Hong, Mingyuan Zhang, Liang Pan, Zhongang Cai, Lei Yang, Ziwei Liu",
      "year": "2022",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 41(4) · Art. 161 · 19 pp.",
      "link": "https://doi.org/10.1145/3528223.3530094",
      "doi": "10.1145/3528223.3530094",
      "sections": [
        5
      ],
      "pages": [
        13,
        14
      ],
      "refPage": 27,
      "loc": "§5.2, Table 3",
      "note": "对比图文模型指导形状和纹理生成，并为动作选择与生成提供语义依据。",
      "bibkey": "hong2022avatarclip"
    },
    {
      "id": 96,
      "title": "LRM: Large Reconstruction Model for Single Image to 3D",
      "alias": "LRM",
      "authors": "Yicong Hong, Kai Zhang, Jiuxiang Gu, Sai Bi, Yang Zhou, Difan Liu, Feng Liu, Kalyan Sunkavalli, Trung Bui, Hao Tan",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR) · pp. 50678–50702",
      "link": "https://proceedings.iclr.cc/paper_files/paper/2024/hash/dcad3425f5c8c36b5b3885c091bf1257-Abstract-Conference.html",
      "doi": "",
      "sections": [
        1,
        2,
        4,
        5
      ],
      "pages": [
        1,
        2,
        6,
        9,
        13,
        14
      ],
      "refPage": 27,
      "loc": "§1, §2.2, §4.1, §5.2, Table 2, Table 3",
      "note": "以图像编码器和 Transformer 生成三平面，再解码为辐射场。表 3 用它作为通用重建参照。",
      "bibkey": "hong2024lrm"
    },
    {
      "id": 97,
      "title": "SHERF: Generalizable Human NeRF from a Single Image",
      "alias": "SHERF",
      "authors": "Shoukang Hu, Fangzhou Hong, Liang Pan, Haiyi Mei, Lei Yang, Ziwei Liu",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 9318–9330",
      "link": "https://doi.org/10.1109/iccv51070.2023.00858",
      "doi": "10.1109/iccv51070.2023.00858",
      "sections": [
        5
      ],
      "pages": [
        13
      ],
      "refPage": 27,
      "loc": "Table 3",
      "note": "将单图人体特征组织到规范空间，用辐射场合成不同姿势与视角。",
      "bibkey": "hu2023sherf"
    },
    {
      "id": 98,
      "title": "SceneCraft: An LLM Agent for Synthesizing 3D Scenes as Blender Code",
      "alias": "SceneCraft",
      "authors": "Ziniu Hu, Ahmet Iscen, Aashi Jain, Thomas Kipf, Yisong Yue, David A Ross, Cordelia Schmid, Alireza Fathi",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "International Conference on Machine Learning (ICML) · PMLR 235 · pp. 19252–19282",
      "link": "https://proceedings.mlr.press/v235/hu24g.html",
      "doi": "",
      "sections": [
        1,
        6,
        8
      ],
      "pages": [
        1,
        3,
        16,
        17,
        18,
        19,
        22
      ],
      "refPage": 28,
      "loc": "§1, §6, §6.2, §6.4, §8.1, Table 5",
      "note": "以资产检索、场景图和反馈式布局优化生成供 Blender 执行的脚本。",
      "bibkey": "hu2024scenecraft"
    },
    {
      "id": 99,
      "title": "QuadriFlow: A Scalable and Robust Method for Quadrangulation",
      "alias": "QuadriFlow",
      "authors": "Jingwei Huang, Yichao Zhou, Matthias Nießner, Jonathan Richard Shewchuk, Leonidas J. Guibas",
      "year": "2018",
      "kind": "Journal article",
      "venue": "Computer Graphics Forum 37(5) · pp. 147–160",
      "link": "https://doi.org/10.1111/cgf.13498",
      "doi": "10.1111/cgf.13498",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 28,
      "loc": "§4.2",
      "note": "在方向场约束下对曲面重建四边形网格，重点考察奇异点数量。",
      "bibkey": "huang2018quadriflow"
    },
    {
      "id": 100,
      "title": "Material Anything: Generating Materials for Any 3D Object via Diffusion",
      "alias": "Material Anything",
      "authors": "Xin Huang, Tengfei Wang, Ziwei Liu, Qing Wang",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 26556–26565",
      "link": "https://doi.org/10.1109/cvpr52734.2025.02473",
      "doi": "10.1109/cvpr52734.2025.02473",
      "sections": [
        4
      ],
      "pages": [
        12
      ],
      "refPage": 28,
      "loc": "§4.3",
      "note": "面向不同照明条件下的三维物体，生成适合重新光照的材质贴图。",
      "bibkey": "huang2024materialanything"
    },
    {
      "id": 101,
      "title": "ARCH: Animatable Reconstruction of Clothed Humans",
      "alias": "ARCH",
      "authors": "Zeng Huang, Yuanlu Xu, Christoph Lassner, Hao Li, Tony Tung",
      "year": "2020",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 3090–3099",
      "link": "https://doi.org/10.1109/cvpr42600.2020.00316",
      "doi": "10.1109/cvpr42600.2020.00316",
      "sections": [
        5
      ],
      "pages": [
        13
      ],
      "refPage": 28,
      "loc": "§5.2, Table 3",
      "note": "在规范空间学习穿衣表面，借助人体模板转移蒙皮权重以支持重新摆姿。",
      "bibkey": "huang2020arch"
    },
    {
      "id": 102,
      "title": "HumanRF: High-Fidelity Neural Radiance Fields for Humans in Motion",
      "alias": "ActorsHQ",
      "authors": "Mustafa Işık, Martin Rünz, Markos Georgopoulos, Taras Khakhulin, Jonathan Starck, Lourdes Agapito, Matthias Nießner",
      "year": "2023",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 42(4) · Art. 160 · 12 pp.",
      "link": "https://doi.org/10.1145/3592415",
      "doi": "10.1145/3592415",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 28,
      "loc": "Table 1",
      "note": "ActorsHQ 统计采集序列，需申请数据访问文件。",
      "bibkey": "isik2023humanrf"
    },
    {
      "id": 103,
      "title": "Human3.6M: Large Scale Datasets and Predictive Methods for 3D Human Sensing in Natural Environments",
      "alias": "Human3.6M",
      "authors": "Catalin Ionescu, Dragos Papava, Vlad Olaru, Cristian Sminchisescu",
      "year": "2014",
      "kind": "Journal article",
      "venue": "IEEE Transactions on Pattern Analysis and Machine Intelligence 36(7) · pp. 1325–1339",
      "link": "https://doi.org/10.1109/tpami.2013.248",
      "doi": "10.1109/tpami.2013.248",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 28,
      "loc": "Table 1",
      "note": "360 万个三维姿势由 11 名参与者采集得到。",
      "bibkey": "ionescu2014human36m"
    },
    {
      "id": 104,
      "title": "Instant field-aligned meshes",
      "alias": "Instant Meshes",
      "authors": "Wenzel Jakob, Marco Tarini, Daniele Panozzo, Olga Sorkine-Hornung",
      "year": "2015",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 34(6) · Art. 189 · 15 pp.",
      "link": "https://doi.org/10.1145/2816795.2818078",
      "doi": "10.1145/2816795.2818078",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 28,
      "loc": "§4.2",
      "note": "通过局部平滑同时优化网格边方向和顶点位置。",
      "bibkey": "instant2015field"
    },
    {
      "id": 105,
      "title": "SimSure: Towards Behavior Guarantees for Interactive 3D Assets",
      "alias": "SimSure / SimSure (paper)",
      "authors": "Snehal Jauhri, Katharina Schmid, Matthias Nießner, Angela Dai",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2612.04156v1",
      "link": "https://arxiv.org/abs/2612.04156v1",
      "doi": "",
      "sections": [
        3
      ],
      "pages": [
        6
      ],
      "refPage": 28,
      "loc": "§3.1",
      "note": "按行为规范测试、修复、再测，区别源资产量与去重后通过的资产量。论文统计 145,316 件源资产中经修复并去重后有 104,904 件，含 26,076 件可动物体。两个 v1.2 库按各自记录列出。",
      "bibkey": "jauhri2026simsure"
    },
    {
      "id": 106,
      "title": "AvatarCraft: Transforming Text into Neural Human Avatars with Parameterized Shape and Pose Control",
      "alias": "AvatarCraft",
      "authors": "Ruixiang Jiang, Can Wang, Jingbo Zhang, Menglei Chai, Mingming He, Dongdong Chen, Jing Liao",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 14325–14336",
      "link": "https://doi.org/10.1109/iccv51070.2023.01322",
      "doi": "10.1109/iccv51070.2023.01322",
      "sections": [
        5
      ],
      "pages": [
        13,
        14
      ],
      "refPage": 28,
      "loc": "§5.2, Table 3",
      "note": "文本约束外观建模，显式变形场将隐式表示带到目标姿态。",
      "bibkey": "jiang2023avatarcraft"
    },
    {
      "id": 107,
      "title": "InstantAvatar: Learning Avatars from Monocular Video in 60 Seconds",
      "alias": "InstantAvatar",
      "authors": "Tianjian Jiang, Xu Chen, Jie Song, Otmar Hilliges",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 16922–16932",
      "link": "https://doi.org/10.1109/cvpr52729.2023.01623",
      "doi": "10.1109/cvpr52729.2023.01623",
      "sections": [
        5
      ],
      "pages": [
        13,
        14
      ],
      "refPage": 28,
      "loc": "§5.2, Table 3",
      "note": "针对单目视频中的人物拟合可变形神经场，按逐人重建方式归类。",
      "bibkey": "jiang2023instantavatar"
    },
    {
      "id": 108,
      "title": "Shap-E: Generating Conditional 3D Implicit Functions",
      "alias": "Shap-E",
      "authors": "Heewoo Jun, Alex Nichol",
      "year": "2023",
      "kind": "Preprint",
      "venue": "arXiv:2305.02463v1",
      "link": "https://arxiv.org/abs/2305.02463v1",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        9
      ],
      "refPage": 28,
      "loc": "Table 2",
      "note": "扩散模型生成隐式函数的参数，可用于渲染辐射场或提取带纹理的网格。",
      "bibkey": "jun2023shap"
    },
    {
      "id": 109,
      "title": "TetraDiffusion: Tetrahedral Diffusion Models for 3D Shape Generation",
      "alias": "TetraDiffusion",
      "authors": "Nikolai Kalischek, Torben Peters, Jan D. Wegner, Konrad Schindler",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2024) · pp. 357–373",
      "link": "https://doi.org/10.1007/978-3-031-73668-1_21",
      "doi": "10.1007/978-3-031-73668-1_21",
      "sections": [
        4
      ],
      "pages": [
        8,
        9
      ],
      "refPage": 28,
      "loc": "§4.1, Table 2",
      "note": "在四面体网格上学习几何和颜色属性，随后提取表面。",
      "bibkey": "kalischek2024tetradiffusion"
    },
    {
      "id": 110,
      "title": "A Style-Based Generator Architecture for Generative Adversarial Networks",
      "alias": "FFHQ",
      "authors": "Tero Karras, Samuli Laine, Timo Aila",
      "year": "2019",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 4396–4405",
      "link": "https://doi.org/10.1109/cvpr.2019.00453",
      "doi": "10.1109/cvpr.2019.00453",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 28,
      "loc": "Table 1",
      "note": "FFHQ 的静态图像数。",
      "bibkey": "karras2019stylegan"
    },
    {
      "id": 111,
      "title": "3D Gaussian Splatting for Real-Time Radiance Field Rendering",
      "alias": "3D Gaussian Splatting",
      "authors": "Bernhard Kerbl, Georgios Kopanas, Thomas Leimkühler, George Drettakis",
      "year": "2023",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 42(4) · Art. 139 · 14 pp.",
      "link": "https://doi.org/10.1145/3592433",
      "doi": "10.1145/3592433",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 28,
      "loc": "§2.1",
      "note": "以位置、各向异性协方差、不透明度和颜色表示场景，优化时调整高斯分布。",
      "bibkey": "kerbl20233d"
    },
    {
      "id": 112,
      "title": "glTF 2.0 Specification",
      "alias": "glTF 2.0",
      "authors": "Khronos 3D Formats Working Group",
      "year": "2021",
      "kind": "Project or standard",
      "venue": "Version 2.0.1",
      "link": "https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html",
      "doi": "",
      "sections": [
        5
      ],
      "pages": [
        16
      ],
      "refPage": 28,
      "loc": "§5.4",
      "note": "蒙皮关节、逆绑定矩阵、材质通道及线性编码。",
      "bibkey": "khronos2021gltf"
    },
    {
      "id": 113,
      "title": "Chupa: Carving 3D Clothed Humans from Skinned Shape Priors using 2D Diffusion Probabilistic Models",
      "alias": "Chupa",
      "authors": "Byungjun Kim, Patrick Kwon, Kwangho Lee, Myunggi Lee, Sookwan Han, Daesik Kim, Hanbyul Joo",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 15919–15930",
      "link": "https://doi.org/10.1109/iccv51070.2023.01463",
      "doi": "10.1109/iccv51070.2023.01463",
      "sections": [
        5
      ],
      "pages": [
        13,
        14,
        15
      ],
      "refPage": 28,
      "loc": "§5.2, §5.4, Table 3",
      "note": "从文字和姿态生成正反面法线，再据此优化 SMPL-X 初始网格。",
      "bibkey": "kim2023chupa"
    },
    {
      "id": 114,
      "title": "Auto-Encoding Variational Bayes",
      "alias": "VAE",
      "authors": "Diederik P Kingma, Max Welling",
      "year": "2014",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR)",
      "link": "https://blog.iclr.cc/2024/05/07/iclr-2024-test-of-time-award/",
      "doi": "",
      "sections": [
        2
      ],
      "pages": [
        5
      ],
      "refPage": 28,
      "loc": "§2.2",
      "note": "按 ICLR 2014 记录与作者版本著录，未补写不确定的页码。",
      "bibkey": "kingma2013auto"
    },
    {
      "id": 115,
      "title": "NeRSemble: Multi-view Radiance Field Reconstruction of Human Heads",
      "alias": "NeRSemble",
      "authors": "Tobias Kirschstein, Shenhan Qian, Simon Giebenhain, Tim Walter, Matthias Nießner",
      "year": "2023",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 42(4) · Art. 161 · 14 pp.",
      "link": "https://doi.org/10.1145/3592455",
      "doi": "10.1145/3592455",
      "sections": [
        3,
        5
      ],
      "pages": [
        7,
        15
      ],
      "refPage": 28,
      "loc": "§5.3, Table 1",
      "note": "论文统计 222 名参与者，共 4,734 条序列。",
      "bibkey": "kirschstein2023nersemble"
    },
    {
      "id": 116,
      "title": "Avat3r: Large Animatable Gaussian Reconstruction Model for High-Fidelity 3D Head Avatars",
      "alias": "Avat3r",
      "authors": "Tobias Kirschstein, Javier Romero, Artem Sevastopolsky, Matthias Nießner, Shunsuke Saito",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 12089–12100",
      "link": "https://doi.org/10.1109/iccv51701.2025.01124",
      "doi": "10.1109/iccv51701.2025.01124",
      "sections": [
        5
      ],
      "pages": [
        14,
        15,
        16
      ],
      "refPage": 28,
      "loc": "§5.3, Table 4, Figure 5",
      "note": "给定同一人物的四张照片，重建可接受表情编码的高斯头部。",
      "bibkey": "kirschstein2025avat3r"
    },
    {
      "id": 117,
      "title": "HUGS: Human Gaussian Splats",
      "alias": "HUGS",
      "authors": "Muhammed Kocabas, Jen-Hao Rick Chang, James Gabriel, Oncel Tuzel, Anurag Ranjan",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 505–515",
      "link": "https://doi.org/10.1109/cvpr52733.2024.00055",
      "doi": "10.1109/cvpr52733.2024.00055",
      "sections": [
        5
      ],
      "pages": [
        13,
        14
      ],
      "refPage": 28,
      "loc": "§5.2, Table 3",
      "note": "从视频同时重建可驱动的人体高斯和周围环境，分别支持动作变化和视点变化。",
      "bibkey": "kocabas2024hugs"
    },
    {
      "id": 118,
      "title": "ABC: A Big CAD Model Dataset for Geometric Deep Learning",
      "alias": "ABC",
      "authors": "Sebastian Koch, Albert Matveev, Zhongshi Jiang, Francis Williams, Alexey Artemov, Evgeny Burnaev, Marc Alexa, Denis Zorin, Daniele Panozzo",
      "year": "2019",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 9593–9603",
      "link": "https://doi.org/10.1109/cvpr.2019.00983",
      "doi": "10.1109/cvpr.2019.00983",
      "sections": [
        3
      ],
      "pages": [
        6,
        7
      ],
      "refPage": 28,
      "loc": "§3.1, Table 1",
      "note": "一百万个 CAD 模型，保留参数曲线与曲面。以 CAD 模型为单位，表面补片和曲线另计。",
      "bibkey": "koch2019abc"
    },
    {
      "id": 119,
      "title": "DreamHuman: Animatable 3D Avatars from Text",
      "alias": "DreamHuman",
      "authors": "Nikos Kolotouros, Thiemo Alldieck, Andrei Zanfir, Eduard Gabriel Bazavan, Mihai Fieraru, Cristian Sminchisescu",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 36 (NeurIPS) · pp. 10516–10529",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2023/hash/21912f7057935149fa58408ee8cb460e-Abstract-Conference.html",
      "doi": "10.52202/075280-0462",
      "sections": [
        5
      ],
      "pages": [
        13,
        14
      ],
      "refPage": 28,
      "loc": "§5.2, Table 3",
      "note": "把 imGHUM 身体先验与文字引导结合，使辐射场能够适应人体姿态变化。",
      "bibkey": "kolotouros2023dreamhuman"
    },
    {
      "id": 120,
      "title": "LATTICE: Democratize High-Fidelity 3D Generation at Scale",
      "alias": "LATTICE",
      "authors": "Zeqiang Lai, Yunfei Zhao, Zibo Zhao, Haolin Liu, Qingxiang Lin, Jingwei Huang, Chunchao Guo, Xiangyu Yue",
      "year": "2026",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 19864–19874",
      "link": "https://doi.org/10.1109/cvpr54509.2026.01865",
      "doi": "10.1109/cvpr54509.2026.01865",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 28,
      "loc": "§4.1",
      "note": "VoxSet 把潜变量组织到空间位置上，保留空间寻址能力。",
      "bibkey": "lai2025lattice"
    },
    {
      "id": 121,
      "title": "Hunyuan3D Studio: End-to-End AI Pipeline for Game-Ready 3D Asset Generation",
      "alias": "Hunyuan3D Studio",
      "authors": "Biwen Lei, Yang Li, Xinhai Liu, Shuhui Yang, Lixin Xu, Jingwei Huang, Ruining Tang, Haohan Weng, Jian Liu, Jing Xu, Zhen Zhou, Yiling Zhu, Jiankai Xing, Jiachen Xu, Changfeng Ma, Xinhao Yan, Yunhan Yang, Chunshi Wang, Duoteng Xu, Xueqi Ma, Yuguang Chen, Jing Li, Mingxin Yang, Sheng Zhang, Yifei Feng, Xin Huang, Di Luo, Zebin He, Puhua Jiang, Changrong Hu, Zihan Qin, Shiwei Miao, Haolin Liu, Yunfei Zhao, Zeqiang Lai, Qingxiang Lin, Zibo Zhao, Kunhong Li, Xianghui Yang, Huiwen Shi, Xin Yang, Yuxuan Wang, Zebin Yao, Yihang Lian, Sicong Liu, Xintong Han, Wangchen Qin, Caisheng Ouyang, Jianyin Liu, Tianwen Yuan, Shuai Jiang, Hong Duan, Yanqi Niu, Wencong Lin, Yifu Sun, Shirui Huang, Lin Niu, Gu Gong, Guojian Xiao, Bojian Zheng, Xiang Yuan, Qi Chen, Jie Xiao, Dongyang Zheng, Xiaofeng Yang, Kai Liu, Jianchen Zhu, Lifu Wang, Qinglin Lu, Jie Liu, Liang Dong, Fan Jiang, Ruibin Chen, Lei Wang, Chao Zhang, Jiaxin Lin, Hao Zhang, Zheng Ye, Peng He, Runzhou Wu, Yinhe Wu, Jiayao Du, Jupeng Chen, Xinyue Mao, Dongyuan Guo, Yixuan Tang, Yulin Tsai, Yonghao Tan, Jiaao Yu, Junlin Yu, Keren Zhang, Yifan Li, Peng Chen, Tian Liu, Di Wang, Yuhong Liu, Linus, Jie Jiang, Zhuo Chen, Chunchao Guo",
      "year": "2025",
      "kind": "Technical report",
      "venue": "arXiv:2509.12815v1",
      "link": "https://arxiv.org/abs/2509.12815v1",
      "doi": "",
      "sections": [
        1,
        4,
        8
      ],
      "pages": [
        2,
        8,
        11,
        22
      ],
      "refPage": 29,
      "loc": "§1, §4.1, §4.3, §8.1",
      "note": "按游戏资产生成流程连接图像控制、几何生成、部件处理等阶段。",
      "bibkey": "lei2025hunyuan3d"
    },
    {
      "id": 122,
      "title": "Learning Part Generation and Assembly for Structure-Aware Shape Synthesis",
      "alias": "PAGENet",
      "authors": "Jun Li, Chengjie Niu, Kai Xu",
      "year": "2020",
      "kind": "Conference paper",
      "venue": "Proceedings of the AAAI Conference on Artificial Intelligence 34(07) · pp. 11362–11369",
      "link": "https://doi.org/10.1609/aaai.v34i07.6798",
      "doi": "10.1609/aaai.v34i07.6798",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 29,
      "loc": "§4.1",
      "note": "先生成各部件，再由组装模块预测每个部件的变换。",
      "bibkey": "li2020learning"
    },
    {
      "id": 123,
      "title": "HybrIK: A Hybrid Analytical-Neural Inverse Kinematics Solution for 3D Human Pose and Shape Estimation",
      "alias": "HybrIK",
      "authors": "Jiefeng Li, Chao Xu, Zhicun Chen, Siyuan Bian, Lixin Yang, Cewu Lu",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 3382–3392",
      "link": "https://doi.org/10.1109/cvpr46437.2021.00339",
      "doi": "10.1109/cvpr46437.2021.00339",
      "sections": [
        5
      ],
      "pages": [
        13
      ],
      "refPage": 29,
      "loc": "§5.2, Table 3",
      "note": "将估计的三维关节位置转换为骨架旋转和参数化身体网格。",
      "bibkey": "li2021hybrik"
    },
    {
      "id": 124,
      "title": "SP-GAN: Sphere-Guided 3D Shape Generation and Manipulation",
      "alias": "SP-GAN",
      "authors": "Ruihui Li, Xianzhi Li, Ka-Hei Hui, Chi-Wing Fu",
      "year": "2021",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 40(4) · Art. 151 · 12 pp.",
      "link": "https://doi.org/10.1145/3450626.3459766",
      "doi": "10.1145/3450626.3459766",
      "sections": [
        4
      ],
      "pages": [
        8,
        9
      ],
      "refPage": 29,
      "loc": "§4.1, Table 2",
      "note": "单位球上的点提供结构先验，生成器学习带有局部变化的点映射。",
      "bibkey": "li2021sp"
    },
    {
      "id": 125,
      "title": "AI Choreographer: Music Conditioned 3D Dance Generation with AIST++",
      "alias": "AIST++",
      "authors": "Ruilong Li, Shan Yang, David A. Ross, Angjoo Kanazawa",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 13381–13392",
      "link": "https://doi.org/10.1109/iccv48922.2021.01315",
      "doi": "10.1109/iccv48922.2021.01315",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 29,
      "loc": "Table 1",
      "note": "AIST++ 动作序列，音频关联信息与音源获取分开。",
      "bibkey": "li2021aist"
    },
    {
      "id": 126,
      "title": "Learning a model of facial shape and expression from 4D scans",
      "alias": "FLAME",
      "authors": "Tianye Li, Timo Bolkart, Michael J. Black, Hao Li, Javier Romero",
      "year": "2017",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 36(6) · Art. 194 · 17 pp.",
      "link": "https://doi.org/10.1145/3130800.3130813",
      "doi": "10.1145/3130800.3130813",
      "sections": [
        5
      ],
      "pages": [
        15
      ],
      "refPage": 29,
      "loc": "§5.3",
      "note": "以低维参数控制脸型、表情和下颌运动。",
      "bibkey": "li2017flame"
    },
    {
      "id": 127,
      "title": "Towards High-fidelity 3D Talking Avatar with Personalized Dynamic Texture",
      "alias": "TexTalker",
      "authors": "Xuanchen Li, Jianyu Wang, Yuhao Cheng, Yikun Zeng, Xingyu Ren, Wenhan Zhu, Weiming Zhao, Yichao Yan",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 204–214",
      "link": "https://doi.org/10.1109/cvpr52734.2025.00028",
      "doi": "10.1109/cvpr52734.2025.00028",
      "sections": [
        5
      ],
      "pages": [
        14,
        15,
        16
      ],
      "refPage": 29,
      "loc": "§5.3, Table 4, Figure 5",
      "note": "将语音、说话风格和动态面部纹理联动，区分运动控制和纹理变化。",
      "bibkey": "li2025towards"
    },
    {
      "id": 128,
      "title": "SimAvatar: Simulation-Ready Avatars with Layered Hair and Clothing",
      "alias": "SimAvatar",
      "authors": "Xueting Li, Ye Yuan, Shalini De Mello, Gilles Daviet, Jonathan Leaf, Miles Macklin, Jan Kautz, Umar Iqbal",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 26320–26330",
      "link": "https://doi.org/10.1109/cvpr52734.2025.02451",
      "doi": "10.1109/cvpr52734.2025.02451",
      "sections": [
        5
      ],
      "pages": [
        12
      ],
      "refPage": 29,
      "loc": "§5",
      "note": "区分身体、服装网格和发丝，各层保留适合对应仿真的结构。",
      "bibkey": "li2025simavatar"
    },
    {
      "id": 129,
      "title": "Auto-Regressive Surface Cutting",
      "alias": "SeamGPT",
      "authors": "Yang Li, Victor Cheung, Xinhai Liu, Yuguang Chen, Zhongjin Luo, Biwen Lei, Haohan Weng, Zibo Zhao, Jingwei Huang, Zhuo Chen, Chunchao Guo",
      "year": "2025",
      "kind": "Preprint",
      "venue": "arXiv:2506.18017v1",
      "link": "https://arxiv.org/abs/2506.18017v1",
      "doi": "",
      "sections": [
        1,
        4
      ],
      "pages": [
        2,
        3,
        8,
        11
      ],
      "refPage": 29,
      "loc": "§1, §4, §4.3",
      "note": "使用自回归模型预测网格上的切割接缝，后续还需将切开的表面展开到二维。",
      "bibkey": "li2025auto"
    },
    {
      "id": 130,
      "title": "TripoSG: High-Fidelity 3D Shape Synthesis Using Large-Scale Rectified Flow Models",
      "alias": "TripoSG",
      "authors": "Yangguang Li, Zi-Xin Zou, Zexiang Liu, Dehu Wang, Yuan Liang, Zhipeng Yu, Xingchao Liu, Yuan-Chen Guo, Ding Liang, Wanli Ouyang, Yan-Pei Cao",
      "year": "2026",
      "kind": "Journal article",
      "venue": "IEEE Transactions on Pattern Analysis and Machine Intelligence 48(12) · pp. 15787–15805",
      "link": "https://doi.org/10.1109/tpami.2025.3633512",
      "doi": "10.1109/tpami.2025.3633512",
      "sections": [
        1,
        4
      ],
      "pages": [
        1,
        9,
        10
      ],
      "refPage": 29,
      "loc": "§1, §4.1, Table 2, Figure 4",
      "note": "用整流流模型生成潜在形状表示，再通过有符号距离解码表面。",
      "bibkey": "li2025triposg"
    },
    {
      "id": 131,
      "title": "From Parts to Sim: Bottom-Up Autoregressive Generation of Sim-Ready 3D Assets",
      "alias": "From Parts to Sim",
      "authors": "Xinyu Lian, Jian Mao, Wanshui Gan, Jinghao Yan, Kaixu Chen, Manwen Liao, Weipeng Zhong, Qiao Yu, Yunsong Zhou, Jiafei Cao, Chunhua Shen, Guang Chen, Bo Dai, Zhaoyang Lyu",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2612.39800v1",
      "link": "https://arxiv.org/abs/2612.39800v1",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        9,
        10
      ],
      "refPage": 29,
      "loc": "§4.1, Table 2",
      "note": "分开生成几何、运动和物理属性，并在 Isaac Sim 中驱动每个可动关节，检查阻挡和数值稳定性。",
      "bibkey": "lian2026parts"
    },
    {
      "id": 132,
      "title": "TADA! Text to Animatable Digital Avatars",
      "alias": "TADA!",
      "authors": "Tingting Liao, Hongwei Yi, Yuliang Xiu, Jiaxiang Tang, Yangyi Huang, Justus Thies, Michael J. Black",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "International Conference on 3D Vision (3DV) · pp. 1508–1519",
      "link": "https://doi.org/10.1109/3dv62453.2024.00150",
      "doi": "10.1109/3dv62453.2024.00150",
      "sections": [
        5
      ],
      "pages": [
        12,
        13,
        14,
        15,
        16
      ],
      "refPage": 29,
      "loc": "§5, §5.2, §5.4, Table 3, Figure 5",
      "note": "使用上采样的 SMPL-X 网格、位移层和纹理贴图，保持模板与生成表面的对应关系。",
      "bibkey": "liao2024tada"
    },
    {
      "id": 133,
      "title": "Magic3D: High-Resolution Text-to-3D Content Creation",
      "alias": "Magic3D",
      "authors": "Chen-Hsuan Lin, Jun Gao, Luming Tang, Towaki Takikawa, Xiaohui Zeng, Xun Huang, Karsten Kreis, Sanja Fidler, Ming-Yu Liu, Tsung-Yi Lin",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 300–309",
      "link": "https://doi.org/10.1109/cvpr52729.2023.00037",
      "doi": "10.1109/cvpr52729.2023.00037",
      "sections": [
        1,
        4
      ],
      "pages": [
        1,
        2,
        8,
        9
      ],
      "refPage": 29,
      "loc": "§1, §4.1, Table 2",
      "note": "从较粗的三维表示开始，在第二阶段用更高分辨率的先验细化网格。",
      "bibkey": "lin2023magic3d"
    },
    {
      "id": 134,
      "title": "DirectUV: Image-Conditioned UV Texture Generation with Surface-Aware Positional Encoding",
      "alias": "DirectUV",
      "authors": "Jiantao Lin, Yingjie Xu, Mingzhi Sheng, Yangkai Wei, Hao Chen, Ying-Cong Chen",
      "year": "2026",
      "kind": "Conference poster",
      "venue": "NeurIPS 2026, poster",
      "link": "https://neurips.cc/virtual/2026/poster/153147",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        12
      ],
      "refPage": 29,
      "loc": "§4.3",
      "note": "把三维表面位置引入 UV 纹理扩散，区分已有图集与新建切缝。",
      "bibkey": "lin2026directuv"
    },
    {
      "id": 135,
      "title": "Motion-X: A Large-scale 3D Expressive Whole-body Human Motion Dataset",
      "alias": "Motion-X",
      "authors": "Jing Lin, Ailing Zeng, Shunlin Lu, Yuanhao Cai, Ruimao Zhang, Haoqian Wang, Lei Zhang",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 36 (NeurIPS) · pp. 25268–25280",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2023/hash/4f8e27f6036c1d8b4a66b5b3a947dd7b-Abstract-Datasets_and_Benchmarks.html",
      "doi": "10.52202/075280-1099",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 29,
      "loc": "Table 1",
      "note": "按论文统计的动作序列计，按发布说明申请数据。",
      "bibkey": "lin2023motion"
    },
    {
      "id": 136,
      "title": "PartCrafter: Structured 3D Mesh Generation via Compositional Latent Diffusion Transformers",
      "alias": "PartCrafter",
      "authors": "Yuchen Lin, Chenguo Lin, Panwang Pan, Honglei Yan, Yiqiang Feng, Yadong Mu, Katerina Fragkiadaki",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 38 (NeurIPS) · pp. 35387–35415",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/32cc61322f1e2f56f989d29ccc7cfbb7-Abstract-Conference.html",
      "doi": "10.52202/085713-1189",
      "sections": [
        4,
        8
      ],
      "pages": [
        10,
        22
      ],
      "refPage": 29,
      "loc": "§4.1, §8.1",
      "note": "由图像同时推断多个部件的网格，部件表示通过注意力交换信息。作者姓名按论文首页核对。",
      "bibkey": "lin2025partcrafter"
    },
    {
      "id": 137,
      "title": "Flow Matching for Generative Modeling",
      "alias": "Flow matching",
      "authors": "Yaron Lipman, Ricky T. Q. Chen, Heli Ben-Hamu, Maximilian Nickel, Matt Le",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR) · pp. 22698–22725",
      "link": "https://openreview.net/forum?id=PqvMRDCJT9t",
      "doi": "",
      "sections": [
        2
      ],
      "pages": [
        5
      ],
      "refPage": 29,
      "loc": "§2.2",
      "note": "用路径上的目标速度监督向量场，区分流匹配和扩散噪声预测。",
      "bibkey": "lipman2023flowmatching"
    },
    {
      "id": 138,
      "title": "DuetCrafter: Agentic Hybrid 3D Modeling with Geometric Tools for High-Fidelity Mesh Generation",
      "alias": "DuetCrafter",
      "authors": "Jiarui Liu, Weiyu Li, Xiao Chen, Zihao Wang, Jiazheng Liu, Ping Tan",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2612.06105v2",
      "link": "https://arxiv.org/abs/2612.06105v2",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        9,
        10
      ],
      "refPage": 29,
      "loc": "§4.1, Table 2",
      "note": "程序与生成式网格分别处理不同部件，再校正接口。16 个样例中，直接编写脚本与混合流程的 SigLIP-2 图像相似度分别为 0.7513 和 0.7932。两者都使用 GPT-6 Astra。",
      "bibkey": "liu2026duetcrafter"
    },
    {
      "id": 139,
      "title": "QuadGPT: Native Quadrilateral Mesh Generation with Autoregressive Models",
      "alias": "QuadGPT",
      "authors": "Jian Liu, Chunshi Wang, Song Guo, Haohan Weng, Zhen Zhou, Zhiqi Li, Jiaao Yu, Yiling Zhu, Jing Xu, Biwen Lei, Zhuo Chen, Chunchao Guo",
      "year": "2026",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR) · pp. 22114–22139",
      "link": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/255a6f2248df64fbd37267cf93a25b7c-Abstract-Conference.html",
      "doi": "",
      "sections": [
        1,
        4,
        5
      ],
      "pages": [
        2,
        3,
        8,
        10,
        11,
        13
      ],
      "refPage": 29,
      "loc": "§1, §4, §4.2, §5.2",
      "note": "以原生四边形网格为生成目标，讨论四边形面的编码与序列预测。",
      "bibkey": "liu2025quadgpt"
    },
    {
      "id": 140,
      "title": "Mesh-RFT: Enhancing Mesh Generation via Fine-grained Reinforcement Fine-Tuning",
      "alias": "Mesh-RFT",
      "authors": "Jian Liu, Jing Xu, Song Guo, Jing Li, Jingfeng Guo, Jiaao Yu, Haohan Weng, Biwen Lei, Xianghui Yang, Zhuo Chen, Fangqi Zhu, Tao Han, Chunchao Guo",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 38 (NeurIPS) · pp. 156033–156058",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/e4ca3675c3569a7c222c8351e4db8b9e-Abstract-Conference.html",
      "doi": "10.52202/085713-5214",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 30,
      "loc": "§4.2",
      "note": "用拓扑评分和面掩码选择局部区域，将偏好优化定位到具体的面。",
      "bibkey": "liu2025mesh"
    },
    {
      "id": 141,
      "title": "Zero-1-to-3: Zero-shot One Image to 3D Object",
      "alias": "Zero-1-to-3",
      "authors": "Ruoshi Liu, Rundi Wu, Basile Van Hoorick, Pavel Tokmakov, Sergey Zakharov, Carl Vondrick",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 9264–9275",
      "link": "https://doi.org/10.1109/iccv51070.2023.00853",
      "doi": "10.1109/iccv51070.2023.00853",
      "sections": [
        4
      ],
      "pages": [
        8,
        9
      ],
      "refPage": 30,
      "loc": "§4.1, Table 2",
      "note": "以单张 RGB 图像和相对相机位姿预测新视角，三维重建另列步骤。",
      "bibkey": "liu2023zero"
    },
    {
      "id": 142,
      "title": "Flow Straight and Fast: Learning to Generate and Transfer Data with Rectified Flow",
      "alias": "Rectified Flow",
      "authors": "Xingchao Liu, Chengyue Gong, Qiang Liu",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR) · pp. 23666–23698",
      "link": "https://openreview.net/forum?id=gWxpdtQpiYV",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 30,
      "loc": "§4.1",
      "note": "以两端样本的线性插值构造训练轨迹，用端点差作为速度回归目标。",
      "bibkey": "liu2022flow"
    },
    {
      "id": 143,
      "title": "WorldCraft: Photo-Realistic 3D World Creation and Customization via LLM Agents",
      "alias": "WorldCraft",
      "authors": "Xinhang Liu, Chi-Keung Tang, Yu-Wing Tai",
      "year": "2025",
      "kind": "Preprint",
      "venue": "arXiv:2502.15601v2",
      "link": "https://arxiv.org/abs/2502.15601v2",
      "doi": "",
      "sections": [
        6
      ],
      "pages": [
        17,
        19
      ],
      "refPage": 30,
      "loc": "§6.3, Table 5",
      "note": "由不同智能体协调程序化的物体生成、布局与场景浏览。",
      "bibkey": "liu2025worldcraft"
    },
    {
      "id": 144,
      "title": "UnCommon Objects in 3D",
      "alias": "uCO3D",
      "authors": "Xingchen Liu, Piyush Tayal, Jianyuan Wang, Jesus Zarzar, Tom Monnier, Konstantinos Tertikas, Jiali Duan, Antoine Toisoul, Jason Y. Zhang, Natalia Neverova, Andrea Vedaldi, Roman Shapovalov, David Novotny",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 14102–14113",
      "link": "https://doi.org/10.1109/cvpr52734.2025.01316",
      "doi": "10.1109/cvpr52734.2025.01316",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 30,
      "loc": "Table 1",
      "note": "计数单位为绕物体拍摄的视频。",
      "bibkey": "liu2025uco3d"
    },
    {
      "id": 145,
      "title": "MeshDiffusion: Score-based Generative 3D Mesh Modeling",
      "alias": "MeshDiffusion",
      "authors": "Zhen Liu, Yao Feng, Michael J. Black, Derek Nowrouzezahrai, Liam Paull, Weiyang Liu",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR) · pp. 20353–20378",
      "link": "https://openreview.net/forum?id=0cpM2ApF9p6",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        8,
        9
      ],
      "refPage": 30,
      "loc": "§4.1, Table 2",
      "note": "对可形变四面体网格中的表面表示建模，等值面提取后得到三角网格。",
      "bibkey": "liu2023meshdiffusion"
    },
    {
      "id": 146,
      "title": "Wonder3D: Single Image to 3D Using Cross-Domain Diffusion",
      "alias": "Wonder3D",
      "authors": "Xiaoxiao Long, Yuan-Chen Guo, Cheng Lin, Yuan Liu, Zhiyang Dou, Lingjie Liu, Yuexin Ma, Song-Hai Zhang, Marc Habermann, Christian Theobalt, Wenping Wang",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 9970–9980",
      "link": "https://doi.org/10.1109/cvpr52733.2024.00951",
      "doi": "10.1109/cvpr52733.2024.00951",
      "sections": [
        4
      ],
      "pages": [
        8,
        9
      ],
      "refPage": 30,
      "loc": "§4.1, Table 2",
      "note": "同时预测多视角颜色和法线，再利用两类输入恢复表面。",
      "bibkey": "long2024wonder3d"
    },
    {
      "id": 147,
      "title": "SMPL: A Skinned Multi-Person Linear Model",
      "alias": "SMPL",
      "authors": "Matthew Loper, Naureen Mahmood, Javier Romero, Gerard Pons-Moll, Michael J. Black",
      "year": "2015",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 34(6) · Art. 248 · 16 pp.",
      "link": "https://doi.org/10.1145/2816795.2818013",
      "doi": "10.1145/2816795.2818013",
      "sections": [
        1,
        5
      ],
      "pages": [
        3,
        12,
        13
      ],
      "refPage": 30,
      "loc": "§1, §5.1, §5.2",
      "note": "共享模板、骨架关节回归、姿势相关形变和混合蒙皮权重共同定义身体模型。",
      "bibkey": "loper2015smpl"
    },
    {
      "id": 148,
      "title": "Marching cubes: A high resolution 3D surface construction algorithm",
      "alias": "Marching Cubes",
      "authors": "William E. Lorensen, Harvey E. Cline",
      "year": "1987",
      "kind": "Journal article",
      "venue": "ACM SIGGRAPH Computer Graphics 21(4) · pp. 163–169",
      "link": "https://doi.org/10.1145/37402.37422",
      "doi": "10.1145/37402.37422",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 30,
      "loc": "§2.1",
      "note": "按体素网格单元中的采样值确定等值面穿越情况，并用三角形逼近该表面。",
      "bibkey": "LorensenC87"
    },
    {
      "id": 149,
      "title": "Diffusion Probabilistic Models for 3D Point Cloud Generation",
      "alias": "Point DPM",
      "authors": "Shitong Luo, Wei Hu",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 2836–2844",
      "link": "https://doi.org/10.1109/cvpr46437.2021.00286",
      "doi": "10.1109/cvpr46437.2021.00286",
      "sections": [
        4
      ],
      "pages": [
        8,
        9
      ],
      "refPage": 30,
      "loc": "§4.1, Table 2",
      "note": "以反向扩散将噪声分布逐步变换为三维点集。",
      "bibkey": "luo2021diffusion"
    },
    {
      "id": 150,
      "title": "Scalable 3D Captioning with Pretrained Models",
      "alias": "Cap3D",
      "authors": "Tiange Luo, Chris Rockwell, Honglak Lee, Justin Johnson",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 36 (NeurIPS) · pp. 75307–75337",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2023/hash/ee4814f9bce0cae7991d3341bb081b55-Abstract-Datasets_and_Benchmarks.html",
      "doi": "10.52202/075280-3291",
      "sections": [
        3,
        8
      ],
      "pages": [
        7,
        22
      ],
      "refPage": 30,
      "loc": "§8.1, Table 1",
      "note": "采用论文中的描述配对规模，不以当前所有下载分卷合计。",
      "bibkey": "luo2023cap3d"
    },
    {
      "id": 151,
      "title": "Learning to Dress 3D People in Generative Clothing",
      "alias": "CAPE",
      "authors": "Qianli Ma, Jinlong Yang, Anurag Ranjan, Sergi Pujades, Gerard Pons-Moll, Siyu Tang, Michael J. Black",
      "year": "2020",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 6468–6477",
      "link": "https://doi.org/10.1109/cvpr42600.2020.00650",
      "doi": "10.1109/cvpr42600.2020.00650",
      "sections": [
        3,
        5
      ],
      "pages": [
        7,
        13
      ],
      "refPage": 30,
      "loc": "§5.2, Table 1, Table 3",
      "note": "发布页列出 10 名男性和 5 名女性参与者。",
      "bibkey": "ma2020learning"
    },
    {
      "id": 152,
      "title": "AMASS: Archive of Motion Capture As Surface Shapes",
      "alias": "AMASS",
      "authors": "Naureen Mahmood, Nima Ghorbani, Nikolaus F. Troje, Gerard Pons-Moll, Michael Black",
      "year": "2019",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 5441–5450",
      "link": "https://doi.org/10.1109/iccv.2019.00554",
      "doi": "10.1109/iccv.2019.00554",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 30,
      "loc": "Table 1",
      "note": "人体动作序列集合。处理不同来源时需分别核对可用范围。",
      "bibkey": "mahmood2019amass"
    },
    {
      "id": 153,
      "title": "Isaac Gym: High Performance GPU Based Physics Simulation For Robot Learning",
      "alias": "Isaac Gym",
      "authors": "Viktor Makoviychuk, Lukasz Wawrzyniak, Yunrong Guo, Michelle Lu, Kier Storey, Miles Macklin, David Hoeller, Nikita Rudin, Arthur Allshire, Ankur Handa, Gavriel State",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "NeurIPS Datasets and Benchmarks Track · 12 pp.",
      "link": "https://datasets-benchmarks-proceedings.neurips.cc/paper/2021/hash/28dd2c7955ce926456240b2ff0100bde-Abstract-round2.html",
      "doi": "",
      "sections": [
        1,
        8
      ],
      "pages": [
        1,
        22
      ],
      "refPage": 30,
      "loc": "§1, §8.2, §8.3",
      "note": "在 GPU 上同时执行物理仿真和策略训练，面向大规模并行环境。",
      "bibkey": "makoviychuk2021isaacgym"
    },
    {
      "id": 154,
      "title": "VoxNet: A 3D Convolutional Neural Network for real-time object recognition",
      "alias": "VoxNet",
      "authors": "Daniel Maturana, Sebastian Scherer",
      "year": "2015",
      "kind": "Conference paper",
      "venue": "IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS) · pp. 922–928",
      "link": "https://doi.org/10.1109/iros.2015.7353481",
      "doi": "10.1109/iros.2015.7353481",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 30,
      "loc": "§2.1",
      "note": "对三维占用栅格使用有监督的三维卷积网络，原任务是识别。",
      "bibkey": "Maturana2015VoxNet"
    },
    {
      "id": 155,
      "title": "SimNet++: From Real Captures to Physically Interactive Worlds",
      "alias": "SimNet++",
      "authors": "Quan Meng, Snehal Jauhri, Angela Dai",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2612.13621v1",
      "link": "https://arxiv.org/abs/2612.13621v1",
      "doi": "",
      "sections": [
        7
      ],
      "pages": [
        21
      ],
      "refPage": 30,
      "loc": "§7.3",
      "note": "以 1,006 个 ScanNet++ 场景构造可编辑的仿真场景。表 5 按初稿、对齐、对齐和修复的顺序，距离为 1.00、0.82、1.06 厘米，稳定率为 44.8%、41.9%、80.5%。稳定指重力下 10 秒平移小于 5 毫米、旋转至多 0.01 弧度。项目页已列出数据及目标规模，检索日尚未确认下载路径。",
      "bibkey": "meng2026simnetpp"
    },
    {
      "id": 156,
      "title": "Occupancy Networks: Learning 3D Reconstruction in Function Space",
      "alias": "Occupancy Networks",
      "authors": "Lars Mescheder, Michael Oechsle, Michael Niemeyer, Sebastian Nowozin, Andreas Geiger",
      "year": "2019",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 4455–4465",
      "link": "https://doi.org/10.1109/cvpr.2019.00459",
      "doi": "10.1109/cvpr.2019.00459",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 30,
      "loc": "§2.1",
      "note": "通过阈值确定占用边界。法线一致性采用绝对点积，翻转法线也会得到同样分数。",
      "bibkey": "mescheder2019occupancy"
    },
    {
      "id": 157,
      "title": "Web App Changelog",
      "alias": "Meshy 5",
      "authors": "Meshy",
      "year": "2026",
      "kind": "Project or standard",
      "venue": "Meshy 5 release history",
      "link": "https://docs.meshy.ai/en/webapp/changelog",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 30,
      "loc": "Figure 4",
      "note": "对应图中版本的更新日志。",
      "bibkey": "meshy5_2025"
    },
    {
      "id": 158,
      "title": "UVAtlas",
      "alias": "UVAtlas",
      "authors": "Microsoft",
      "year": "2025",
      "kind": "Project or standard",
      "venue": "Software documentation, 29 October 2025. Repository archived 24 April 2026",
      "link": "https://github.com/microsoft/UVAtlas",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 30,
      "loc": "§4.3",
      "note": "等距图集参数化工具。微软仓库于 2026 年 4 月 24 日归档。",
      "bibkey": "MicrosoftUVAtlas2023"
    },
    {
      "id": 159,
      "title": "NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis",
      "alias": "NeRF",
      "authors": "Ben Mildenhall, Pratul P. Srinivasan, Matthew Tancik, Jonathan T. Barron, Ravi Ramamoorthi, Ren Ng",
      "year": "2020",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2020) · pp. 405–421",
      "link": "https://doi.org/10.1007/978-3-030-58452-8_24",
      "doi": "10.1007/978-3-030-58452-8_24",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 30,
      "loc": "§2.1",
      "note": "用空间位置和观看方向预测体密度与颜色，沿相机射线进行体渲染。",
      "bibkey": "mildenhall2021nerf"
    },
    {
      "id": 160,
      "title": "AvatarAnyone: Agentic Reconstruction of Mesh-Based Layered Avatars from YouTube Video",
      "alias": "AvatarAnyone",
      "authors": "Aymen Mir, Peter Wonka, Stefanos Zafeiriou, Rıza Alp Güler",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2611.30777v1",
      "link": "https://arxiv.org/abs/2611.30777v1",
      "doi": "",
      "sections": [
        5
      ],
      "pages": [
        13,
        14
      ],
      "refPage": 30,
      "loc": "§5.2, Table 3",
      "note": "从视频重建独立的身体、衣物及头发网格层，演示换装与仿真。",
      "bibkey": "mir2026avataranyone"
    },
    {
      "id": 161,
      "title": "PartNet: A Large-Scale Benchmark for Fine-Grained and Hierarchical Part-Level 3D Object Understanding",
      "alias": "PartNet",
      "authors": "Kaichun Mo, Shilin Zhu, Angel X. Chang, Li Yi, Subarna Tripathi, Leonidas J. Guibas, Hao Su",
      "year": "2019",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 909–918",
      "link": "https://doi.org/10.1109/cvpr.2019.00100",
      "doi": "10.1109/cvpr.2019.00100",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 30,
      "loc": "Table 1",
      "note": "26,671 个模型分属 24 类，包含 573,585 个部件实例。",
      "bibkey": "mo2019partnet"
    },
    {
      "id": 162,
      "title": "Geometric Deep Learning on Graphs and Manifolds Using Mixture Model CNNs",
      "alias": "Geometric deep learning",
      "authors": "Federico Monti, Davide Boscaini, Jonathan Masci, Emanuele Rodola, Jan Svoboda, Michael M. Bronstein",
      "year": "2017",
      "kind": "Conference paper",
      "venue": "IEEE Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 5425–5434",
      "link": "https://doi.org/10.1109/cvpr.2017.576",
      "doi": "10.1109/cvpr.2017.576",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 31,
      "loc": "§2.1",
      "note": "区分图上的离散邻域和连续曲面上的几何结构，用于解释网格学习的输入。",
      "bibkey": "monti2017geometric"
    },
    {
      "id": 163,
      "title": "Human Gaussian Splatting: Real-Time Rendering of Animatable Avatars",
      "alias": "Human GS",
      "authors": "Arthur Moreau, Jifei Song, Helisa Dhamo, Richard Shaw, Yiren Zhou, Eduardo Pérez-Pellitero",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 788–798",
      "link": "https://doi.org/10.1109/cvpr52733.2024.00081",
      "doi": "10.1109/cvpr52733.2024.00081",
      "sections": [
        5
      ],
      "pages": [
        13,
        14
      ],
      "refPage": 31,
      "loc": "§5.2, Table 3",
      "note": "用多视角视频学习人体高斯，以 SMPL 或 SMPL-X 的形状与姿势参数控制变形。",
      "bibkey": "moreau2024humangs"
    },
    {
      "id": 164,
      "title": "SkinningNet: Two-Stream Graph Convolutional Neural Network for Skinning Prediction of Synthetic Characters",
      "alias": "SkinningNet",
      "authors": "Albert Mosella-Montoro, Javier Ruiz-Hidalgo",
      "year": "2022",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 18572–18581",
      "link": "https://doi.org/10.1109/cvpr52688.2022.01804",
      "doi": "10.1109/cvpr52688.2022.01804",
      "sections": [
        1,
        5
      ],
      "pages": [
        2,
        3,
        16
      ],
      "refPage": 31,
      "loc": "§1, §5.4",
      "note": "以两条图网络分支结合形状和骨架信息，预测网格顶点的蒙皮权重。",
      "bibkey": "mosella2022skinningnet"
    },
    {
      "id": 165,
      "title": "Instant neural graphics primitives with a multiresolution hash encoding",
      "alias": "Instant-NGP",
      "authors": "Thomas Müller, Alex Evans, Christoph Schied, Alexander Keller",
      "year": "2022",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 41(4) · Art. 102 · 15 pp.",
      "link": "https://doi.org/10.1145/3528223.3530127",
      "doi": "10.1145/3528223.3530127",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 31,
      "loc": "§2.1",
      "note": "多个分辨率的哈希表保存局部可训练特征，配合小型神经网络加速场的求值。",
      "bibkey": "muller2022instant"
    },
    {
      "id": 166,
      "title": "VoxCeleb: A Large-Scale Speaker Identification Dataset",
      "alias": "VoxCeleb",
      "authors": "Arsha Nagrani, Joon Son Chung, Andrew Zisserman",
      "year": "2017",
      "kind": "Conference paper",
      "venue": "Interspeech 2017 · pp. 2616–2620",
      "link": "https://doi.org/10.21437/interspeech.2017-950",
      "doi": "10.21437/interspeech.2017-950",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 31,
      "loc": "Table 1",
      "note": "原论文的说话人数。发布页说明原始音频及其定位信息已经撤下，验证清单另列。",
      "bibkey": "nagrani2017voxceleb"
    },
    {
      "id": 167,
      "title": "PolyGen: An Autoregressive Generative Model of 3D Meshes",
      "alias": "PolyGen",
      "authors": "Charlie Nash, Yaroslav Ganin, S. M. Ali Eslami, Peter W. Battaglia",
      "year": "2020",
      "kind": "Conference paper",
      "venue": "International Conference on Machine Learning (ICML) · PMLR 119 · pp. 7220–7229",
      "link": "https://proceedings.mlr.press/v119/nash20a.html",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        10,
        11
      ],
      "refPage": 31,
      "loc": "§4.2",
      "note": "顶点与面的自回归建模。作者名按 PMLR 论文首页补全。",
      "bibkey": "nash2020polygen"
    },
    {
      "id": 168,
      "title": "Point-E: A System for Generating 3D Point Clouds from Complex Prompts",
      "alias": "Point-E",
      "authors": "Alex Nichol, Heewoo Jun, Prafulla Dhariwal, Pamela Mishkin, Mark Chen",
      "year": "2022",
      "kind": "Preprint",
      "venue": "arXiv:2212.08751v1",
      "link": "https://arxiv.org/abs/2212.08751v1",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        8
      ],
      "refPage": 31,
      "loc": "§4.1",
      "note": "文字条件先生成图像，再以图像引导点云扩散，得到三维点集。",
      "bibkey": "nichol2022point"
    },
    {
      "id": 169,
      "title": "Pose2Room: Understanding 3D Scenes from Human Activities",
      "alias": "Pose2Room",
      "authors": "Yinyu Nie, Angela Dai, Xiaoguang Han, Matthias Nießner",
      "year": "2022",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2022) · pp. 425–443",
      "link": "https://doi.org/10.1007/978-3-031-19812-0_25",
      "doi": "10.1007/978-3-031-19812-0_25",
      "sections": [
        1,
        6,
        7
      ],
      "pages": [
        2,
        17,
        18,
        21
      ],
      "refPage": 31,
      "loc": "§1, §6.1, §6.2, §7.3, Table 5",
      "note": "从人体运动轨迹推断与活动有关的物体及其位置，动作提供部分空间证据。",
      "bibkey": "nie2022pose2room"
    },
    {
      "id": 170,
      "title": "Cosmos World Foundation Model Platform for Physical AI",
      "alias": "Cosmos",
      "authors": "NVIDIA",
      "year": "2025",
      "kind": "Technical report",
      "venue": "arXiv:2501.03575v3",
      "link": "https://arxiv.org/abs/2501.03575v3",
      "doi": "",
      "sections": [
        1,
        8
      ],
      "pages": [
        1,
        22
      ],
      "refPage": 31,
      "loc": "§1, §8.3",
      "note": "平台涵盖物理世界的视频表征与条件生成，用于讨论视觉模拟的适用范围。",
      "bibkey": "nvidia2025cosmos"
    },
    {
      "id": 171,
      "title": "STAR: Sparse Trained Articulated Human Body Regressor",
      "alias": "STAR",
      "authors": "Ahmed A. A. Osman, Timo Bolkart, Michael J. Black",
      "year": "2020",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2020) · pp. 598–613",
      "link": "https://doi.org/10.1007/978-3-030-58539-6_36",
      "doi": "10.1007/978-3-030-58539-6_36",
      "sections": [
        5
      ],
      "pages": [
        13
      ],
      "refPage": 31,
      "loc": "Table 3",
      "note": "学习稀疏且局部的关节相关姿态修正，以降低不相邻关节对表面的影响。",
      "bibkey": "osman2020star"
    },
    {
      "id": 172,
      "title": "Disco4D: Disentangled 4D Human Generation and Animation from a Single Image",
      "alias": "Disco4D",
      "authors": "Hui En Pang, Shuai Liu, Zhongang Cai, Lei Yang, Tianwei Zhang, Ziwei Liu",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 26331–26344",
      "link": "https://doi.org/10.1109/cvpr52734.2025.02452",
      "doi": "10.1109/cvpr52734.2025.02452",
      "sections": [
        5
      ],
      "pages": [
        14,
        16
      ],
      "refPage": 31,
      "loc": "§5.2, Figure 5",
      "note": "以 SMPL-X 表示身体结构，并区分附着在人体和衣物上的高斯。",
      "bibkey": "pang2025disco4d"
    },
    {
      "id": 173,
      "title": "DeepSDF: Learning Continuous Signed Distance Functions for Shape Representation",
      "alias": "DeepSDF",
      "authors": "Jeong Joon Park, Peter Florence, Julian Straub, Richard Newcombe, Steven Lovegrove",
      "year": "2019",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 165–174",
      "link": "https://doi.org/10.1109/cvpr.2019.00025",
      "doi": "10.1109/cvpr.2019.00025",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 31,
      "loc": "§2.1",
      "note": "连续有符号距离函数的零水平集表示物体表面，符号区分内外。",
      "bibkey": "park2019deepsdf"
    },
    {
      "id": 174,
      "title": "PhotoShape: Photorealistic Materials for Large-Scale Shape Collections",
      "alias": "PhotoShape",
      "authors": "Keunhong Park, Konstantinos Rematas, Ali Farhadi, Steven M. Seitz",
      "year": "2018",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 37(6) · Art. 192 · 12 pp.",
      "link": "https://doi.org/10.1145/3272127.3275066",
      "doi": "10.1145/3272127.3275066",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 31,
      "loc": "Table 1",
      "note": "按 ShapeNet 来源的椅子输出计，计入可接受结果。另一来源的 475 件单列。",
      "bibkey": "park2018photoshape"
    },
    {
      "id": 175,
      "title": "ATISS: Autoregressive Transformers for Indoor Scene Synthesis",
      "alias": "ATISS",
      "authors": "Despoina Paschalidou, Amlan Kar, Maria Shugrina, Karsten Kreis, Andreas Geiger, Sanja Fidler",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 34 (NeurIPS) · pp. 12013–12026",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2021/hash/64986d86a17424eeac96b08a6d519059-Abstract.html",
      "doi": "",
      "sections": [
        1,
        6
      ],
      "pages": [
        3,
        17
      ],
      "refPage": 31,
      "loc": "§1, §6.1, Table 5",
      "note": "在无序物体集合上自回归地预测后续物体及其布局参数。",
      "bibkey": "paschalidou2021atiss"
    },
    {
      "id": 176,
      "title": "AGORA: Avatars in Geography Optimized for Regression Analysis",
      "alias": "AGORA",
      "authors": "Priyanka Patel, Chun-Hao P. Huang, Joachim Tesch, David T. Hoffmann, Shashank Tripathi, Michael J. Black",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 13463–13473",
      "link": "https://doi.org/10.1109/cvpr46437.2021.01326",
      "doi": "10.1109/cvpr46437.2021.01326",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 31,
      "loc": "Table 1",
      "note": "表中为训练图像量，人物实例数另计。",
      "bibkey": "patel2021agora"
    },
    {
      "id": 177,
      "title": "Expressive Body Capture: 3D Hands, Face, and Body From a Single Image",
      "alias": "SMPL-X",
      "authors": "Georgios Pavlakos, Vasileios Choutas, Nima Ghorbani, Timo Bolkart, Ahmed A. Osman, Dimitrios Tzionas, Michael J. Black",
      "year": "2019",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 10967–10977",
      "link": "https://doi.org/10.1109/cvpr.2019.01123",
      "doi": "10.1109/cvpr.2019.01123",
      "sections": [
        5
      ],
      "pages": [
        12
      ],
      "refPage": 31,
      "loc": "§5.1",
      "note": "SMPL-X 在人体模板上加入可关节驱动的双手和可控脸部表情。",
      "bibkey": "pavlakos2019expressive"
    },
    {
      "id": 178,
      "title": "SceneSmith: Agentic Generation of Simulation-Ready Indoor Scenes",
      "alias": "SceneSmith",
      "authors": "Nicholas Pfaff, Thomas Cohn, Sergey Zakharov, Rick Cory, Russ Tedrake",
      "year": "2026",
      "kind": "Conference paper",
      "venue": "International Conference on Machine Learning (ICML) · PMLR 306 · pp. 98499–98567",
      "link": "https://proceedings.mlr.press/v306/pfaff26a.html",
      "doi": "",
      "sections": [
        6
      ],
      "pages": [
        17,
        19
      ],
      "refPage": 31,
      "loc": "§6.4, Table 5",
      "note": "分层构造室内场景，在 Drake 中测试碰撞和静态平衡。",
      "bibkey": "pfaff2026scenesmith"
    },
    {
      "id": 179,
      "title": "Atlas: Persistent Spatial Memory for Map-Grounded World Generation",
      "alias": "Atlas (Pondaven et al.) / Atlas",
      "authors": "Alexander Pondaven, Jenny Seidenschwarz, Sirish Srinivasan, Philip Torr, Jeffrey Hawke, Fabio Pizzati, Jesse Allardice",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2612.35528v1",
      "link": "https://arxiv.org/abs/2612.35528v1",
      "doi": "",
      "sections": [
        6
      ],
      "pages": [
        17,
        19
      ],
      "refPage": 31,
      "loc": "§6.4, Table 5",
      "note": "同时生成第一视角画面和局部俯视图，用地图单元保存外观信息。",
      "bibkey": "pondaven2026atlas"
    },
    {
      "id": 180,
      "title": "DreamFusion: Text-to-3D using 2D Diffusion",
      "alias": "DreamFusion",
      "authors": "Ben Poole, Ajay Jain, Jonathan T. Barron, Ben Mildenhall",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR) · pp. 31194–31213",
      "link": "https://openreview.net/forum?id=FjNys5c7VyY",
      "doi": "",
      "sections": [
        1,
        4,
        5
      ],
      "pages": [
        1,
        2,
        8,
        9,
        14
      ],
      "refPage": 31,
      "loc": "§1, §4.1, §5.2, Table 2",
      "note": "冻结二维扩散先验，根据渲染视图的分数蒸馏信号优化辐射场。",
      "bibkey": "poole2023dreamfusion"
    },
    {
      "id": 181,
      "title": "Neural Mesh Simplification",
      "alias": "Neural Mesh Simplification",
      "authors": "Rolandos Alexandros Potamias, Stylianos Ploumpis, Stefanos Zafeiriou",
      "year": "2022",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 18562–18571",
      "link": "https://doi.org/10.1109/cvpr52688.2022.01803",
      "doi": "10.1109/cvpr52688.2022.01803",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 31,
      "loc": "§4.2",
      "note": "结合采样顶点、构建候选三角面和面选择来简化网格。",
      "bibkey": "Potamias_2022_CVPR"
    },
    {
      "id": 182,
      "title": "Habitat 3.0: A Co-Habitat for Humans, Avatars, and Robots",
      "alias": "Habitat 3.0",
      "authors": "Xavi Puig, Eric Undersander, Andrew Szot, Mikael Dallaire Cote, Tsung-Yen Yang, Ruslan Partsey, Ruta Desai, Alexander William Clegg, Michal Hlavac, So Yeon Min, Vladimír Vondruš, Theophile Gervet, Vincent-Pierre Berges, John M. Turner, Oleksandr Maksymets, Zsolt Kira, Mrinal Kalakrishnan, Jitendra Malik, Devendra Singh Chaplot, Unnat Jain, Dhruv Batra, Akshara Rai, Roozbeh Mottaghi",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR) · pp. 15306–15336",
      "link": "https://proceedings.iclr.cc/paper_files/paper/2024/hash/430894999584d0bd358611e2ecf00b15-Abstract-Conference.html",
      "doi": "",
      "sections": [
        8
      ],
      "pages": [
        22
      ],
      "refPage": 31,
      "loc": "§8.2, §8.3",
      "note": "家庭环境中的人体与机器人协作由平台和交互任务共同支持。",
      "bibkey": "puig2024habitat3"
    },
    {
      "id": 183,
      "title": "PointNet: Deep Learning on Point Sets for 3D Classification and Segmentation",
      "alias": "PointNet",
      "authors": "Charles R. Qi, Hao Su, Kaichun Mo, Leonidas J. Guibas",
      "year": "2017",
      "kind": "Conference paper",
      "venue": "IEEE Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 77–85",
      "link": "https://doi.org/10.1109/cvpr.2017.16",
      "doi": "10.1109/cvpr.2017.16",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 31,
      "loc": "§2.1",
      "note": "网络直接接收无序点集，利用对称聚合函数消除输入顺序的影响。",
      "bibkey": "qi2017pointnet"
    },
    {
      "id": 184,
      "title": "GaussianAvatars: Photorealistic Head Avatars with Rigged 3D Gaussians",
      "alias": "GaussianAvatars",
      "authors": "Shenhan Qian, Tobias Kirschstein, Liam Schoneveld, Davide Davoli, Simon Giebenhain, Matthias Nießner",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 20299–20309",
      "link": "https://doi.org/10.1109/cvpr52733.2024.01919",
      "doi": "10.1109/cvpr52733.2024.01919",
      "sections": [
        5
      ],
      "pages": [
        14,
        15
      ],
      "refPage": 32,
      "loc": "§5.3, Table 4",
      "note": "给高斯绑定三角面局部坐标系，随 FLAME 网格一起运动，并学习局部偏移。",
      "bibkey": "qian2024gaussianavatars"
    },
    {
      "id": 185,
      "title": "3DGS-Avatar: Animatable Avatars via Deformable 3D Gaussian Splatting",
      "alias": "3DGS-Avatar",
      "authors": "Zhiyin Qian, Shaofei Wang, Marko Mihajlovic, Andreas Geiger, Siyu Tang",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 5020–5030",
      "link": "https://doi.org/10.1109/cvpr52733.2024.00480",
      "doi": "10.1109/cvpr52733.2024.00480",
      "sections": [
        5
      ],
      "pages": [
        13,
        14
      ],
      "refPage": 32,
      "loc": "§5.2, Table 3",
      "note": "从单目视频重建人物，把姿态相关的变形与高斯外观结合。",
      "bibkey": "qian20243dgsavatar"
    },
    {
      "id": 186,
      "title": "Kiln: Asynchronous Flow for Artist Mesh Generation, Editing, and Refinement",
      "alias": "Kiln",
      "authors": "Kaichun Qiao, Longwen Zhang, Qixuan Zhang, Taku Komura, Wenping Wang, Jingyi Yu, Christian Theobalt, Lan Xu, Rui Xu",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2611.37349v1",
      "link": "https://arxiv.org/abs/2611.37349v1",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        9,
        11
      ],
      "refPage": 32,
      "loc": "§4.2, Table 2",
      "note": "局部编辑后检查保留面与再生面能否在预期边界成对接合。106 个任务的比较计量的是边的完整性。",
      "bibkey": "qiao2026kiln"
    },
    {
      "id": 187,
      "title": "ViP-Rig: Visual-Prompted Controllable Rigging",
      "alias": "ViP-Rig",
      "authors": "Zihan Qin, Mingze Sun, Yifan Mao, Jialei Xu, Jingfeng Guo, Changrong Hu, Wenbo Zhao, Junjun Jiang, Xianming Liu",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2607.27982v2",
      "link": "https://arxiv.org/abs/2607.27982v2",
      "doi": "",
      "sections": [
        5
      ],
      "pages": [
        16
      ],
      "refPage": 32,
      "loc": "§5.4",
      "note": "在给定参考骨架与标注提示的条件下比较提示注入方式。Art-XL2.0 蒙皮权重的 ℓ₁ 误差为 0.331 和 0.309。",
      "bibkey": "qin2026viprig"
    },
    {
      "id": 188,
      "title": "RichDreamer: A Generalizable Normal-Depth Diffusion Model for Detail Richness in Text-to-3D",
      "alias": "RichDreamer",
      "authors": "Lingteng Qiu, Guanying Chen, Xiaodong Gu, Qi Zuo, Mutian Xu, Yushuang Wu, Weihao Yuan, Zilong Dong, Liefeng Bo, Xiaoguang Han",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 9914–9925",
      "link": "https://doi.org/10.1109/cvpr52733.2024.00946",
      "doi": "10.1109/cvpr52733.2024.00946",
      "sections": [
        4
      ],
      "pages": [
        8,
        9
      ],
      "refPage": 32,
      "loc": "§4.1, Table 2",
      "note": "以法线和深度的联合先验约束形状，外观建模另设步骤。",
      "bibkey": "qiu2024richdreamer"
    },
    {
      "id": 189,
      "title": "LHM: Large Animatable Human Reconstruction Model for Single Image to 3D in Seconds",
      "alias": "LHM",
      "authors": "Lingteng Qiu, Xiaodong Gu, Peihao Li, Qi Zuo, Weichao Shen, Junfei Zhang, Kejie Qiu, Weihao Yuan, Guanying Chen, Zilong Dong, Liefeng Bo",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 14184–14194",
      "link": "https://doi.org/10.1109/iccv51701.2025.01316",
      "doi": "10.1109/iccv51701.2025.01316",
      "sections": [
        5
      ],
      "pages": [
        12,
        13,
        14,
        16
      ],
      "refPage": 32,
      "loc": "§5, §5.2, Table 3, Figure 5",
      "note": "从单张图像直接预测规范空间的人体高斯，再把它们变换到新姿态。",
      "bibkey": "qiu2025lhm"
    },
    {
      "id": 190,
      "title": "Learning Transferable Visual Models From Natural Language Supervision",
      "alias": "CLIP",
      "authors": "Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, Gretchen Krueger, Ilya Sutskever",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "International Conference on Machine Learning (ICML) · PMLR 139 · pp. 8748–8763",
      "link": "https://proceedings.mlr.press/v139/radford21a",
      "doi": "",
      "sections": [
        7
      ],
      "pages": [
        20
      ],
      "refPage": 32,
      "loc": "§7.1",
      "note": "对比训练把图像和文本映射到可计算相似度的共同空间。",
      "bibkey": "radford2021learning"
    },
    {
      "id": 191,
      "title": "Infinite Photorealistic Worlds Using Procedural Generation",
      "alias": "Infinigen",
      "authors": "Alexander Raistrick, Lahav Lipson, Zeyu Ma, Lingjie Mei, Mingzhe Wang, Yiming Zuo, Karhan Kayan, Hongyu Wen, Beining Han, Yihan Wang, Alejandro Newell, Hei Law, Ankit Goyal, Kaiyu Yang, Jia Deng",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 12630–12641",
      "link": "https://doi.org/10.1109/cvpr52729.2023.01215",
      "doi": "10.1109/cvpr52729.2023.01215",
      "sections": [
        1,
        3,
        6,
        8
      ],
      "pages": [
        1,
        3,
        6,
        7,
        18,
        22
      ],
      "refPage": 32,
      "loc": "§1, §3.3, §6.3, §8.1, Table 1",
      "note": "以程序按需生成场景，生成量没有固定上限。",
      "bibkey": "raistrick2023infinite"
    },
    {
      "id": 192,
      "title": "Infinigen Indoors: Photorealistic Indoor Scenes using Procedural Generation",
      "alias": "Infinigen Indoors",
      "authors": "Alexander Raistrick, Lingjie Mei, Karhan Kayan, David Yan, Yiming Zuo, Beining Han, Hongyu Wen, Meenal Parakh, Stamatis Alexandropoulos, Lahav Lipson, Zeyu Ma, Jia Deng",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 21783–21794",
      "link": "https://doi.org/10.1109/cvpr52733.2024.02058",
      "doi": "10.1109/cvpr52733.2024.02058",
      "sections": [
        1,
        3,
        6,
        8
      ],
      "pages": [
        1,
        6,
        7,
        17,
        18,
        22
      ],
      "refPage": 32,
      "loc": "§1, §3.3, §3.4, §6.1, §6.3, §8.1, Table 1, Table 5",
      "note": "室内程序化生成，通过约束规划布局。",
      "bibkey": "raistrick2024infinigenindoors"
    },
    {
      "id": 193,
      "title": "Habitat-Matterport 3D Dataset (HM3D): 1000 Large-scale 3D Environments for Embodied AI",
      "alias": "HM3D",
      "authors": "Santhosh K. Ramakrishnan, Aaron Gokaslan, Erik Wijmans, Oleksandr Maksymets, Alex Clegg, John Turner, Eric Undersander, Wojciech Galuba, Andrew Westbury, Angel X. Chang, Manolis Savva, Yili Zhao, Dhruv Batra",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "NeurIPS Datasets and Benchmarks Track · 12 pp.",
      "link": "https://datasets-benchmarks-proceedings.neurips.cc/paper/2021/hash/34173cb38f07f89ddbebc2ac9128303f-Abstract-round2.html",
      "doi": "",
      "sections": [
        3
      ],
      "pages": [
        6,
        7
      ],
      "refPage": 32,
      "loc": "§3.3, Table 1",
      "note": "官方页面附研究数据申请入口。",
      "bibkey": "ramakrishnan2021hm3d"
    },
    {
      "id": 194,
      "title": "Generating 3D Faces Using Convolutional Mesh Autoencoders",
      "alias": "CoMA",
      "authors": "Anurag Ranjan, Timo Bolkart, Soubhik Sanyal, Michael J. Black",
      "year": "2018",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2018) · pp. 725–741",
      "link": "https://doi.org/10.1007/978-3-030-01219-9_43",
      "doi": "10.1007/978-3-030-01219-9_43",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 32,
      "loc": "Table 1",
      "note": "12 名参与者共 20,466 个动态表情网格。",
      "bibkey": "ranjan2018coma"
    },
    {
      "id": 195,
      "title": "Common Objects in 3D: Large-Scale Learning and Evaluation of Real-life 3D Category Reconstruction",
      "alias": "CO3D",
      "authors": "Jeremy Reizenstein, Roman Shapovalov, Philipp Henzler, Luca Sbordone, Patrick Labatut, David Novotny",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 10881–10891",
      "link": "https://doi.org/10.1109/iccv48922.2021.01072",
      "doi": "10.1109/iccv48922.2021.01072",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 32,
      "loc": "Table 1",
      "note": "按视频计，区别序列数与视频帧数。",
      "bibkey": "reizenstein2021co3d"
    },
    {
      "id": 196,
      "title": "XCube: Large-Scale 3D Generative Modeling using Sparse Voxel Hierarchies",
      "alias": "XCube",
      "authors": "Xuanchi Ren, Jiahui Huang, Xiaohui Zeng, Ken Museth, Sanja Fidler, Francis Williams",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 4209–4219",
      "link": "https://doi.org/10.1109/cvpr52733.2024.00403",
      "doi": "10.1109/cvpr52733.2024.00403",
      "sections": [
        2,
        4
      ],
      "pages": [
        4,
        9,
        10
      ],
      "refPage": 32,
      "loc": "§2.1, §4.1, Table 2",
      "note": "逐级生成稀疏体素结构和细节，粗层可接受类别或文字提示。",
      "bibkey": "ren2024xcube"
    },
    {
      "id": 197,
      "title": "Scanned 3D People Models",
      "alias": "Renderpeople",
      "authors": "Renderpeople",
      "year": "n.d.",
      "kind": "Project or standard",
      "venue": "Online catalog",
      "link": "https://renderpeople.com/",
      "doi": "",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 32,
      "loc": "Table 1",
      "note": "商品目录随时间增减，统计单位为模型。",
      "bibkey": "renderpeople"
    },
    {
      "id": 198,
      "title": "TEXTure: Text-Guided Texturing of 3D Shapes",
      "alias": "TEXTure",
      "authors": "Elad Richardson, Gal Metzer, Yuval Alaluf, Raja Giryes, Daniel Cohen-Or",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "ACM SIGGRAPH Conference Papers · 11 pp.",
      "link": "https://doi.org/10.1145/3588432.3591503",
      "doi": "10.1145/3588432.3591503",
      "sections": [
        4
      ],
      "pages": [
        12
      ],
      "refPage": 32,
      "loc": "§4.3",
      "note": "在多次视角选择与补绘中逐步更新表面纹理，并区分已覆盖和未覆盖区域。",
      "bibkey": "richardson2023texture"
    },
    {
      "id": 199,
      "title": "OctNet: Learning Deep 3D Representations at High Resolutions",
      "alias": "OctNet",
      "authors": "Gernot Riegler, Ali Osman Ulusoy, Andreas Geiger",
      "year": "2017",
      "kind": "Conference paper",
      "venue": "IEEE Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 6620–6629",
      "link": "https://doi.org/10.1109/cvpr.2017.701",
      "doi": "10.1109/cvpr.2017.701",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 32,
      "loc": "§2.1",
      "note": "结合规则网格和浅层八叉树，针对有几何细节的区域保留更高空间分辨率。",
      "bibkey": "riegler2017octnet"
    },
    {
      "id": 200,
      "title": "Hypersim: A Photorealistic Synthetic Dataset for Holistic Indoor Scene Understanding",
      "alias": "Hypersim",
      "authors": "Mike Roberts, Jason Ramapuram, Anurag Ranjan, Atulit Kumar, Miguel Angel Bautista, Nathan Paczan, Russ Webb, Joshua M. Susskind",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 10892–10902",
      "link": "https://doi.org/10.1109/iccv48922.2021.01073",
      "doi": "10.1109/iccv48922.2021.01073",
      "sections": [
        3
      ],
      "pages": [
        6,
        7
      ],
      "refPage": 32,
      "loc": "§3.3, §3.4, Table 1",
      "note": "按场景计，视图和单独物体数量另计。",
      "bibkey": "roberts2021hypersim"
    },
    {
      "id": 201,
      "title": "PIFu: Pixel-Aligned Implicit Function for High-Resolution Clothed Human Digitization",
      "alias": "PIFu",
      "authors": "Shunsuke Saito, Zeng Huang, Ryota Natsume, Shigeo Morishima, Angjoo Kanazawa, Hao Li",
      "year": "2019",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 2304–2314",
      "link": "https://doi.org/10.1109/iccv.2019.00239",
      "doi": "10.1109/iccv.2019.00239",
      "sections": [
        5
      ],
      "pages": [
        12,
        13
      ],
      "refPage": 32,
      "loc": "§5, §5.2, Table 3",
      "note": "把三维查询点投影到图像，利用对齐特征推断表面与颜色。作者顺序按 CVF 论文首页核对。",
      "bibkey": "saito2019pifu"
    },
    {
      "id": 202,
      "title": "Relightable Gaussian Codec Avatars",
      "alias": "RGCA",
      "authors": "Shunsuke Saito, Gabriel Schwartz, Tomas Simon, Junxuan Li, Giljoo Nam",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 130–141",
      "link": "https://doi.org/10.1109/cvpr52733.2024.00021",
      "doi": "10.1109/cvpr52733.2024.00021",
      "sections": [
        5
      ],
      "pages": [
        14,
        15
      ],
      "refPage": 32,
      "loc": "§5.3, Table 4",
      "note": "使用多视角、多光照采集与粗网格跟踪，建立支持重光照的高斯头像。",
      "bibkey": "saito2024relightable"
    },
    {
      "id": 203,
      "title": "PIFuHD: Multi-Level Pixel-Aligned Implicit Function for High-Resolution 3D Human Digitization",
      "alias": "PIFuHD",
      "authors": "Shunsuke Saito, Tomas Simon, Jason Saragih, Hanbyul Joo",
      "year": "2020",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 81–90",
      "link": "https://doi.org/10.1109/cvpr42600.2020.00016",
      "doi": "10.1109/cvpr42600.2020.00016",
      "sections": [
        5
      ],
      "pages": [
        13
      ],
      "refPage": 32,
      "loc": "§5.2, Table 3",
      "note": "用粗细两个层级的特征兼顾全身轮廓和高分辨率局部表面。",
      "bibkey": "saito2020pifuhd"
    },
    {
      "id": 204,
      "title": "Habitat: A Platform for Embodied AI Research",
      "alias": "Habitat",
      "authors": "Manolis Savva, Abhishek Kadian, Oleksandr Maksymets, Yili Zhao, Erik Wijmans, Bhavana Jain, Julian Straub, Jia Liu, Vladlen Koltun, Jitendra Malik, Devi Parikh, Dhruv Batra",
      "year": "2019",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 9338–9346",
      "link": "https://doi.org/10.1109/iccv.2019.00943",
      "doi": "10.1109/iccv.2019.00943",
      "sections": [
        1,
        8
      ],
      "pages": [
        1,
        22
      ],
      "refPage": 32,
      "loc": "§1, §8.2",
      "note": "分离环境模拟与任务接口，论文以目标点导航为示例。",
      "bibkey": "savva2019habitat"
    },
    {
      "id": 205,
      "title": "SplattingAvatar: Realistic Real-Time Human Avatars With Mesh-Embedded Gaussian Splatting",
      "alias": "SplattingAvatar",
      "authors": "Zhijing Shao, Zhaolong Wang, Zhuang Li, Duotun Wang, Xiangru Lin, Yu Zhang, Mingming Fan, Zeyu Wang",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 1606–1616",
      "link": "https://doi.org/10.1109/cvpr52733.2024.00159",
      "doi": "10.1109/cvpr52733.2024.00159",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 33,
      "loc": "§2.1",
      "note": "将高斯嵌入网格三角面，使显式表面变形带动高斯细节。",
      "bibkey": "shao2024splattingavatar"
    },
    {
      "id": 206,
      "title": "X-Avatar: Expressive Human Avatars",
      "alias": "X-Humans",
      "authors": "Kaiyue Shen, Chen Guo, Manuel Kaufmann, Juan Jose Zarate, Julien Valentin, Jie Song, Otmar Hilliges",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 16911–16921",
      "link": "https://doi.org/10.1109/cvpr52729.2023.01622",
      "doi": "10.1109/cvpr52729.2023.01622",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 33,
      "loc": "Table 1",
      "note": "X-Humans 为 X-Avatar 论文配套数据，按人物数计。",
      "bibkey": "shen2023xavatar"
    },
    {
      "id": 207,
      "title": "Deep Marching Tetrahedra: a Hybrid Representation for High-Resolution 3D Shape Synthesis",
      "alias": "DMTet",
      "authors": "Tianchang Shen, Jun Gao, Kangxue Yin, Ming-Yu Liu, Sanja Fidler",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 34 (NeurIPS) · pp. 6087–6101",
      "link": "https://proceedings.neurips.cc/paper/2021/hash/30a237d18c50f563cba4531f1db44acf-Abstract.html",
      "doi": "",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 33,
      "loc": "§2.1",
      "note": "在可变形四面体格点定义有符号距离，通过可微提取步骤恢复三角网格。",
      "bibkey": "shen2021deep"
    },
    {
      "id": 208,
      "title": "SpaceMesh: A Continuous Representation for Learning Manifold Surface Meshes",
      "alias": "SpaceMesh",
      "authors": "Tianchang Shen, Zhaoshuo Li, Marc Law, Matan Atzmon, Sanja Fidler, James Lucas, Jun Gao, Nicholas Sharp",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "ACM SIGGRAPH Asia Conference Papers · 11 pp.",
      "link": "https://doi.org/10.1145/3680528.3687634",
      "doi": "10.1145/3680528.3687634",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 33,
      "loc": "§4.2",
      "note": "为顶点学习连续的连接编码，再从编码恢复离散的边和面。",
      "bibkey": "shen2024spacemesh"
    },
    {
      "id": 209,
      "title": "Flexible Isosurface Extraction for Gradient-Based Mesh Optimization",
      "alias": "FlexiCubes",
      "authors": "Tianchang Shen, Jacob Munkberg, Jon Hasselgren, Kangxue Yin, Zian Wang, Wenzheng Chen, Zan Gojcic, Sanja Fidler, Nicholas Sharp, Jun Gao",
      "year": "2023",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 42(4) · Art. 37 · 16 pp.",
      "link": "https://doi.org/10.1145/3592430",
      "doi": "10.1145/3592430",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 33,
      "loc": "§2.1",
      "note": "为等值面提取引入局部可调参数，使网格能在下游损失下优化。",
      "bibkey": "shen2023flexicubes"
    },
    {
      "id": 210,
      "title": "MVDream: Multi-view Diffusion for 3D Generation",
      "alias": "MVDream",
      "authors": "Yichun Shi, Peng Wang, Jianglong Ye, Long Mai, Kejie Li, Xiao Yang",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR) · pp. 39838–39859",
      "link": "https://proceedings.iclr.cc/paper_files/paper/2024/hash/adbe936993aa7cf41e45054d8b72f183-Abstract-Conference.html",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        8,
        9
      ],
      "refPage": 33,
      "loc": "§4.1, Table 2",
      "note": "多视角扩散生成共享主体的图像，也能作为文字到三维优化的先验。",
      "bibkey": "shi2023MVDream"
    },
    {
      "id": 211,
      "title": "3D Point Cloud Generative Adversarial Network Based on Tree Structured Graph Convolutions",
      "alias": "Tree-GAN",
      "authors": "Dongwook Shu, Sung Woo Park, Junseok Kwon",
      "year": "2019",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 3858–3867",
      "link": "https://doi.org/10.1109/iccv.2019.00396",
      "doi": "10.1109/iccv.2019.00396",
      "sections": [
        4
      ],
      "pages": [
        8,
        9
      ],
      "refPage": 33,
      "loc": "§4.1, Table 2",
      "note": "用树形图卷积和分支操作将祖先节点的特征传播到更多输出点。",
      "bibkey": "shu20193d"
    },
    {
      "id": 212,
      "title": "MeshGPT: Generating Triangle Meshes with Decoder-Only Transformers",
      "alias": "MeshGPT",
      "authors": "Yawar Siddiqui, Antonio Alliegro, Alexey Artemov, Tatiana Tommasi, Daniele Sirigatti, Vladislav Rosov, Angela Dai, Matthias Nießner",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 19615–19625",
      "link": "https://doi.org/10.1109/cvpr52733.2024.01855",
      "doi": "10.1109/cvpr52733.2024.01855",
      "sections": [
        1,
        4
      ],
      "pages": [
        2,
        3,
        10,
        11
      ],
      "refPage": 33,
      "loc": "§1, §4.2",
      "note": "用图卷积学习局部网格结构的离散词表，自回归生成三角面序列。",
      "bibkey": "siddiqui2024meshgpt"
    },
    {
      "id": 213,
      "title": "Meta 3D AssetGen: Text-to-Mesh Generation with High-Quality Geometry, Texture, and PBR Materials",
      "alias": "Meta 3D AssetGen",
      "authors": "Yawar Siddiqui, Tom Monnier, Filippos Kokkinos, Mahendra Kariya, Yanir Kleiman, Emilien Garreau, Oran Gafni, Natalia Neverova, Andrea Vedaldi, Roman Shapovalov, David Novotny",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 37 (NeurIPS) · pp. 9532–9564",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/123cfe7d8b7702ac97aaf4468fc05fa5-Abstract-Conference.html",
      "doi": "10.52202/079017-0303",
      "sections": [
        4
      ],
      "pages": [
        12
      ],
      "refPage": 33,
      "loc": "§4.3",
      "note": "文本驱动的生成流程输出带有物理渲染材质的网格。",
      "bibkey": "siddiqui2024assetgen"
    },
    {
      "id": 214,
      "title": "3D-GPT: Procedural 3D Modeling with Large Language Models",
      "alias": "3D-GPT",
      "authors": "Chunyi Sun, Junlin Han, Weijian Deng, Xinlong Wang, Zishan Qin, Stephen Gould",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "International Conference on 3D Vision (3DV) · pp. 1253–1263",
      "link": "https://doi.org/10.1109/3dv66043.2025.00119",
      "doi": "10.1109/3dv66043.2025.00119",
      "sections": [
        1,
        6
      ],
      "pages": [
        1,
        3,
        18,
        19
      ],
      "refPage": 33,
      "loc": "§1, §6.2, §6.4",
      "note": "把语言任务拆成可供程序化工具使用的建模指令和参数。",
      "bibkey": "sun20253d"
    },
    {
      "id": 215,
      "title": "Next3D: Generative Neural Texture Rasterization for 3D-Aware Head Avatars",
      "alias": "Next3D",
      "authors": "Jingxiang Sun, Xuan Wang, Lizhen Wang, Xiaoyu Li, Yong Zhang, Hongwen Zhang, Yebin Liu",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 20991–21002",
      "link": "https://doi.org/10.1109/cvpr52729.2023.02011",
      "doi": "10.1109/cvpr52729.2023.02011",
      "sections": [
        5
      ],
      "pages": [
        14,
        15
      ],
      "refPage": 33,
      "loc": "§5.3, Table 4",
      "note": "通过可驱动的 FLAME 粗网格光栅化神经纹理，把表情和姿势传到生成结果。",
      "bibkey": "sun2023next3d"
    },
    {
      "id": 216,
      "title": "LuxAvatar: Real-Time Relightable Head Avatars via Causal Neural Shading of 3D Intrinsic Proxies",
      "alias": "LuxAvatar",
      "authors": "Yipengjing Sun, Chenyang Wang, Boyao Zhou, Jiapeng Zhu, Ka Leong Cheng, Shengping Zhang",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2611.34940v1",
      "link": "https://arxiv.org/abs/2611.34940v1",
      "doi": "",
      "sections": [
        5
      ],
      "pages": [
        14,
        15
      ],
      "refPage": 33,
      "loc": "§5.3, Table 4",
      "note": "以可动高斯代理引导神经着色，输出受光照控制的人像视频。",
      "bibkey": "sun2026luxavatar"
    },
    {
      "id": 217,
      "title": "LGM: Large Multi-view Gaussian Model for High-Resolution 3D Content Creation",
      "alias": "LGM",
      "authors": "Jiaxiang Tang, Zhaoxi Chen, Xiaokang Chen, Tengfei Wang, Gang Zeng, Ziwei Liu",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2024) · pp. 1–18",
      "link": "https://doi.org/10.1007/978-3-031-73235-5_1",
      "doi": "10.1007/978-3-031-73235-5_1",
      "sections": [
        4
      ],
      "pages": [
        9
      ],
      "refPage": 33,
      "loc": "§4.1",
      "note": "利用多视图图像重建一组三维高斯，支持与生成视图的模型组合。",
      "bibkey": "tang2024lgm"
    },
    {
      "id": 218,
      "title": "EdgeRunner: Auto-regressive Auto-encoder for Artistic Mesh Generation",
      "alias": "EdgeRunner",
      "authors": "Jiaxiang Tang, Zhaoshuo Li, Zekun Hao, Xian Liu, Gang Zeng, Ming-Yu Liu, Qinsheng Zhang",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR) · pp. 35913–35934",
      "link": "https://proceedings.iclr.cc/paper_files/paper/2025/hash/58e6c003c9fb3992265005ff6aef1913-Abstract-Conference.html",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 33,
      "loc": "§4.2",
      "note": "压缩网格序列并学习潜在表示，使潜空间扩散可以用于生成。",
      "bibkey": "tang2024edgerunner"
    },
    {
      "id": 219,
      "title": "DiffuScene: Denoising Diffusion Models for Generative Indoor Scene Synthesis",
      "alias": "DiffuScene",
      "authors": "Jiapeng Tang, Yinyu Nie, Lev Markhasin, Angela Dai, Justus Thies, Matthias Nießner",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 20507–20518",
      "link": "https://doi.org/10.1109/cvpr52733.2024.01938",
      "doi": "10.1109/cvpr52733.2024.01938",
      "sections": [
        6
      ],
      "pages": [
        17
      ],
      "refPage": 33,
      "loc": "§6.1, Table 5",
      "note": "对物体集合进行扩散建模以获得布局，再检索具体表面几何。",
      "bibkey": "tang2024diffuscene"
    },
    {
      "id": 220,
      "title": "DreamGaussian: Generative Gaussian Splatting for Efficient 3D Content Creation",
      "alias": "DreamGaussian",
      "authors": "Jiaxiang Tang, Jiawei Ren, Hang Zhou, Ziwei Liu, Gang Zeng",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR) · pp. 33879–33896",
      "link": "https://proceedings.iclr.cc/paper_files/paper/2024/hash/905202e21386913d8eac637c2b50f590-Abstract-Conference.html",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        8
      ],
      "refPage": 33,
      "loc": "§4.1",
      "note": "以三维高斯为优化对象，再进行网格提取和纹理细化。",
      "bibkey": "tang2023dreamgaussian"
    },
    {
      "id": 221,
      "title": "UnrealLLM: Towards Highly Controllable and Interactable 3D Scene Generation by LLM-powered Procedural Content Generation",
      "alias": "UnrealLLM",
      "authors": "Song Tang, Kaiyong Zhao, Lei Wang, Yuliang Li, Xuebo Liu, Junyi Zou, Qiang Wang, Xiaowen Chu",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "Findings of the Association for Computational Linguistics: ACL 2025 · pp. 19417–19435",
      "link": "https://doi.org/10.18653/v1/2025.findings-acl.994",
      "doi": "10.18653/v1/2025.findings-acl.994",
      "sections": [
        1,
        6,
        7
      ],
      "pages": [
        3,
        16,
        17,
        18,
        19,
        20
      ],
      "refPage": 33,
      "loc": "§1, §6, §6.2, §6.4, §7.2, Table 5",
      "note": "用程序化内容生成知识库将语言要求转换为可执行蓝图，再由资产库填充场景。",
      "bibkey": "tang2025unrealllm"
    },
    {
      "id": 222,
      "title": "Recent Advances in 3D Object and Scene Generation: A Survey",
      "alias": "3D object and scene survey",
      "authors": "Xiang Tang, Ruotong Li, Xiaopeng Fan",
      "year": "2026",
      "kind": "Journal article",
      "venue": "ACM Computing Surveys · 44 pp. · Published online 30 October 2026",
      "link": "https://doi.org/10.1145/3843767",
      "doi": "10.1145/3843767",
      "sections": [
        1
      ],
      "pages": [
        2
      ],
      "refPage": 33,
      "loc": "§1",
      "note": "综述对象、场景和三维表示。2026 年 10 月 30 日在线发表，本版使用在线日期。",
      "bibkey": "tang2025recent"
    },
    {
      "id": 223,
      "title": "Octree Generating Networks: Efficient Convolutional Architectures for High-resolution 3D Outputs",
      "alias": "OGN",
      "authors": "Maxim Tatarchenko, Alexey Dosovitskiy, Thomas Brox",
      "year": "2017",
      "kind": "Conference paper",
      "venue": "IEEE International Conference on Computer Vision (ICCV) · pp. 2107–2115",
      "link": "https://doi.org/10.1109/iccv.2017.230",
      "doi": "10.1109/iccv.2017.230",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 33,
      "loc": "§2.1",
      "note": "逐层生成八叉树，只细分仍有空间细节需要表达的节点。",
      "bibkey": "tatarchenko2017octree"
    },
    {
      "id": 224,
      "title": "What Do Single-View 3D Reconstruction Networks Learn?",
      "alias": "F-score",
      "authors": "Maxim Tatarchenko, Stephan R. Richter, René Ranftl, Zhuwen Li, Vladlen Koltun, Thomas Brox",
      "year": "2019",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 3400–3409",
      "link": "https://doi.org/10.1109/cvpr.2019.00352",
      "doi": "10.1109/cvpr.2019.00352",
      "sections": [
        7
      ],
      "pages": [
        20
      ],
      "refPage": 33,
      "loc": "§7.1",
      "note": "在给定距离阈值下以精确率和召回率调和平均评价重建结果。",
      "bibkey": "tatarchenko2019singleview"
    },
    {
      "id": 225,
      "title": "HY-3D-3.1",
      "alias": "Hunyuan3D 3.1",
      "authors": "Tencent Cloud",
      "year": "2026",
      "kind": "Project or standard",
      "venue": "Model service notice, in Chinese",
      "link": "https://cloud.tencent.com/announce/detail/2403",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 33,
      "loc": "Figure 4",
      "note": "对应图中版本，服务方说明，图像为原稿存量结果。",
      "bibkey": "hunyuan3d31_2025"
    },
    {
      "id": 226,
      "title": "TripoSR: Fast 3D Object Reconstruction from a Single Image",
      "alias": "TripoSR",
      "authors": "Dmitry Tochilkin, David Pankratz, Zexiang Liu, Zixuan Huang, Adam Letts, Yangguang Li, Ding Liang, Christian Laforte, Varun Jampani, Yan-Pei Cao",
      "year": "2024",
      "kind": "Technical report",
      "venue": "arXiv:2403.02151v1",
      "link": "https://arxiv.org/abs/2403.02151v1",
      "doi": "",
      "sections": [
        1,
        4
      ],
      "pages": [
        2,
        9
      ],
      "refPage": 33,
      "loc": "§1, §4.1, Table 2",
      "note": "单张图像经编码和三平面解码形成辐射场，再从密度中提取网格。",
      "bibkey": "TripoSR2024"
    },
    {
      "id": 227,
      "title": "Important Notice: Upcoming Deprecation of Legacy Tripo API Models",
      "alias": "Tripo V2.5",
      "authors": "Tripo",
      "year": "2026",
      "kind": "Project or standard",
      "venue": "Version notice for Tripo V2.5",
      "link": "https://developers.tripo3d.ai/en/blog/legacy-model-deprecation",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 34,
      "loc": "Figure 4",
      "note": "对应图中版本的历史说明，不主张当前可用。",
      "bibkey": "tripoV25_2025"
    },
    {
      "id": 228,
      "title": "Diffusion Models Are Real-Time Game Engines",
      "alias": "GameNGen",
      "authors": "Dani Valevski, Yaniv Leviathan, Moab Arar, Shlomi Fruchter",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR) · pp. 73754–73776",
      "link": "https://proceedings.iclr.cc/paper_files/paper/2025/hash/b71ecea210f7159f31e46631fe5c838f-Abstract-Conference.html",
      "doi": "",
      "sections": [
        1,
        7,
        8
      ],
      "pages": [
        1,
        21,
        22
      ],
      "refPage": 34,
      "loc": "§1, §7.3, §8.3",
      "note": "根据历史图像和动作预测游戏下一帧，按交互视频模拟归类。",
      "bibkey": "valevski2025gamengen"
    },
    {
      "id": 229,
      "title": "SV3D: Novel Multi-view Synthesis and 3D Generation from a Single Image Using Latent Video Diffusion",
      "alias": "SV3D",
      "authors": "Vikram Voleti, Chun-Han Yao, Mark Boss, Adam Letts, David Pankratz, Dmitry Tochilkin, Christian Laforte, Robin Rombach, Varun Jampani",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2024) · pp. 439–457",
      "link": "https://doi.org/10.1007/978-3-031-73232-4_25",
      "doi": "10.1007/978-3-031-73232-4_25",
      "sections": [
        4
      ],
      "pages": [
        8,
        9
      ],
      "refPage": 34,
      "loc": "§4.1, Table 2",
      "note": "先从单图生成按相机轨迹环绕物体的视频，另行利用这些视角生成三维结果。",
      "bibkey": "voleti2024sv3d"
    },
    {
      "id": 230,
      "title": "MeGA: Hybrid Mesh-Gaussian Head Avatar for High-Fidelity Rendering and Head Editing",
      "alias": "MeGA",
      "authors": "Cong Wang, Di Kang, Heyi Sun, Shenhan Qian, Zixuan Wang, Linchao Bao, Song-Hai Zhang",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 26274–26284",
      "link": "https://doi.org/10.1109/cvpr52734.2025.02447",
      "doi": "10.1109/cvpr52734.2025.02447",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 34,
      "loc": "§2.1",
      "note": "区分面部网格与高斯表示的毛发，两者承担不同的细节和运动。",
      "bibkey": "wang2025mega"
    },
    {
      "id": 231,
      "title": "OmniFaceRig: Fully Automatic Inner-Mouth-Aware Face Rigging Across Diverse 3D Character Topologies",
      "alias": "OmniFaceRig / Omni-Bench / Omni-Bench v1",
      "authors": "Chao Wang, Guangyao Ma, John Doublestein, Junming Chen, Yiming Lin, Zhaoen Su, Xiaomin Luo, Yushan Yin, Shiyang Cheng, Jie Shen, Doug Roble, Dilin Wang, Yilei Li, Rakesh Ranjan",
      "year": "2026",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 45(6) · Art. 231 · 16 pp.",
      "link": "https://doi.org/10.1145/3842582",
      "doi": "10.1145/3842582",
      "sections": [
        5
      ],
      "pages": [
        14,
        15
      ],
      "refPage": 34,
      "loc": "§5.3, Table 4",
      "note": "通过模板拟合补出口腔及表情形变。Omni-Bench v1 收录经筛选和自动绑定的 1,345 个角色模型。",
      "bibkey": "wang2026omnifacerig"
    },
    {
      "id": 232,
      "title": "iFlame: Interleaving Full and Linear Attention for Efficient Mesh Generation",
      "alias": "iFlame",
      "authors": "Hanxiao Wang, Biao Zhang, Weize Quan, Dong-Ming Yan, Peter Wonka",
      "year": "2025",
      "kind": "Preprint",
      "venue": "arXiv:2503.16653v2",
      "link": "https://arxiv.org/abs/2503.16653v2",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 34,
      "loc": "§4.2",
      "note": "交替使用全注意力与线性注意力，控制长序列网格生成的计算开销。",
      "bibkey": "wang2025iflame"
    },
    {
      "id": 233,
      "title": "LongWM-Bench: Benchmarking Persistent and Navigable Worlds over Long-Horizon Interaction",
      "alias": "LongWM-Bench",
      "authors": "Jiaming Wang, Yufei Chen, Jiangtao Wu, Zhiqi Bai, Ziming Pan, Yanghai Wang, Fangqi Zhu, Chengting Yu, Liangyu Yuan, Qinghe Wang, Jiaxin Xie, Wenbo Su, Zhaoxiang Zhang, Jiaheng Liu",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2611.36088v1",
      "link": "https://arxiv.org/abs/2611.36088v1",
      "doi": "",
      "sections": [
        8
      ],
      "pages": [
        22
      ],
      "refPage": 34,
      "loc": "§8.3",
      "note": "检验持续变化与因果一致性，区分单帧画质与时间演化。",
      "bibkey": "wang2026longwm"
    },
    {
      "id": 234,
      "title": "Pixel2Mesh: Generating 3D Mesh Models from Single RGB Images",
      "alias": "Pixel2Mesh",
      "authors": "Nanyang Wang, Yinda Zhang, Zhuwen Li, Yanwei Fu, Wei Liu, Yu-Gang Jiang",
      "year": "2018",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2018) · pp. 55–71",
      "link": "https://doi.org/10.1007/978-3-030-01252-6_4",
      "doi": "10.1007/978-3-030-01252-6_4",
      "sections": [
        2,
        4
      ],
      "pages": [
        6,
        9
      ],
      "refPage": 34,
      "loc": "§2.2, Table 2",
      "note": "用图卷积和图像特征逐步变形初始椭球网格。",
      "bibkey": "wang2018pixel2mesh"
    },
    {
      "id": 235,
      "title": "NeuS: Learning Neural Implicit Surfaces by Volume Rendering for Multi-view Reconstruction",
      "alias": "NeuS",
      "authors": "Peng Wang, Lingjie Liu, Yuan Liu, Christian Theobalt, Taku Komura, Wenping Wang",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 34 (NeurIPS) · pp. 27171–27183",
      "link": "https://proceedings.neurips.cc/paper/2021/hash/e41e164f7485ec4a28741a2d0ea41c74-Abstract.html",
      "doi": "",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 34,
      "loc": "§2.1",
      "note": "利用多视角图像和体渲染学习有符号距离函数，将零水平集作为表面。",
      "bibkey": "wang2021neus"
    },
    {
      "id": 236,
      "title": "SceneCode: Executable World Programs for Editable Indoor Scenes with Articulated Objects",
      "alias": "SceneCode",
      "authors": "Puyi Wang, Yuhao Wang, Linjie Li, Zhengyuan Yang, Kevin Qinghong Lin, Yangguang Li, Yu Cheng",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2605.19587v1",
      "link": "https://arxiv.org/abs/2605.19587v1",
      "doi": "",
      "sections": [
        6
      ],
      "pages": [
        17,
        18
      ],
      "refPage": 34,
      "loc": "§6.2, Table 5",
      "note": "从房间规划到程序化物体的执行路径，包括关节描述。",
      "bibkey": "wang2026scenecode"
    },
    {
      "id": 237,
      "title": "Function2Scene: 3D Indoor Scene Layout from Functional Specifications",
      "alias": "Function2Scene",
      "authors": "Ruiqi Wang, Qimin Chen, Daniel Ritchie, Angel X. Chang, Manolis Savva, Kai Wang, Hao Zhang",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2605.30819v1",
      "link": "https://arxiv.org/abs/2605.30819v1",
      "doi": "",
      "sections": [
        6
      ],
      "pages": [
        18
      ],
      "refPage": 34,
      "loc": "§6.1",
      "note": "把居住需求具体化成布局约束。",
      "bibkey": "wang2026function"
    },
    {
      "id": 238,
      "title": "RODIN: A Generative Model for Sculpting 3D Digital Avatars Using Diffusion",
      "alias": "RODIN",
      "authors": "Tengfei Wang, Bo Zhang, Ting Zhang, Shuyang Gu, Jianmin Bao, Tadas Baltrusaitis, Jingjing Shen, Dong Chen, Fang Wen, Qifeng Chen, Baining Guo",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 4563–4573",
      "link": "https://doi.org/10.1109/cvpr52729.2023.00443",
      "doi": "10.1109/cvpr52729.2023.00443",
      "sections": [
        5
      ],
      "pages": [
        14,
        15
      ],
      "refPage": 34,
      "loc": "§5.3, Table 4",
      "note": "在三平面表示上进行扩散生成，用图像或文字线索约束头像。",
      "bibkey": "wang2023rodin"
    },
    {
      "id": 239,
      "title": "4D-DRESS: A 4D Dataset of Real-World Human Clothing with Semantic Annotations",
      "alias": "4D-DRESS",
      "authors": "Wenbo Wang, Hsuan-I Ho, Chen Guo, Boxiang Rong, Artur Grigorev, Jie Song, Juan Jose Zarate, Otmar Hilliges",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 550–560",
      "link": "https://doi.org/10.1109/cvpr52733.2024.00059",
      "doi": "10.1109/cvpr52733.2024.00059",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 34,
      "loc": "Table 1",
      "note": "64 套服装对应 520 条人体运动序列。",
      "bibkey": "wang20244ddress"
    },
    {
      "id": 240,
      "title": "EmbodiedGen V2: An Agentic, Simulation-Ready 3D World Engine for Embodied AI",
      "alias": "EmbodiedGen V2",
      "authors": "Xinjie Wang, Liu Liu, Taojun Ding, Andrew Choi, Chaodong Huang, Mengao Zhao, Ziang Li, Jackson Jiang, Chunlei Yu, Shengxiang Liu, Wei Xu, Zhizhong Su",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2607.07459v3",
      "link": "https://arxiv.org/abs/2607.07459v3",
      "doi": "",
      "sections": [
        6
      ],
      "pages": [
        19
      ],
      "refPage": 34,
      "loc": "§6.4",
      "note": "从统一表示转换为多种仿真格式，区分视觉与碰撞几何。",
      "bibkey": "wang2026embodiedgen"
    },
    {
      "id": 241,
      "title": "ProlificDreamer: High-Fidelity and Diverse Text-to-3D Generation with Variational Score Distillation",
      "alias": "ProlificDreamer",
      "authors": "Zhengyi Wang, Cheng Lu, Yikai Wang, Fan Bao, Chongxuan Li, Hang Su, Jun Zhu",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 36 (NeurIPS) · pp. 8406–8441",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2023/hash/1a87980b9853e84dfb295855b425c262-Abstract-Conference.html",
      "doi": "10.52202/075280-0368",
      "sections": [
        1,
        4
      ],
      "pages": [
        1,
        2,
        8,
        9
      ],
      "refPage": 34,
      "loc": "§1, §4.1, Table 2",
      "note": "用粒子近似三维分布，在变分分数蒸馏中更新三维表示。",
      "bibkey": "wang2023prolificdreamer"
    },
    {
      "id": 242,
      "title": "PartUV: Part-Based UV Unwrapping of 3D Meshes",
      "alias": "PartUV",
      "authors": "Zhaoning Wang, Xinyue Wei, Ruoxi Shi, Xiaoshuai Zhang, Hao Su, Minghua Liu",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "ACM SIGGRAPH Asia Conference Papers · 12 pp.",
      "link": "https://doi.org/10.1145/3757377.3763843",
      "doi": "10.1145/3757377.3763843",
      "sections": [
        4,
        7
      ],
      "pages": [
        11,
        20
      ],
      "refPage": 34,
      "loc": "§4.3, §7.2",
      "note": "在网格上以语义部件和几何细分控制展开畸变，输入为网格。",
      "bibkey": "wang2025partuv"
    },
    {
      "id": 243,
      "title": "ExecWorld: Sim-Ready World Modeling from Embodied Videos via Task-Execution Feedback",
      "alias": "ExecWorld",
      "authors": "Zikai Wang, Zhilu Zhang, Zhixiong Ma, Hongzhi Zhang, Hui Li, Wangmeng Zuo",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2612.31059v1",
      "link": "https://arxiv.org/abs/2612.31059v1",
      "doi": "",
      "sections": [
        6
      ],
      "pages": [
        20
      ],
      "refPage": 34,
      "loc": "§6.4",
      "note": "在 Video2World 上，构建率为 100%，操纵成功率为 58.8%。均按任务类别取平均，执行反馈同时用于修改场景与策略。",
      "bibkey": "wang2026execworld"
    },
    {
      "id": 244,
      "title": "PBR3DGen: A VLM-Guided Mesh Generation with High-Quality PBR Texture",
      "alias": "PBR3DGen",
      "authors": "Xiaokang Wei, Bowen Zhang, Xianghui Yang, Yuxuan Wang, Chunchao Guo, Xi Zhao, Yan Luximon",
      "year": "2026",
      "kind": "Conference paper",
      "venue": "Proceedings of the AAAI Conference on Artificial Intelligence 40(13) · pp. 10575–10583",
      "link": "https://doi.org/10.1609/aaai.v40i13.38030",
      "doi": "10.1609/aaai.v40i13.38030",
      "sections": [
        4
      ],
      "pages": [
        12
      ],
      "refPage": 34,
      "loc": "§4.3",
      "note": "由视觉语言模型引导多视角材质估计。出版年采用 AAAI 2026。",
      "bibkey": "wei2025pbr3dgenvlmguidedmeshgeneration"
    },
    {
      "id": 245,
      "title": "PivotMesh: Generic 3D Mesh Generation via Pivot Vertices Guidance",
      "alias": "PivotMesh",
      "authors": "Haohan Weng, Yikai Wang, Tong Zhang, C. L. Philip Chen, Jun Zhu",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR) · pp. 46180–46199",
      "link": "https://proceedings.iclr.cc/paper_files/paper/2025/hash/72153267883fbcafdb6e4662382696c5-Abstract-Conference.html",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 34,
      "loc": "§4.2",
      "note": "用一组枢轴顶点提供粗粒度几何引导，再生成具体网格。",
      "bibkey": "weng2024pivotmesh"
    },
    {
      "id": 246,
      "title": "Scaling Mesh Generation via Compressive Tokenization",
      "alias": "BPT",
      "authors": "Haohan Weng, Zibo Zhao, Biwen Lei, Xianghui Yang, Jian Liu, Zeqiang Lai, Zhuo Chen, Yuhong Liu, Jie Jiang, Chunchao Guo, Tong Zhang, Shenghua Gao, C. L. Philip Chen",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 11093–11103",
      "link": "https://doi.org/10.1109/cvpr52734.2025.01036",
      "doi": "10.1109/cvpr52734.2025.01036",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 34,
      "loc": "§4.2",
      "note": "通过空间分块与面片组织压缩网格序列，以降低长序列建模成本。",
      "bibkey": "weng2025scaling"
    },
    {
      "id": 247,
      "title": "Feedforward 3D Editing Learns from Semantic-Part Transformation",
      "alias": "Pxform / PartFlow",
      "authors": "Jiawei Weng, Saining Zhang, Zhenxin Diao, Peishuo Li, Henghaofan Zhang, Junhao Chen, Hao Zhao",
      "year": "2026",
      "kind": "Conference paper",
      "venue": "ACM SIGGRAPH Asia Conference Papers · 12 pp.",
      "link": "https://doi.org/10.1145/3829340.3842270",
      "doi": "10.1145/3829340.3842270",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 34,
      "loc": "§4.1",
      "note": "用语义部件记录修改前后对应关系，训练时用掩码约束其余区域，推理时无需输入掩码。",
      "bibkey": "weng2026partflow"
    },
    {
      "id": 248,
      "title": "Learning a Probabilistic Latent Space of Object Shapes via 3D Generative-Adversarial Modeling",
      "alias": "3D-GAN",
      "authors": "Jiajun Wu, Chengkai Zhang, Tianfan Xue, William T. Freeman, Joshua B. Tenenbaum",
      "year": "2016",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 29 (NeurIPS) · 9 pp.",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2016/hash/44f683a84163b3523afe57c2e008bc8c-Abstract.html",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        8,
        9
      ],
      "refPage": 34,
      "loc": "§4.1, Table 2",
      "note": "三维卷积生成器从噪声合成物体体素，判别器提供对抗训练信号。",
      "bibkey": "wu2016learning"
    },
    {
      "id": 249,
      "title": "OmniObject3D: Large-Vocabulary 3D Object Dataset for Realistic Perception, Reconstruction and Generation",
      "alias": "OmniObject3D",
      "authors": "Tong Wu, Jiarui Zhang, Xiao Fu, Yuxin Wang, Jiawei Ren, Liang Pan, Wayne Wu, Lei Yang, Jiaqi Wang, Chen Qian, Dahua Lin, Ziwei Liu",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 803–814",
      "link": "https://doi.org/10.1109/cvpr52729.2023.00084",
      "doi": "10.1109/cvpr52729.2023.00084",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 35,
      "loc": "Table 1",
      "note": "官方仓库给出平台注册和下载路径。",
      "bibkey": "wu2023omniobject3d"
    },
    {
      "id": 250,
      "title": "3D ShapeNets: A deep representation for volumetric shapes",
      "alias": "ModelNet",
      "authors": "Zhirong Wu, Shuran Song, Aditya Khosla, Fisher Yu, Linguang Zhang, Xiaoou Tang, Jianxiong Xiao",
      "year": "2015",
      "kind": "Conference paper",
      "venue": "IEEE Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 1912–1920",
      "link": "https://doi.org/10.1109/cvpr.2015.7298801",
      "doi": "10.1109/cvpr.2015.7298801",
      "sections": [
        2,
        3
      ],
      "pages": [
        4,
        6,
        7
      ],
      "refPage": 35,
      "loc": "§2.1, §3.1, Table 1",
      "note": "论文第 5 节有 151,128 个模型、660 类。表 1 采用项目目录的 127,915 个、662 类，约 12.8 万件。",
      "bibkey": "wu2015modelnet"
    },
    {
      "id": 251,
      "title": "Taming TRELLIS.2: Topology-Aware Online Post-Training for 3D Mesh Generation",
      "alias": "TopoFT",
      "authors": "Zheng Xia, Manyi Li, Zichen Zhong, Yongshun Gong, Haoliang Sun",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2612.36843v2",
      "link": "https://arxiv.org/abs/2612.36843v2",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 35,
      "loc": "§4.2",
      "note": "在 OmniObject3D 上用 QEM 简化到原面数的至多 10%，将失败样本纳入分母时，TRELLIS.2 和 TopoFT 的达标率分别为 52.66% 和 99.30%。",
      "bibkey": "xia2026topoft"
    },
    {
      "id": 252,
      "title": "SAPIEN: A SimulAted Part-Based Interactive ENvironment",
      "alias": "SAPIEN / PartNet-Mobility / PartNet-Mob.",
      "authors": "Fanbo Xiang, Yuzhe Qin, Kaichun Mo, Yikuan Xia, Hao Zhu, Fangchen Liu, Minghua Liu, Hanxiao Jiang, Yifu Yuan, He Wang, Li Yi, Angel X. Chang, Leonidas J. Guibas, Hao Su",
      "year": "2020",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 11094–11104",
      "link": "https://doi.org/10.1109/cvpr42600.2020.01111",
      "doi": "10.1109/cvpr42600.2020.01111",
      "sections": [
        3
      ],
      "pages": [
        6,
        7
      ],
      "refPage": 35,
      "loc": "§3.1, Table 1",
      "note": "SAPIEN 论文报告 PartNet-Mobility 含 46 类、2,346 个可动物体。",
      "bibkey": "xiang2020sapien"
    },
    {
      "id": 253,
      "title": "Native and Compact Structured Latents for 3D Generation",
      "alias": "TRELLIS.2",
      "authors": "Jianfeng Xiang, Xiaoxue Chen, Sicheng Xu, Ruicheng Wang, Zelong Lv, Yu Deng, Hongyuan Zhu, Yue Dong, Hao Zhao, Nicholas Jing Yuan, Jiaolong Yang",
      "year": "2026",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 14356–14366",
      "link": "https://doi.org/10.1109/cvpr54509.2026.01347",
      "doi": "10.1109/cvpr54509.2026.01347",
      "sections": [
        1,
        2,
        4,
        7
      ],
      "pages": [
        2,
        4,
        9,
        10,
        21
      ],
      "refPage": 35,
      "loc": "§1, §2.1, §4.1, §7.3, Table 2, Figure 4",
      "note": "O-Voxel 编码形状和表面属性，配合稀疏压缩和流模型进行生成。",
      "bibkey": "xiang2025trellis2"
    },
    {
      "id": 254,
      "title": "FlashAvatar: High-Fidelity Head Avatar with Efficient Gaussian Embedding",
      "alias": "FlashAvatar",
      "authors": "Jun Xiang, Xuan Gao, Yudong Guo, Juyong Zhang",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 1802–1812",
      "link": "https://doi.org/10.1109/cvpr52733.2024.00177",
      "doi": "10.1109/cvpr52733.2024.00177",
      "sections": [
        5
      ],
      "pages": [
        14,
        15
      ],
      "refPage": 35,
      "loc": "§5.3, Table 4",
      "note": "在 UV 空间采样并维护规范高斯，再按表情和姿态移动。",
      "bibkey": "xiang2024flashavatar"
    },
    {
      "id": 255,
      "title": "Structured 3D Latents for Scalable and Versatile 3D Generation",
      "alias": "TRELLIS",
      "authors": "Jianfeng Xiang, Zelong Lv, Sicheng Xu, Yu Deng, Ruicheng Wang, Bowen Zhang, Dong Chen, Xin Tong, Jiaolong Yang",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 21469–21480",
      "link": "https://doi.org/10.1109/cvpr52734.2025.02000",
      "doi": "10.1109/cvpr52734.2025.02000",
      "sections": [
        1,
        2,
        4,
        7
      ],
      "pages": [
        2,
        4,
        9,
        10,
        21
      ],
      "refPage": 35,
      "loc": "§1, §2.1, §4.1, §7.3, Table 2",
      "note": "同一套结构化潜变量可以分别解码到辐射场、高斯或网格等表示。",
      "bibkey": "xiang2025structured"
    },
    {
      "id": 256,
      "title": "Code2Object: Benchmarking and Harnessing Agentic 3D Code Generation",
      "alias": "Code2Object-Bench",
      "authors": "Qinfeng Xiao, Chenhan Jiang, Wenyi Li, Xinyuan Zhang, Bo Yang, Kit-lun Yick, Yirui Guan, Lifu Wang, Xiaoxue Chen, Song Tang, Jiaxin Lin, Rui Chen",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2612.39734v1",
      "link": "https://arxiv.org/abs/2612.39734v1",
      "doi": "",
      "sections": [
        7
      ],
      "pages": [
        20
      ],
      "refPage": 35,
      "loc": "§7.2",
      "note": "原论文的单视图评测覆盖 368 件资产。智能体另有文字描述，直接生成器仅输入图像。边流布线分别评原生多边形与导出三角面。图 9 的印花或木纹浮雕现象来自多视图任务。",
      "bibkey": "xiao2026code2object"
    },
    {
      "id": 257,
      "title": "CityDreamer: Compositional Generative Model of Unbounded 3D Cities",
      "alias": "CityDreamer",
      "authors": "Haozhe Xie, Zhaoxi Chen, Fangzhou Hong, Ziwei Liu",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 9666–9675",
      "link": "https://doi.org/10.1109/cvpr52733.2024.00923",
      "doi": "10.1109/cvpr52733.2024.00923",
      "sections": [
        6
      ],
      "pages": [
        19
      ],
      "refPage": 35,
      "loc": "§6.3",
      "note": "将道路和植被等背景与独立建筑分开生成和组合。",
      "bibkey": "xie2024citydreamer"
    },
    {
      "id": 258,
      "title": "3D Scene Generation: A Survey",
      "alias": "3D scene survey",
      "authors": "Haozhe Xie, Beichen Wen, Zhaoxi Chen, Fangzhou Hong, Ziwei Liu",
      "year": "2026",
      "kind": "Journal article",
      "venue": "International Journal of Computer Vision 134(9) · Art. 418",
      "link": "https://doi.org/10.1007/s11263-026-02999-6",
      "doi": "10.1007/s11263-026-02999-6",
      "sections": [
        1
      ],
      "pages": [
        2
      ],
      "refPage": 35,
      "loc": "§1",
      "note": "按表示、生成方法、数据集和评价梳理三维场景相关研究。",
      "bibkey": "wen20253d"
    },
    {
      "id": 259,
      "title": "VFHQ: A High-Quality Dataset and Benchmark for Video Face Super-Resolution",
      "alias": "VFHQ",
      "authors": "Liangbin Xie, Xintao Wang, Honglun Zhang, Chao Dong, Ying Shan",
      "year": "2022",
      "kind": "Workshop paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition Workshops (CVPRW) · pp. 656–665",
      "link": "https://doi.org/10.1109/cvprw56347.2022.00081",
      "doi": "10.1109/cvprw56347.2022.00081",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 35,
      "loc": "Table 1",
      "note": "按视频片段计。",
      "bibkey": "xie2022vfhq"
    },
    {
      "id": 260,
      "title": "TOPOS: High-Fidelity and Efficient Industry-Grade 3D Head Generation",
      "alias": "TOPOS",
      "authors": "Bojun Xiong, Zoubin Bi, Xinghui Peng, Yunmu Wang, Junchen Deng, Jun Liang, Jing Li, Bowen Cai, Huan Fu",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2605.14594v1",
      "link": "https://arxiv.org/abs/2605.14594v1",
      "doi": "",
      "sections": [
        5
      ],
      "pages": [
        14,
        15
      ],
      "refPage": 35,
      "loc": "§5.3, Table 4",
      "note": "输入单图，在固定拓扑上解码头部几何和 UV 外观。",
      "bibkey": "xiong2026topos"
    },
    {
      "id": 261,
      "title": "Get3DHuman: Lifting StyleGAN-Human into a 3D Generative Model using Pixel-aligned Reconstruction Priors",
      "alias": "Get3DHuman",
      "authors": "Zhangyang Xiong, Di Kang, Derong Jin, Weikai Chen, Linchao Bao, Shuguang Cui, Xiaoguang Han",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 9253–9263",
      "link": "https://doi.org/10.1109/iccv51070.2023.00852",
      "doi": "10.1109/iccv51070.2023.00852",
      "sections": [
        5
      ],
      "pages": [
        13
      ],
      "refPage": 35,
      "loc": "§5.2, Table 3",
      "note": "以专门的先验网络连接 StyleGAN-Human 与三维生成空间，并区分几何和纹理。",
      "bibkey": "xiong2023get3dhuman"
    },
    {
      "id": 262,
      "title": "ECON: Explicit Clothed humans Optimized via Normal integration",
      "alias": "ECON",
      "authors": "Yuliang Xiu, Jinlong Yang, Xu Cao, Dimitrios Tzionas, Michael J. Black",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 512–523",
      "link": "https://doi.org/10.1109/cvpr52729.2023.00057",
      "doi": "10.1109/cvpr52729.2023.00057",
      "sections": [
        5
      ],
      "pages": [
        13
      ],
      "refPage": 35,
      "loc": "§5.2, Table 3",
      "note": "将正反面法线积分为表面，结合人体形状补全缺失区域。",
      "bibkey": "xiu2023econ"
    },
    {
      "id": 263,
      "title": "ICON: Implicit Clothed humans Obtained from Normals",
      "alias": "ICON",
      "authors": "Yuliang Xiu, Jinlong Yang, Dimitrios Tzionas, Michael J. Black",
      "year": "2022",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 13286–13296",
      "link": "https://doi.org/10.1109/cvpr52688.2022.01294",
      "doi": "10.1109/cvpr52688.2022.01294",
      "sections": [
        5
      ],
      "pages": [
        13
      ],
      "refPage": 35,
      "loc": "§5.2, Table 3",
      "note": "用人体先验和局部法线特征估计穿衣人体的隐式表面。",
      "bibkey": "xiu2022icon"
    },
    {
      "id": 264,
      "title": "SeamCrafter: Enhancing Mesh Seam Generation for Artist UV Unwrapping via Reinforcement Learning",
      "alias": "SeamCrafter",
      "authors": "Duoteng Xu, Yuguang Chen, Jing Li, Xinhai Liu, Xueqi Ma, Zhuo Chen, Dongyu Zhang, Chunchao Guo",
      "year": "2025",
      "kind": "Preprint",
      "venue": "arXiv:2509.20725v2",
      "link": "https://arxiv.org/abs/2509.20725v2",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 35,
      "loc": "§4.3",
      "note": "先生成网格接缝，再基于质量评估构造偏好样本，优化接缝生成。",
      "bibkey": "xu2025seamcrafter"
    },
    {
      "id": 265,
      "title": "OmniAvatar: Geometry-Guided Controllable 3D Head Synthesis",
      "alias": "OmniAvatar",
      "authors": "Hongyi Xu, Guoxian Song, Zihang Jiang, Jianfeng Zhang, Yichun Shi, Jing Liu, Wanchun Ma, Jiashi Feng, Linjie Luo",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 12814–12824",
      "link": "https://doi.org/10.1109/cvpr52729.2023.01232",
      "doi": "10.1109/cvpr52729.2023.01232",
      "sections": [
        5
      ],
      "pages": [
        12
      ],
      "refPage": 35,
      "loc": "§5",
      "note": "Xu 等人提出几何引导的头部生成方法，与 Gan 等人的同名音频驱动模型分列。",
      "bibkey": "xu2023omniavatar"
    },
    {
      "id": 266,
      "title": "InstantMesh: Efficient 3D Mesh Generation from a Single Image with Sparse-view Large Reconstruction Models",
      "alias": "InstantMesh",
      "authors": "Jiale Xu, Weihao Cheng, Yiming Gao, Xintao Wang, Shenghua Gao, Ying Shan",
      "year": "2024",
      "kind": "Technical report",
      "venue": "arXiv:2404.07191v2",
      "link": "https://arxiv.org/abs/2404.07191v2",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        9,
        10
      ],
      "refPage": 35,
      "loc": "§4.1, Table 2, Figure 4",
      "note": "先生成多视角图像，再由稀疏视图重建模型和 FlexiCubes 输出网格。",
      "bibkey": "xu2024instantmesh"
    },
    {
      "id": 267,
      "title": "RigNet: Neural Rigging for Articulated Characters",
      "alias": "RigNet",
      "authors": "Zhan Xu, Yang Zhou, Evangelos Kalogerakis, Chris Landreth, Karan Singh",
      "year": "2020",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 39(4) · Art. 58 · 14 pp.",
      "link": "https://doi.org/10.1145/3386569.3392379",
      "doi": "10.1145/3386569.3392379",
      "sections": [
        1,
        5,
        7,
        8
      ],
      "pages": [
        2,
        3,
        16,
        20,
        22
      ],
      "refPage": 35,
      "loc": "§1, §5.4, §7.2, §8.1",
      "note": "将关节预测、骨架连接和蒙皮权重估计连成自动绑定流程。",
      "bibkey": "xu2020rignet"
    },
    {
      "id": 268,
      "title": "RealMobility-117K: A Realistic Articulated Object Dataset via Aligning Video Motion with 3D Generation",
      "alias": "RealMobility-117K / RealMobility",
      "authors": "Puxin Yan, Hui-Ze Tan, Yuanzheng Zhao, Liu Liu, Hongyi Chen, Badi Li, Ruicheng Zhang, Sicheng Yu, Zhizhong Su, Wei Sui, Yi Ma, Yuan Liu, Yizhou Yu, Shenghua Gao",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2611.41540v1",
      "link": "https://arxiv.org/abs/2611.41540v1",
      "doi": "",
      "sections": [
        3
      ],
      "pages": [
        6,
        7
      ],
      "refPage": 35,
      "loc": "§3.1, Table 1",
      "note": "117,130 个可动物体，人工审核结构，另估计物理属性。117,130 个可动物体，89 类。",
      "bibkey": "yan2026realmobility"
    },
    {
      "id": 269,
      "title": "χ-Part: High Fidelity and Structure Coherent Shape Decomposition and Completion",
      "alias": "X-Part",
      "authors": "Xinhao Yan, Jiachen Xu, Yang Li, Changfeng Ma, Yunhan Yang, Chunshi Wang, Zibo Zhao, Zeqiang Lai, Yunfei Zhao, Zhuo Chen, Chunchao Guo",
      "year": "2026",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · 10 pp.",
      "link": "https://doi.org/10.1109/cvpr54509.2026.02525",
      "doi": "10.1109/cvpr54509.2026.02525",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 35,
      "loc": "§4.1",
      "note": "用包围盒提示等条件控制三维形状的语义分解与部件编辑。",
      "bibkey": "yan2025x"
    },
    {
      "id": 270,
      "title": "PointFlow: 3D Point Cloud Generation With Continuous Normalizing Flows",
      "alias": "PointFlow",
      "authors": "Guandao Yang, Xun Huang, Zekun Hao, Ming-Yu Liu, Serge Belongie, Bharath Hariharan",
      "year": "2019",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 4540–4549",
      "link": "https://doi.org/10.1109/iccv.2019.00464",
      "doi": "10.1109/iccv.2019.00464",
      "sections": [
        7
      ],
      "pages": [
        20
      ],
      "refPage": 35,
      "loc": "§7.1",
      "note": "用留一最近邻分类检验生成与参考样本在特定距离下的可分性。论文还报告 MMD 和覆盖率。",
      "bibkey": "yang2019pointflow"
    },
    {
      "id": 271,
      "title": "Fast3R: Towards 3D Reconstruction of 1000+ Images in One Forward Pass",
      "alias": "Fast3R",
      "authors": "Jianing Yang, Alexander Sax, Kevin J. Liang, Mikael Henaff, Hao Tang, Ang Cao, Joyce Chai, Franziska Meier, Matt Feiszli",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 21924–21935",
      "link": "https://doi.org/10.1109/cvpr52734.2025.02042",
      "doi": "10.1109/cvpr52734.2025.02042",
      "sections": [
        4
      ],
      "pages": [
        9
      ],
      "refPage": 36,
      "loc": "Table 2",
      "note": "联合估计多张图像的点图，全局输出使用第一张图像定义的坐标系。",
      "bibkey": "yang2025fast3r"
    },
    {
      "id": 272,
      "title": "Learning Interactive Real-World Simulators",
      "alias": "UniSim",
      "authors": "Sherry Yang, Yilun Du, Kamyar Ghasemipour, Jonathan Tompson, Leslie Kaelbling, Dale Schuurmans, Pieter Abbeel",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR) · pp. 45210–45234",
      "link": "https://proceedings.iclr.cc/paper_files/paper/2024/hash/c4d66eae503694424123b93ac0fbaf17-Abstract-Conference.html",
      "doi": "",
      "sections": [
        8
      ],
      "pages": [
        22
      ],
      "refPage": 36,
      "loc": "§8.3",
      "note": "给定动作生成后续视觉观测，讨论人、机器人和其他智能体的交互模拟。",
      "bibkey": "yang2024unisim"
    },
    {
      "id": 273,
      "title": "LayerPano3D: Layered 3D Panorama for Hyper-Immersive Scene Generation",
      "alias": "LayerPano3D",
      "authors": "Shuai Yang, Jing Tan, Mengchen Zhang, Tong Wu, Gordon Wetzstein, Ziwei Liu, Dahua Lin",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "ACM SIGGRAPH Conference Papers · 10 pp.",
      "link": "https://doi.org/10.1145/3721238.3730643",
      "doi": "10.1145/3721238.3730643",
      "sections": [
        6
      ],
      "pages": [
        17,
        19
      ],
      "refPage": 36,
      "loc": "§6.3, Table 5",
      "note": "用分层全景组织遮挡关系，继而优化可移动视点的三维高斯场景。",
      "bibkey": "shuaiyang2025layerpano3d"
    },
    {
      "id": 274,
      "title": "HoloPart: Generative 3D Part Amodal Segmentation",
      "alias": "HoloPart",
      "authors": "Yunhan Yang, Yuanchen Guo, Yukun Huang, Zi-Xin Zou, Zhipeng Yu, Yangguang Li, Yanpei Cao, Xihui Liu",
      "year": "2026",
      "kind": "Conference paper",
      "venue": "International Conference on Learning Representations (ICLR) · pp. 52657–52678",
      "link": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/56280ad5fb53967fd55e4ba1b1cfc418-Abstract-Conference.html",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 36,
      "loc": "§4.1",
      "note": "将遮挡和缺失的区域纳入部件补全，使部件移开后仍有完整的几何。",
      "bibkey": "yang2025holopart"
    },
    {
      "id": 275,
      "title": "SAMPart3D: Segment Any Part in 3D Objects",
      "alias": "SAMPart3D",
      "authors": "Yunhan Yang, Yukun Huang, Yuan-Chen Guo, Liangjun Lu, Xiaoyang Wu, Edmund Y. Lam, Yan-Pei Cao, Xihui Liu",
      "year": "2024",
      "kind": "Preprint",
      "venue": "arXiv:2411.07184v2",
      "link": "https://arxiv.org/abs/2411.07184v2",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        10
      ],
      "refPage": 36,
      "loc": "§4.1",
      "note": "对同一物体提供不同粒度的部件分割，无需预先指定完整的语义类别集。",
      "bibkey": "yang2024sampart3d"
    },
    {
      "id": 276,
      "title": "PhyScene: Physically Interactable 3D Scene Synthesis for Embodied AI",
      "alias": "PhyScene",
      "authors": "Yandan Yang, Baoxiong Jia, Peiyuan Zhi, Siyuan Huang",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 16262–16272",
      "link": "https://doi.org/10.1109/cvpr52733.2024.01539",
      "doi": "10.1109/cvpr52733.2024.01539",
      "sections": [
        1,
        6,
        7,
        8
      ],
      "pages": [
        2,
        3,
        17,
        18,
        19,
        21,
        22
      ],
      "refPage": 36,
      "loc": "§1, §6.1, §6.2, §6.4, §7.3, §8.2, Table 5",
      "note": "在布局生成过程中引入物理和交互约束，考察物体放置及其可用空间。",
      "bibkey": "yang2024physcene"
    },
    {
      "id": 277,
      "title": "LLplace: Embodied 3D Indoor Layout Synthesis Framework with Large Language Model",
      "alias": "LLplace",
      "authors": "Yixuan Yang, Junru Lu, Zixiang Zhao, Zhen Luo, Wanxi Dong, Victor Sanchez, Feng Zheng",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS) · pp. 20685–20691",
      "link": "https://doi.org/10.1109/iros60139.2025.11246995",
      "doi": "10.1109/iros60139.2025.11246995",
      "sections": [
        6
      ],
      "pages": [
        17
      ],
      "refPage": 36,
      "loc": "§6.1",
      "note": "用针对室内布局训练的语言模型生成并修改物体及其空间配置。",
      "bibkey": "yang2024llplace"
    },
    {
      "id": 278,
      "title": "Holodeck: Language Guided Generation of 3D Embodied AI Environments",
      "alias": "Holodeck",
      "authors": "Yue Yang, Fan-Yun Sun, Luca Weihs, Eli VanderBilt, Alvaro Herrasti, Winson Han, Jiajun Wu, Nick Haber, Ranjay Krishna, Lingjie Liu, Chris Callison-Burch, Mark Yatskar, Aniruddha Kembhavi, Christopher Clark",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 16277–16287",
      "link": "https://doi.org/10.1109/cvpr52733.2024.01536",
      "doi": "10.1109/cvpr52733.2024.01536",
      "sections": [
        1,
        6,
        7,
        8
      ],
      "pages": [
        1,
        3,
        16,
        17,
        18,
        19,
        20,
        22
      ],
      "refPage": 36,
      "loc": "§1, §6, §6.1, §6.2, §6.4, §7.2, §8.3, Table 5",
      "note": "由文字生成物体关系与空间约束，在检索可用资产后求解摆放位置。",
      "bibkey": "yang2024holodeck"
    },
    {
      "id": 279,
      "title": "OmniPart: Part-Aware 3D Generation with Semantic Decoupling and Structural Cohesion",
      "alias": "OmniPart",
      "authors": "Yunhan Yang, Yufan Zhou, Yuan-Chen Guo, Zi-Xin Zou, Yukun Huang, Ying-Tian Liu, Hao Xu, Ding Liang, Yan-Pei Cao, Xihui Liu",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "ACM SIGGRAPH Asia Conference Papers · 12 pp.",
      "link": "https://doi.org/10.1145/3757377.3763872",
      "doi": "10.1145/3757377.3763872",
      "sections": [
        4,
        8
      ],
      "pages": [
        10,
        22
      ],
      "refPage": 36,
      "loc": "§4.1, §8.1",
      "note": "把部件结构作为生成条件，协调三维物体各组件的形状与相互关系。",
      "bibkey": "yang2025omnipart"
    },
    {
      "id": 280,
      "title": "Volume Rendering of Neural Implicit Surfaces",
      "alias": "VolSDF",
      "authors": "Lior Yariv, Jiatao Gu, Yoni Kasten, Yaron Lipman",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 34 (NeurIPS) · pp. 4805–4815",
      "link": "https://proceedings.neurips.cc/paper/2021/hash/25e2a30f44898b9f3e978b1786dcd85c-Abstract.html",
      "doi": "",
      "sections": [
        2
      ],
      "pages": [
        4
      ],
      "refPage": 36,
      "loc": "§2.1",
      "note": "通过拉普拉斯累积分布函数把有符号距离映射到体密度，以图像监督表面。",
      "bibkey": "yariv2021volume"
    },
    {
      "id": 281,
      "title": "EverWorld: Explore, Interact, and Revisit a Persistent World in Long-Horizon Video Generation",
      "alias": "EverWorld",
      "authors": "Zongli Ye, Youyu Chen, Mingyuan Zhang, Dave Zhenyu Chen, Xiangyu Yue",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2612.08518v1",
      "link": "https://arxiv.org/abs/2612.08518v1",
      "doi": "",
      "sections": [
        6
      ],
      "pages": [
        19
      ],
      "refPage": 36,
      "loc": "§6.4",
      "note": "几何记忆保存空间关系，事件记忆连接交互、状态与参考帧。",
      "bibkey": "ye2026everworld"
    },
    {
      "id": 282,
      "title": "i3DMM: Deep Implicit 3D Morphable Model of Human Heads",
      "alias": "i3DMM",
      "authors": "Tarun Yenamandra, Ayush Tewari, Florian Bernard, Hans-Peter Seidel, Mohamed Elgharib, Daniel Cremers, Christian Theobalt",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 12798–12808",
      "link": "https://doi.org/10.1109/cvpr46437.2021.01261",
      "doi": "10.1109/cvpr46437.2021.01261",
      "sections": [
        5
      ],
      "pages": [
        14,
        15
      ],
      "refPage": 36,
      "loc": "§5.3, Table 4",
      "note": "在参考空间学习颜色，将身份和表情对形状的影响分开建模。",
      "bibkey": "yenamandra2021i3dmm"
    },
    {
      "id": 283,
      "title": "ScanNet++: A High-Fidelity Dataset of 3D Indoor Scenes",
      "alias": "ScanNet++",
      "authors": "Chandan Yeshwanth, Yueh-Cheng Liu, Matthias Nießner, Angela Dai",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 12–22",
      "link": "https://doi.org/10.1109/iccv51070.2023.00008",
      "doi": "10.1109/iccv51070.2023.00008",
      "sections": [
        3
      ],
      "pages": [
        6,
        7
      ],
      "refPage": 36,
      "loc": "§3.3, §3.4, Table 1",
      "note": "2023 年论文图 1 报告 460 个场景。公开版本的数量以发布方版本记录为准。",
      "bibkey": "yeshwanth2023scannetpp"
    },
    {
      "id": 284,
      "title": "MIME: Human-Aware 3D Scene Generation",
      "alias": "MIME",
      "authors": "Hongwei Yi, Chun-Hao P. Huang, Shashank Tripathi, Lea Hering, Justus Thies, Michael J. Black",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 12965–12976",
      "link": "https://doi.org/10.1109/cvpr52729.2023.01246",
      "doi": "10.1109/cvpr52729.2023.01246",
      "sections": [
        1,
        6,
        7
      ],
      "pages": [
        2,
        17,
        18,
        21
      ],
      "refPage": 36,
      "loc": "§1, §6.1, §6.2, §7.3",
      "note": "用行走轨迹标识应当空出的区域，同时用身体与物体的接触推断家具位置。",
      "bibkey": "yi2023mime"
    },
    {
      "id": 285,
      "title": "GaussianDreamer: Fast Generation from Text to 3D Gaussians by Bridging 2D and 3D Diffusion Models",
      "alias": "GaussianDreamer",
      "authors": "Taoran Yi, Jiemin Fang, Junjie Wang, Guanjun Wu, Lingxi Xie, Xiaopeng Zhang, Wenyu Liu, Qi Tian, Xinggang Wang",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 6796–6807",
      "link": "https://doi.org/10.1109/cvpr52733.2024.00649",
      "doi": "10.1109/cvpr52733.2024.00649",
      "sections": [
        4
      ],
      "pages": [
        8
      ],
      "refPage": 36,
      "loc": "§4.1",
      "note": "结合三维扩散先验与二维扩散引导，优化表示物体的高斯基元。",
      "bibkey": "yi2023gaussiandreamer"
    },
    {
      "id": 286,
      "title": "ScIntBench: Physical Interaction Plausibility in 3D Scene Generation",
      "alias": "ScIntBench",
      "authors": "Wendi Ying, Daochang Liu, Leonid Sigal, Ajmal Saeed Mian",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2610.37326v2",
      "link": "https://arxiv.org/abs/2610.37326v2",
      "doi": "",
      "sections": [
        7
      ],
      "pages": [
        21
      ],
      "refPage": 36,
      "loc": "§7.3",
      "note": "语义、静态物理有效性、交互进度和交互后违规分开计算。",
      "bibkey": "ying2026scintbench"
    },
    {
      "id": 287,
      "title": "xatlas",
      "alias": "xatlas",
      "authors": "Jonathan Young",
      "year": "n.d.",
      "kind": "Project or standard",
      "venue": "Software repository",
      "link": "https://github.com/jpcy/xatlas",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 36,
      "loc": "§4.3",
      "note": "开源图集展开和打包工具。",
      "bibkey": "xatlas2018"
    },
    {
      "id": 288,
      "title": "GameFactory: Creating New Games with Generative Interactive Videos",
      "alias": "GameFactory",
      "authors": "Jiwen Yu, Yiran Qin, Xintao Wang, Pengfei Wan, Di Zhang, Xihui Liu",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 11590–11599",
      "link": "https://doi.org/10.1109/iccv51701.2025.01078",
      "doi": "10.1109/iccv51701.2025.01078",
      "sections": [
        8
      ],
      "pages": [
        22
      ],
      "refPage": 36,
      "loc": "§8.3",
      "note": "将动作控制引入游戏视频生成，并考察在其他游戏场景上的泛化。",
      "bibkey": "yu2025gamefactory"
    },
    {
      "id": 289,
      "title": "EditHero: A Benchmark for Long-Horizon Part-Level 3D Editing and Vibe Modeling",
      "alias": "EditHero",
      "authors": "Ruihan Yu, Yu-Ju Tsai, Muyao Niu, Runyi Li, Lian Fu, Hanqing Liu, Zheng-Hui Huang, Yonghao Yu, Sho Kuno, Ming-Hsuan Yang, Kaipeng Zhang, Zhixiang Wang",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2610.02298v1",
      "link": "https://arxiv.org/abs/2610.02298v1",
      "doi": "",
      "sections": [
        8
      ],
      "pages": [
        22
      ],
      "refPage": 36,
      "loc": "§8.1",
      "note": "457 条链共 2,755 次编辑。表 2 对已完成且指标有定义的步骤求平均，表 3 的智能体对比另用 55 条链。表 5 中 VoxHammer 使用额外掩码，完成 418 条链。以 457 条连续编辑链计，单次编辑次数另计。",
      "bibkey": "yu2026edithero"
    },
    {
      "id": 290,
      "title": "Function4D: Real-time Human Volumetric Capture from Very Sparse Consumer RGBD Sensors",
      "alias": "THuman2.0",
      "authors": "Tao Yu, Zerong Zheng, Kaiwen Guo, Pengpeng Liu, Qionghai Dai, Yebin Liu",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 5742–5752",
      "link": "https://doi.org/10.1109/cvpr46437.2021.00569",
      "doi": "10.1109/cvpr46437.2021.00569",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 36,
      "loc": "Table 1",
      "note": "原版 500 件扫描，2.1 扩充版单独统计。",
      "bibkey": "thuman20"
    },
    {
      "id": 291,
      "title": "MVImgNet: A Large-scale Dataset of Multi-view Images",
      "alias": "MVImgNet",
      "authors": "Xianggang Yu, Mutian Xu, Yidan Zhang, Haolin Liu, Chongjie Ye, Yushuang Wu, Zizheng Yan, Chenming Zhu, Zhangyang Xiong, Tianyou Liang, Guanying Chen, Shuguang Cui, Xiaoguang Han",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 9150–9161",
      "link": "https://doi.org/10.1109/cvpr52729.2023.00883",
      "doi": "10.1109/cvpr52729.2023.00883",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 36,
      "loc": "Table 1",
      "note": "219,188 段物体视频，物体类别共 238 个。",
      "bibkey": "yu2023mvimgnet"
    },
    {
      "id": 292,
      "title": "TEXGen: a Generative Diffusion Model for Mesh Textures",
      "alias": "TEXGen",
      "authors": "Xin Yu, Ze Yuan, Yuan-Chen Guo, Ying-Tian Liu, Jianhui Liu, Yangguang Li, Yan-Pei Cao, Ding Liang, Xiaojuan Qi",
      "year": "2024",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 43(6) · Art. 213 · 14 pp.",
      "link": "https://doi.org/10.1145/3687909",
      "doi": "10.1145/3687909",
      "sections": [
        1,
        4
      ],
      "pages": [
        2,
        3,
        12
      ],
      "refPage": 36,
      "loc": "§1, §4.3",
      "note": "在 UV 纹理空间训练扩散模型，面向高分辨率表面纹理生成。",
      "bibkey": "yu2024texgen"
    },
    {
      "id": 293,
      "title": "Paint3D: Paint Anything 3D With Lighting-Less Texture Diffusion Models",
      "alias": "Paint3D",
      "authors": "Xianfang Zeng, Xin Chen, Zhongqi Qi, Wen Liu, Zibo Zhao, Zhibin Wang, Bin Fu, Yong Liu, Gang Yu",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 4252–4262",
      "link": "https://doi.org/10.1109/cvpr52733.2024.00407",
      "doi": "10.1109/cvpr52733.2024.00407",
      "sections": [
        1,
        4,
        7,
        8
      ],
      "pages": [
        2,
        3,
        12,
        20,
        22
      ],
      "refPage": 36,
      "loc": "§1, §4.3, §7.1, §8.1",
      "note": "以未贴图网格为输入，目标是减少烘焙在纹理中的原始光照。",
      "bibkey": "zeng2024paint3d"
    },
    {
      "id": 294,
      "title": "3DShape2VecSet: A 3D Shape Representation for Neural Fields and Generative Diffusion Models",
      "alias": "3DShape2VecSet",
      "authors": "Biao Zhang, Jiapeng Tang, Matthias Nießner, Peter Wonka",
      "year": "2023",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 42(4) · Art. 92 · 16 pp.",
      "link": "https://doi.org/10.1145/3592442",
      "doi": "10.1145/3592442",
      "sections": [
        4
      ],
      "pages": [
        9,
        10
      ],
      "refPage": 37,
      "loc": "§4.1, Table 2",
      "note": "用向量集合表示隐式场，再在该潜空间中学习形状的生成分布。",
      "bibkey": "zhang20233dshape2vecset"
    },
    {
      "id": 295,
      "title": "USDCraft v2: Self-Improving Physics-Typed Programmatic Modeling of Everyday Objects for Simulation",
      "alias": "USDCraft v2",
      "authors": "Chuanrui Zhang, Duomin Wang, Zaijia Yang, Lu Shi, Daquan Zhou, Ruihua Zhang, Ziwei Wang",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2612.03411v1",
      "link": "https://arxiv.org/abs/2612.03411v1",
      "doi": "",
      "sections": [
        8
      ],
      "pages": [
        22
      ],
      "refPage": 37,
      "loc": "§8.2",
      "note": "混合物理类型建模。DailyAct 开合测试要求活动部件达到至少 70% 的指令行程，并且底座移动小于 3 cm。",
      "bibkey": "zhang2026usdcraftv2"
    },
    {
      "id": 296,
      "title": "HRAvatar: High-Quality and Relightable Gaussian Head Avatar",
      "alias": "HRAvatar",
      "authors": "Dongbin Zhang, Yunfei Liu, Lijian Lin, Ye Zhu, Kangjie Chen, Minghan Qin, Yu Li, Haoqian Wang",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 26285–26296",
      "link": "https://doi.org/10.1109/cvpr52734.2025.02448",
      "doi": "10.1109/cvpr52734.2025.02448",
      "sections": [
        5
      ],
      "pages": [
        14,
        15,
        16
      ],
      "refPage": 37,
      "loc": "§5.3, §5.4, Table 4, Figure 5",
      "note": "从单目视频学习可重光照的高斯头部，并学习表情形变基与蒙皮权重。",
      "bibkey": "zhang2025hravatar"
    },
    {
      "id": 297,
      "title": "AvatarGen: A 3D Generative Model for Animatable Human Avatars",
      "alias": "AvatarGen",
      "authors": "Jianfeng Zhang, Zihang Jiang, Dingdong Yang, Hongyi Xu, Yichun Shi, Guoxian Song, Zhongcong Xu, Xinchao Wang, Jiashi Feng",
      "year": "2023",
      "kind": "Workshop paper",
      "venue": "European Conference on Computer Vision (ECCV 2022), Workshops · pp. 668–685",
      "link": "https://doi.org/10.1007/978-3-031-25066-8_39",
      "doi": "10.1007/978-3-031-25066-8_39",
      "sections": [
        5
      ],
      "pages": [
        13
      ],
      "refPage": 37,
      "loc": "§5.2, Table 3",
      "note": "用三平面存储特征，将姿态变化与规范空间的人体表示关联。",
      "bibkey": "zhang2022avatargen"
    },
    {
      "id": 298,
      "title": "One Model to Rig Them All: Diverse Skeleton Rigging with UniRig",
      "alias": "UniRig / Rig-XL",
      "authors": "Jia-Peng Zhang, Cheng-Feng Pu, Meng-Hao Guo, Yan-Pei Cao, Shi-Min Hu",
      "year": "2025",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 44(4) · Art. 123 · 18 pp.",
      "link": "https://doi.org/10.1145/3730930",
      "doi": "10.1145/3730930",
      "sections": [
        3,
        5
      ],
      "pages": [
        6,
        7,
        16
      ],
      "refPage": 37,
      "loc": "§3.2, §5.4, Table 1",
      "note": "先生成骨架树，再用骨骼与表面之间的注意力预测权重。Rig-XL 采用论文统计，处理后数据由 UniRig 项目提供。",
      "bibkey": "zhang2025unirig"
    },
    {
      "id": 299,
      "title": "GS-LRM: Large Reconstruction Model for 3D Gaussian Splatting",
      "alias": "GS-LRM",
      "authors": "Kai Zhang, Sai Bi, Hao Tan, Yuanbo Xiangli, Nanxuan Zhao, Kalyan Sunkavalli, Zexiang Xu",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2024) · pp. 1–19",
      "link": "https://doi.org/10.1007/978-3-031-72670-5_1",
      "doi": "10.1007/978-3-031-72670-5_1",
      "sections": [
        1,
        2,
        4
      ],
      "pages": [
        1,
        2,
        6,
        9
      ],
      "refPage": 37,
      "loc": "§1, §2.2, §4.1",
      "note": "从少量带相机位姿的输入图像前馈回归高斯基元。",
      "bibkey": "zhang2024gs"
    },
    {
      "id": 300,
      "title": "CLAY: A Controllable Large-scale Generative Model for Creating High-quality 3D Assets",
      "alias": "CLAY",
      "authors": "Longwen Zhang, Ziyu Wang, Qixuan Zhang, Qiwei Qiu, Anqi Pang, Haoran Jiang, Wei Yang, Lan Xu, Jingyi Yu",
      "year": "2024",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 43(4) · Art. 120 · 20 pp.",
      "link": "https://doi.org/10.1145/3658146",
      "doi": "10.1145/3658146",
      "sections": [
        1,
        4
      ],
      "pages": [
        1,
        9,
        10
      ],
      "refPage": 37,
      "loc": "§1, §4.1, Table 2",
      "note": "将形状变分编码器与潜空间扩散 Transformer 结合，并支持组合条件。",
      "bibkey": "zhang2024clay"
    },
    {
      "id": 301,
      "title": "Flatten Anything: Unsupervised Neural Surface Parameterization",
      "alias": "Flatten Anything",
      "authors": "Qijian Zhang, Junhui Hou, Wenping Wang, Ying He",
      "year": "2024",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 37 (NeurIPS) · pp. 2830–2850",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/054f771d614df12fe8def8ecdbe4e8e1-Abstract-Conference.html",
      "doi": "10.52202/079017-0093",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 37,
      "loc": "§4.3",
      "note": "学习三维表面点与二维参数域之间的映射，支持无监督展开。",
      "bibkey": "zhang2024flatten"
    },
    {
      "id": 302,
      "title": "The Unreasonable Effectiveness of Deep Features as a Perceptual Metric",
      "alias": "LPIPS",
      "authors": "Richard Zhang, Phillip Isola, Alexei A. Efros, Eli Shechtman, Oliver Wang",
      "year": "2018",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 586–595",
      "link": "https://doi.org/10.1109/cvpr.2018.00068",
      "doi": "10.1109/cvpr.2018.00068",
      "sections": [
        7
      ],
      "pages": [
        20
      ],
      "refPage": 37,
      "loc": "§7.1",
      "note": "利用感知判断数据比较深度特征距离与人类相似性判断的一致程度。",
      "bibkey": "zhang2018unreasonable"
    },
    {
      "id": 303,
      "title": "SadTalker: Learning Realistic 3D Motion Coefficients for Stylized Audio-Driven Single Image Talking Face Animation",
      "alias": "SadTalker",
      "authors": "Wenxuan Zhang, Xiaodong Cun, Xuan Wang, Yong Zhang, Xi Shen, Yu Guo, Ying Shan, Fei Wang",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · pp. 8652–8661",
      "link": "https://doi.org/10.1109/cvpr52729.2023.00836",
      "doi": "10.1109/cvpr52729.2023.00836",
      "sections": [
        5
      ],
      "pages": [
        14,
        15
      ],
      "refPage": 37,
      "loc": "§5.3, Table 4",
      "note": "从语音生成表情和头部姿态系数，再以图像渲染器输出说话视频。",
      "bibkey": "zhang2023sadtalker"
    },
    {
      "id": 304,
      "title": "GETAvatar: Generative Textured Meshes for Animatable Human Avatars",
      "alias": "GETAvatar",
      "authors": "Xuanmeng Zhang, Jianfeng Zhang, Rohan Chacko, Hongyi Xu, Guoxian Song, Yi Yang, Jiashi Feng",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 2273–2282",
      "link": "https://doi.org/10.1109/iccv51070.2023.00216",
      "doi": "10.1109/iccv51070.2023.00216",
      "sections": [
        5
      ],
      "pages": [
        13
      ],
      "refPage": 37,
      "loc": "§5.2, Table 3",
      "note": "从潜变量生成显式的带纹理人体网格，并保留控制姿态所需的结构。",
      "bibkey": "zhang2023getavatar"
    },
    {
      "id": 305,
      "title": "Motion-X++: A Large-Scale Multimodal 3D Whole-body Human Motion Dataset",
      "alias": "Motion-X++",
      "authors": "Yuhong Zhang, Jing Lin, Ailing Zeng, Guanlin Wu, Shunlin Lu, Yurong Fu, Yuanhao Cai, Ruimao Zhang, Haoqian Wang, Lei Zhang",
      "year": "2025",
      "kind": "Preprint",
      "venue": "arXiv:2501.05098v1",
      "link": "https://arxiv.org/abs/2501.05098v1",
      "doi": "",
      "sections": [
        3,
        5
      ],
      "pages": [
        7,
        12
      ],
      "refPage": 37,
      "loc": "§5, Table 1",
      "note": "依据 Motion-X++ 论文，未将早期 Motion-X 申请入口推定为扩充版入口。",
      "bibkey": "zhang2025motionplus"
    },
    {
      "id": 306,
      "title": "DreamMat: High-quality PBR Material Generation with Geometry- and Light-aware Diffusion Models",
      "alias": "DreamMat",
      "authors": "Yuqing Zhang, Yuan Liu, Zhiyu Xie, Lei Yang, Zhongyuan Liu, Mengzhou Yang, Runze Zhang, Qilong Kou, Cheng Lin, Wenping Wang, Xiaogang Jin",
      "year": "2024",
      "kind": "Journal article",
      "venue": "ACM Transactions on Graphics 43(4) · Art. 39 · 18 pp.",
      "link": "https://doi.org/10.1145/3658170",
      "doi": "10.1145/3658170",
      "sections": [
        4
      ],
      "pages": [
        12
      ],
      "refPage": 37,
      "loc": "§4.3",
      "note": "用几何与照明条件生成材质。原条目的 DOI 正确，现已按原论文更正题名、作者及文章号 39。",
      "bibkey": "10.1145/3658170"
    },
    {
      "id": 307,
      "title": "DeepMesh: Auto-Regressive Artist-Mesh Creation with Reinforcement Learning",
      "alias": "DeepMesh",
      "authors": "Ruowen Zhao, Junliang Ye, Zhengyi Wang, Guangce Liu, Yiwen Chen, Yikai Wang, Jun Zhu",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 10612–10623",
      "link": "https://doi.org/10.1109/iccv51701.2025.00988",
      "doi": "10.1109/iccv51701.2025.00988",
      "sections": [
        1,
        4,
        7
      ],
      "pages": [
        2,
        11,
        20
      ],
      "refPage": 37,
      "loc": "§1, §4.2, §7.2",
      "note": "通过词元编码、预训练和偏好优化改进自回归网格生成。",
      "bibkey": "zhao2025deepmesh"
    },
    {
      "id": 308,
      "title": "FlexPara: Flexible Neural Surface Parameterization",
      "alias": "FlexPara",
      "authors": "Yuming Zhao, Qijian Zhang, Junhui Hou, Jiazhi Xia, Wenping Wang, Ying He",
      "year": "2026",
      "kind": "Journal article",
      "venue": "IEEE Transactions on Pattern Analysis and Machine Intelligence 48(3) · pp. 2772–2789",
      "link": "https://doi.org/10.1109/tpami.2025.3628727",
      "doi": "10.1109/tpami.2025.3628727",
      "sections": [
        4
      ],
      "pages": [
        11
      ],
      "refPage": 37,
      "loc": "§4.3",
      "note": "分别讨论整个表面与多个分区的双向映射，正式年份按 2026 年卷期。",
      "bibkey": "zhao2025flexpara"
    },
    {
      "id": 309,
      "title": "Hunyuan3D 2.0: Scaling Diffusion Models for High Resolution Textured 3D Assets Generation",
      "alias": "Hunyuan3D 2.0",
      "authors": "Zibo Zhao, Zeqiang Lai, Qingxiang Lin, Yunfei Zhao, Haolin Liu, Shuhui Yang, Yifei Feng, Mingxin Yang, Sheng Zhang, Xianghui Yang, Huiwen Shi, Sicong Liu, Junta Wu, Yihang Lian, Fan Yang, Ruining Tang, Zebin He, Xinzhou Wang, Jian Liu, Xuhui Zuo, Zhuo Chen, Biwen Lei, Haohan Weng, Jing Xu, Yiling Zhu, Xinhai Liu, Lixin Xu, Changrong Hu, Shaoxiong Yang, Song Zhang, Yang Liu, Tianyu Huang, Lifu Wang, Jihong Zhang, Meng Chen, Liang Dong, Yiwen Jia, Yulin Cai, Jiaao Yu, Yixuan Tang, Hao Zhang, Zheng Ye, Peng He, Runzhou Wu, Chao Zhang, Yonghao Tan, Jie Xiao, Yangyu Tao, Jianchen Zhu, Jinbao Xue, Kai Liu, Chongqing Zhao, Xinming Wu, Zhichao Hu, Lei Qin, Jianbing Peng, Zhan Li, Minghui Chen, Xipeng Zhang, Lin Niu, Paige Wang, Yingkai Wang, Haozhao Kuang, Zhongyi Fan, Xu Zheng, Weihao Zhuang, YingPing He, Tian Liu, Yong Yang, Di Wang, Yuhong Liu, Jie Jiang, Jingwei Huang, Chunchao Guo",
      "year": "2025",
      "kind": "Technical report",
      "venue": "arXiv:2501.12202v5",
      "link": "https://arxiv.org/abs/2501.12202v5",
      "doi": "",
      "sections": [
        1,
        4,
        8
      ],
      "pages": [
        1,
        2,
        8,
        23
      ],
      "refPage": 37,
      "loc": "§1, §4, §8.4",
      "note": "形状生成与纹理合成分为两个阶段，分别使用形状和外观模型。",
      "bibkey": "zhao2025hunyuan3d"
    },
    {
      "id": 310,
      "title": "Michelangelo: Conditional 3D Shape Generation based on Shape-Image-Text Aligned Latent Representation",
      "alias": "Michelangelo",
      "authors": "Zibo Zhao, Wen Liu, Xin Chen, Xianfang Zeng, Rui Wang, Pei Cheng, Bin Fu, Tao Chen, Gang Yu, Shenghua Gao",
      "year": "2023",
      "kind": "Conference paper",
      "venue": "Advances in Neural Information Processing Systems 36 (NeurIPS) · pp. 73969–73982",
      "link": "https://proceedings.neurips.cc/paper_files/paper/2023/hash/ea1a7f7bc0fc14142106a84c94c826d0-Abstract-Conference.html",
      "doi": "10.52202/075280-3236",
      "sections": [
        1,
        4
      ],
      "pages": [
        1,
        9,
        10
      ],
      "refPage": 37,
      "loc": "§1, §4.1, Table 2",
      "note": "以对比学习把形状潜在表示与图文特征对齐，再从条件输入合成形状。",
      "bibkey": "zhao2023michelangelo"
    },
    {
      "id": 311,
      "title": "Structured3D: A Large Photo-Realistic Dataset for Structured 3D Modeling",
      "alias": "Structured3D",
      "authors": "Jia Zheng, Junfei Zhang, Jing Li, Rui Tang, Shenghua Gao, Zihan Zhou",
      "year": "2020",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2020) · pp. 519–535",
      "link": "https://doi.org/10.1007/978-3-030-58545-7_30",
      "doi": "10.1007/978-3-030-58545-7_30",
      "sections": [
        3,
        6
      ],
      "pages": [
        6,
        7,
        17
      ],
      "refPage": 37,
      "loc": "§3.3, §6.1, Table 1",
      "note": "按房屋设计计，对应多种渲染与结构标注。",
      "bibkey": "zheng2020structured3d"
    },
    {
      "id": 312,
      "title": "SDF-StyleGAN: Implicit SDF-Based StyleGAN for 3D Shape Generation",
      "alias": "SDF-StyleGAN",
      "authors": "Xin-Yang Zheng, Yang Liu, Peng-Shuai Wang, Xin Tong",
      "year": "2022",
      "kind": "Journal article",
      "venue": "Computer Graphics Forum 41(5) · pp. 52–63",
      "link": "https://doi.org/10.1111/cgf.14602",
      "doi": "10.1111/cgf.14602",
      "sections": [
        4
      ],
      "pages": [
        8,
        9
      ],
      "refPage": 37,
      "loc": "§4.1, Table 2",
      "note": "在隐式有符号距离场中引入风格控制，并学习三维形状分布。",
      "bibkey": "zheng2022sdfstylegan"
    },
    {
      "id": 313,
      "title": "PhysAvatar: Learning the Physics of Dressed 3D Avatars from Visual Observations",
      "alias": "PhysAvatar",
      "authors": "Yang Zheng, Qingqing Zhao, Guandao Yang, Wang Yifan, Donglai Xiang, Florian Dubost, Dmitry Lagun, Thabo Beeler, Federico Tombari, Leonidas Guibas, Gordon Wetzstein",
      "year": "2025",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2024) · pp. 262–284",
      "link": "https://doi.org/10.1007/978-3-031-72913-3_15",
      "doi": "10.1007/978-3-031-72913-3_15",
      "sections": [
        5
      ],
      "pages": [
        12
      ],
      "refPage": 37,
      "loc": "§5",
      "note": "从多视角视频跟踪服装并估计织物物理参数，支持动作改变后的仿真。",
      "bibkey": "zheng2024physavatar"
    },
    {
      "id": 314,
      "title": "Code Any Shape: Feedforward 3D Program Generation from a Single Image",
      "alias": "Code-Any-Shape / CAS-Bench",
      "authors": "Zehan Zheng, Wei Cao, Chenlong Wang, Xingrui Wang, Esther Xu Fei, Jianwen Xie, Yaoyao Liu, Jieneng Chen, Alan Yuille",
      "year": "2026",
      "kind": "Preprint",
      "venue": "arXiv:2612.11712v1",
      "link": "https://arxiv.org/abs/2612.11712v1",
      "doi": "",
      "sections": [
        4
      ],
      "pages": [
        9,
        10
      ],
      "refPage": 38,
      "loc": "§4.1, Table 2",
      "note": "从图像生成 GeoFunc 建模程序。CAS-Bench 的 2,000 个物体用于评测程序执行与形状恢复，表 10 的迭代实验另取 20 个物体。",
      "bibkey": "zheng2026codeanyshape"
    },
    {
      "id": 315,
      "title": "PaMIR: Parametric Model-Conditioned Implicit Representation for Image-Based Human Reconstruction",
      "alias": "PaMIR",
      "authors": "Zerong Zheng, Tao Yu, Yebin Liu, Qionghai Dai",
      "year": "2022",
      "kind": "Journal article",
      "venue": "IEEE Transactions on Pattern Analysis and Machine Intelligence 44(6) · pp. 3170–3184",
      "link": "https://doi.org/10.1109/tpami.2021.3050505",
      "doi": "10.1109/tpami.2021.3050505",
      "sections": [
        5
      ],
      "pages": [
        13
      ],
      "refPage": 38,
      "loc": "§5.2, Table 3",
      "note": "把参数化人体转为体素特征，为占用概率场提供条件，再提取等值面。",
      "bibkey": "zheng2021pamir"
    },
    {
      "id": 316,
      "title": "DeepHuman: 3D Human Reconstruction From a Single Image",
      "alias": "THuman",
      "authors": "Zerong Zheng, Tao Yu, Yixuan Wei, Qionghai Dai, Yebin Liu",
      "year": "2019",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 7738–7748",
      "link": "https://doi.org/10.1109/iccv.2019.00783",
      "doi": "10.1109/iccv.2019.00783",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 38,
      "loc": "Table 1",
      "note": "原版 THuman，申请后获取解密信息。",
      "bibkey": "zheng2019deephuman"
    },
    {
      "id": 317,
      "title": "3D Shape Generation and Completion through Point-Voxel Diffusion",
      "alias": "PVD",
      "authors": "Linqi Zhou, Yilun Du, Jiajun Wu",
      "year": "2021",
      "kind": "Conference paper",
      "venue": "IEEE/CVF International Conference on Computer Vision (ICCV) · pp. 5806–5815",
      "link": "https://doi.org/10.1109/iccv48922.2021.00577",
      "doi": "10.1109/iccv48922.2021.00577",
      "sections": [
        4
      ],
      "pages": [
        8
      ],
      "refPage": 38,
      "loc": "§4.1",
      "note": "结合点和体素上的特征实现形状扩散，并扩展到条件补全。",
      "bibkey": "zhou20213d"
    },
    {
      "id": 318,
      "title": "Thingi10K: A Dataset of 10,000 3D-Printing Models",
      "alias": "Thingi10K",
      "authors": "Qingnan Zhou, Alec Jacobson",
      "year": "2016",
      "kind": "Preprint",
      "venue": "arXiv:1605.04797v2",
      "link": "https://arxiv.org/abs/1605.04797v2",
      "doi": "",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 38,
      "loc": "Table 1",
      "note": "用于三维打印的模型集合。",
      "bibkey": "zhou2016thingi10k"
    },
    {
      "id": 319,
      "title": "CelebV-HQ: A Large-Scale Video Facial Attributes Dataset",
      "alias": "CelebV-HQ",
      "authors": "Hao Zhu, Wayne Wu, Wentao Zhu, Liming Jiang, Siwei Tang, Li Zhang, Ziwei Liu, Chen Change Loy",
      "year": "2022",
      "kind": "Conference paper",
      "venue": "European Conference on Computer Vision (ECCV 2022) · pp. 650–667",
      "link": "https://doi.org/10.1007/978-3-031-20071-7_38",
      "doi": "10.1007/978-3-031-20071-7_38",
      "sections": [
        3
      ],
      "pages": [
        7
      ],
      "refPage": 38,
      "loc": "Table 1",
      "note": "论文统计 35,666 段视频。",
      "bibkey": "he2022celebvhq"
    }
  ],
  "bibtex": "@misc{wu2026visualsynthesisinteractiveworlds,\n  title         = {{From Visual Synthesis to Interactive Worlds: Toward Production-Ready 3D Asset Generation}},\n  author        = {Jiafeng Wu and Zhuofan Lou and Jian Liu and Dazhao Du and Chunchao Guo and Song Guo},\n  year          = {2026},\n  eprint        = {2604.23629},\n  archivePrefix = {arXiv},\n  primaryClass  = {cs.GR},\n  url           = {https://arxiv.org/abs/2604.23629}\n}",
  "project": "https://christinebobby.github.io/production-ready-3d-survey/",
  "github": "https://github.com/ChristineBobby/production-ready-3d-survey",
  "arxiv": "https://arxiv.org/abs/2604.23629"
};
