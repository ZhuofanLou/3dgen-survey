/* data.js */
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
;
/* static-data.js */
// Six_Run_Records.zip supplies input images and five-draw score means.
// Comparison_Figures.zip contains the matching renders. All PNGs retain their original pixels.
// F-scores are percentages. f1 and f2 use the rendered orientation (comparison_figure.csv).
// Compare all models under one orientation protocol via displayF1/displayF2 or rot24F1/rot24F2.
window.STATIC_CASES = [
  {
    "id": "case-open",
    "name": "Open drawer",
    "nameZh": "打开的抽屉",
    "input": "assets/static/case-open-gt.png",
    "reference": "assets/static/case-open-gt.png",
    "source": "Authors’ drawer model · Tray extended by 135 mm.",
    "sourceZh": "作者自制抽屉模型 · 托盘向前移出 135 mm。",
    "sourceUrl": null,
    "licenseUrl": null,
    "originalUrl": null,
    "referenceUrl": null,
    "inspectName": "Overhead view",
    "inspectNameZh": "俯视图",
    "inspectReference": "assets/static/case-open-gt-inspect.png",
    "models": [
      {
        "id": "ASTRA",
        "name": "GPT-6 Astra",
        "src": "assets/static/case-open-ASTRA.png",
        "inspectSrc": "assets/static/case-open-ASTRA-inspect.png",
        "f1": 35.7129901,
        "f2": 81.3214771,
        "mode": "display",
        "faces": 9988,
        "displayF1": 35.7129901,
        "displayF2": 81.3214771,
        "rot24F1": 35.7129901,
        "rot24F2": 81.3214771
      },
      {
        "id": "ASTRA63",
        "name": "GPT-6.3 Astra",
        "src": "assets/static/case-open-ASTRA63.png",
        "inspectSrc": "assets/static/case-open-ASTRA63-inspect.png",
        "f1": 94.5287763,
        "f2": 100.0,
        "mode": "display",
        "faces": 35748,
        "displayF1": 94.5287763,
        "displayF2": 100.0,
        "rot24F1": 94.5287763,
        "rot24F2": 100.0
      },
      {
        "id": "OPUS",
        "name": "Claude Opus 5.6",
        "src": "assets/static/case-open-OPUS.png",
        "inspectSrc": "assets/static/case-open-OPUS-inspect.png",
        "f1": 44.8882827,
        "f2": 75.1268944,
        "mode": "display",
        "faces": 5842,
        "displayF1": 44.8882827,
        "displayF2": 75.1268944,
        "rot24F1": 44.8882827,
        "rot24F2": 75.1268944
      },
      {
        "id": "NEON",
        "name": "Gemini Neon",
        "src": "assets/static/case-open-NEON.png",
        "inspectSrc": "assets/static/case-open-NEON-inspect.png",
        "f1": 37.3196269,
        "f2": 59.1360108,
        "mode": "display",
        "faces": 6450,
        "displayF1": 37.3196269,
        "displayF2": 59.1360108,
        "rot24F1": 37.3196269,
        "rot24F2": 59.1360108
      },
      {
        "id": "CAS",
        "name": "Code-Any-Shape 4B",
        "src": "assets/static/case-open-CAS.png",
        "inspectSrc": "assets/static/case-open-CAS-inspect.png",
        "f1": 58.3595104,
        "f2": 79.1040758,
        "mode": "rot24",
        "faces": 10836,
        "displayF1": 58.3595104,
        "displayF2": 79.1040758,
        "rot24F1": 58.3595104,
        "rot24F2": 79.1040758
      },
      {
        "id": "DUST",
        "name": "Dust 2B",
        "src": "assets/static/case-open-DUST.png",
        "inspectSrc": "assets/static/case-open-DUST-inspect.png",
        "f1": 27.7342264,
        "f2": 59.9913393,
        "mode": "rot24",
        "faces": 2738,
        "displayF1": 15.7935574,
        "displayF2": 35.743508,
        "rot24F1": 27.7342264,
        "rot24F2": 59.9913393
      }
    ]
  },
  {
    "id": "garlic-press",
    "name": "Garlic press",
    "nameZh": "压蒜器",
    "input": "assets/static/garlic-press-input.png",
    "reference": "assets/static/garlic-press-gt.png",
    "source": "CAS-Bench · Zehan Zheng et al., Code Any Shape (2026) · CC BY 4.0. Reference mesh re-rendered under shared lighting.",
    "sourceZh": "CAS-Bench · Zehan Zheng 等，Code Any Shape（2026）· CC BY 4.0。参考网格采用统一光照重新渲染。",
    "sourceUrl": "https://dyfcalid.github.io/code-any-shape/#compare",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "originalUrl": "https://dyfcalid.github.io/code-any-shape/data/compare/garlic-press/input.webp",
    "referenceUrl": "https://dyfcalid.github.io/code-any-shape/data/compare/garlic-press/gt.glb.gz",
    "inspectName": "Inspection view",
    "inspectNameZh": "检查视角",
    "inspectReference": "assets/static/garlic-press-gt-inspect.png",
    "models": [
      {
        "id": "ASTRA",
        "name": "GPT-6 Astra",
        "src": "assets/static/garlic-press-ASTRA.png",
        "inspectSrc": "assets/static/garlic-press-ASTRA-inspect.png",
        "f1": 18.0229169,
        "f2": 27.3482518,
        "mode": "display",
        "faces": 22604,
        "displayF1": 18.0229169,
        "displayF2": 27.3482518,
        "rot24F1": 18.0229169,
        "rot24F2": 27.3482518
      },
      {
        "id": "ASTRA63",
        "name": "GPT-6.3 Astra",
        "src": "assets/static/garlic-press-ASTRA63.png",
        "inspectSrc": "assets/static/garlic-press-ASTRA63-inspect.png",
        "f1": 32.8431213,
        "f2": 53.545889,
        "mode": "display",
        "faces": 63912,
        "displayF1": 32.8431213,
        "displayF2": 53.545889,
        "rot24F1": 32.8431213,
        "rot24F2": 53.545889
      },
      {
        "id": "OPUS",
        "name": "Claude Opus 5.6",
        "src": "assets/static/garlic-press-OPUS.png",
        "inspectSrc": "assets/static/garlic-press-OPUS-inspect.png",
        "f1": 6.178217,
        "f2": 11.6556362,
        "mode": "display",
        "faces": 20440,
        "displayF1": 6.178217,
        "displayF2": 11.6556362,
        "rot24F1": 6.178217,
        "rot24F2": 11.6556362
      },
      {
        "id": "NEON",
        "name": "Gemini Neon",
        "src": "assets/static/garlic-press-NEON.png",
        "inspectSrc": "assets/static/garlic-press-NEON-inspect.png",
        "f1": 47.9670921,
        "f2": 71.3799082,
        "mode": "display",
        "faces": 1728,
        "displayF1": 47.9670921,
        "displayF2": 71.3799082,
        "rot24F1": 47.9670921,
        "rot24F2": 71.3799082
      },
      {
        "id": "CAS",
        "name": "Code-Any-Shape 4B",
        "src": "assets/static/garlic-press-CAS.png",
        "inspectSrc": "assets/static/garlic-press-CAS-inspect.png",
        "f1": 99.2772732,
        "f2": 99.9511453,
        "mode": "rot24",
        "faces": 13152,
        "displayF1": 99.2772732,
        "displayF2": 99.9511453,
        "rot24F1": 99.2772732,
        "rot24F2": 99.9511453
      },
      {
        "id": "DUST",
        "name": "Dust 2B",
        "src": "assets/static/garlic-press-DUST.png",
        "inspectSrc": "assets/static/garlic-press-DUST-inspect.png",
        "f1": 6.082062,
        "f2": 10.3827389,
        "mode": "rot24",
        "faces": 10848,
        "displayF1": 1.4080008,
        "displayF2": 2.7790228,
        "rot24F1": 6.082062,
        "rot24F2": 10.3827389
      }
    ]
  },
  {
    "id": "jigsaw",
    "name": "Jigsaw",
    "nameZh": "曲线锯",
    "input": "assets/static/jigsaw-input.png",
    "reference": "assets/static/jigsaw-gt.png",
    "source": "CAS-Bench · Zehan Zheng et al., Code Any Shape (2026) · CC BY 4.0. Reference mesh re-rendered under shared lighting.",
    "sourceZh": "CAS-Bench · Zehan Zheng 等，Code Any Shape（2026）· CC BY 4.0。参考网格采用统一光照重新渲染。",
    "sourceUrl": "https://dyfcalid.github.io/code-any-shape/#compare",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "originalUrl": "https://dyfcalid.github.io/code-any-shape/data/compare/jigsaw/input.webp",
    "referenceUrl": "https://dyfcalid.github.io/code-any-shape/data/compare/jigsaw/gt.glb.gz",
    "inspectName": "Inspection view",
    "inspectNameZh": "检查视角",
    "inspectReference": "assets/static/jigsaw-gt-inspect.png",
    "models": [
      {
        "id": "ASTRA",
        "name": "GPT-6 Astra",
        "src": "assets/static/jigsaw-ASTRA.png",
        "inspectSrc": "assets/static/jigsaw-ASTRA-inspect.png",
        "f1": 22.5043225,
        "f2": 41.8831795,
        "mode": "display",
        "faces": 12092,
        "displayF1": 22.5043225,
        "displayF2": 41.8831795,
        "rot24F1": 17.9238994,
        "rot24F2": 34.6065697
      },
      {
        "id": "ASTRA63",
        "name": "GPT-6.3 Astra",
        "src": "assets/static/jigsaw-ASTRA63.png",
        "inspectSrc": "assets/static/jigsaw-ASTRA63-inspect.png",
        "f1": 28.6852494,
        "f2": 43.229575,
        "mode": "display",
        "faces": 21068,
        "displayF1": 28.6852494,
        "displayF2": 43.229575,
        "rot24F1": 28.6852494,
        "rot24F2": 43.229575
      },
      {
        "id": "OPUS",
        "name": "Claude Opus 5.6",
        "src": "assets/static/jigsaw-OPUS.png",
        "inspectSrc": "assets/static/jigsaw-OPUS-inspect.png",
        "f1": 15.0142179,
        "f2": 28.7653101,
        "mode": "display",
        "faces": 8004,
        "displayF1": 15.0142179,
        "displayF2": 28.7653101,
        "rot24F1": 15.2632141,
        "rot24F2": 31.0323584
      },
      {
        "id": "NEON",
        "name": "Gemini Neon",
        "src": "assets/static/jigsaw-NEON.png",
        "inspectSrc": "assets/static/jigsaw-NEON-inspect.png",
        "f1": 25.7251884,
        "f2": 39.1573239,
        "mode": "display",
        "faces": 1956,
        "displayF1": 25.7251884,
        "displayF2": 39.1573239,
        "rot24F1": 25.7251884,
        "rot24F2": 39.1573239
      },
      {
        "id": "CAS",
        "name": "Code-Any-Shape 4B",
        "src": "assets/static/jigsaw-CAS.png",
        "inspectSrc": "assets/static/jigsaw-CAS-inspect.png",
        "f1": 66.215587,
        "f2": 74.9934412,
        "mode": "rot24",
        "faces": 10436,
        "displayF1": 66.215587,
        "displayF2": 74.9934412,
        "rot24F1": 66.215587,
        "rot24F2": 74.9934412
      },
      {
        "id": "DUST",
        "name": "Dust 2B",
        "src": "assets/static/jigsaw-DUST.png",
        "inspectSrc": "assets/static/jigsaw-DUST-inspect.png",
        "f1": 15.1898841,
        "f2": 28.9766931,
        "mode": "rot24",
        "faces": 4548,
        "displayF1": 4.5827541,
        "displayF2": 11.7209908,
        "rot24F1": 15.1898841,
        "rot24F2": 28.9766931
      }
    ]
  },
  {
    "id": "case-closed",
    "name": "Closed drawer",
    "nameZh": "闭合的抽屉",
    "input": "assets/static/case-closed-gt.png",
    "reference": "assets/static/case-closed-gt.png",
    "source": "Authors’ drawer model · Tray closed.",
    "sourceZh": "作者自制抽屉模型 · 托盘闭合。",
    "sourceUrl": null,
    "licenseUrl": null,
    "originalUrl": null,
    "referenceUrl": null,
    "inspectName": null,
    "inspectNameZh": null,
    "inspectReference": null,
    "models": [
      {
        "id": "ASTRA",
        "name": "GPT-6 Astra",
        "src": "assets/static/case-closed-ASTRA.png",
        "inspectSrc": null,
        "f1": 22.7232594,
        "f2": 37.835707,
        "mode": "display",
        "faces": 10296,
        "displayF1": 22.7232594,
        "displayF2": 37.835707,
        "rot24F1": 22.7232594,
        "rot24F2": 37.835707
      },
      {
        "id": "ASTRA63",
        "name": "GPT-6.3 Astra",
        "src": "assets/static/case-closed-ASTRA63.png",
        "inspectSrc": null,
        "f1": 87.9301563,
        "f2": 97.934204,
        "mode": "display",
        "faces": 45600,
        "displayF1": 87.9301563,
        "displayF2": 97.934204,
        "rot24F1": 87.9301563,
        "rot24F2": 97.934204
      },
      {
        "id": "OPUS",
        "name": "Claude Opus 5.6",
        "src": "assets/static/case-closed-OPUS.png",
        "inspectSrc": null,
        "f1": 19.426161,
        "f2": 31.3611782,
        "mode": "display",
        "faces": 4606,
        "displayF1": 19.426161,
        "displayF2": 31.3611782,
        "rot24F1": 19.426161,
        "rot24F2": 31.3611782
      },
      {
        "id": "NEON",
        "name": "Gemini Neon",
        "src": "assets/static/case-closed-NEON.png",
        "inspectSrc": null,
        "f1": 49.1400137,
        "f2": 81.002799,
        "mode": "display",
        "faces": 4322,
        "displayF1": 49.1400137,
        "displayF2": 81.002799,
        "rot24F1": 49.1400137,
        "rot24F2": 81.002799
      },
      {
        "id": "CAS",
        "name": "Code-Any-Shape 4B",
        "src": "assets/static/case-closed-CAS.png",
        "inspectSrc": null,
        "f1": 24.6709393,
        "f2": 54.4841794,
        "mode": "rot24",
        "faces": 3044,
        "displayF1": 24.6709393,
        "displayF2": 54.4841794,
        "rot24F1": 24.6709393,
        "rot24F2": 54.4841794
      },
      {
        "id": "DUST",
        "name": "Dust 2B",
        "src": "assets/static/case-closed-DUST.png",
        "inspectSrc": null,
        "f1": 45.8294376,
        "f2": 63.7386712,
        "mode": "rot24",
        "faces": 3626,
        "displayF1": 21.0586894,
        "displayF2": 36.9480822,
        "rot24F1": 45.8294376,
        "rot24F2": 63.7386712
      }
    ]
  }
];
;
/* exhibit.js */
/* Pipeline Explorer — original procedural teaching models. Requires THREE r160.
   All geometry, lettering, lighting and the environment are constructed locally. */
(function (g) {
'use strict';
g.buildRover = function(){return create(null)};
g.createExhibit = create;
function create(container,initAsset=0,initStage=2) {
 const T=g.THREE, PI=Math.PI, TAU=PI*2, {cos,sin,abs,max,min}=Math;
 const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), Y=V(0,1,0);
 const holder=document.createElement('canvas');
 Object.assign(holder.style,{width:'100%',height:'100%',display:'block',cursor:'grab',touchAction:'none',userSelect:'none'});
 holder.setAttribute('role','img');holder.setAttribute('aria-label','Rotatable 3D model');
 let gl;
 if(container)try{
   const opts={alpha:true,antialias:true,powerPreference:'low-power'};
   const context=holder.getContext('webgl2',opts)||holder.getContext('webgl',opts);
   if(context)gl=new T.WebGLRenderer({...opts,canvas:holder,context});
 }catch(e){gl=null}
 const pen=gl||!container?null:holder.getContext('2d');
 if(container)container.appendChild(holder);
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-4,4,3,-3,.05,85);
 const mat=(color,roughness=.57,metalness=.08,envMapIntensity=.43)=>new T.MeshStandardMaterial({color,roughness,metalness,envMapIntensity,side:T.DoubleSide});
 const orange=mat(0xf76918,.34,.22),rust=mat(0xbd4216,.52,.17),cream=mat(0xf3f1df,.38,.14),white=mat(0xfffef4,.32,.1);
 const carbon=mat(0x242932,.47,.27),dark=mat(0x101620,.56,.12),steel=mat(0x606e78,.35,.64,.86),silver=mat(0xc8cfd0,.29,.7,.9);
 const tire=mat(0x191e25,.89,.03),lug=mat(0x323841,.72,.05),blue=mat(0x1e3850,.35,.29),glass=mat(0x0c1c2e,.105,.67,1.32);
 const amber=mat(0xffaf35,.3,.27),aqua=mat(0x69ede6,.2,.3),cyan=mat(0x137d86,.37,.24);
 aqua.emissive.set(0x208c91);
 const double=[-1,1];
 function artwork(w,h,paint){
  const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex;
 }
 if(gl){
  const sky=artwork(512,256,(c,w,h)=>{
   const a=c.createLinearGradient(0,0,0,h);
   for(const [p,k] of [[0,'#f9fbff'],[.18,'#d3e0eb'],[.44,'#637890'],[.49,'#374553'],[.51,'#192636'],[.64,'#84796c'],[1,'#fbf2d5']])a.addColorStop(p,k);
   c.fillStyle=a;c.fillRect(0,0,w,h);
   for(const [x,y,ww,hh,l] of [[268,39,110,67,.91],[272,109,104,4,.83],[216,55,35,88,.79],[419,51,49,46,.78],[13,54,138,51,.96],[161,119,165,2,.31],[173,56,12,84,.93]]){
    c.fillStyle='rgba(255,255,255,'+l+')'; c.fillRect(x,y,ww,hh);
   }
  });
  sky.mapping=T.EquirectangularReflectionMapping;scene.environment=sky;
  gl.setClearColor(0,0); gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;
  // Orbiting the camera leaves the light and the static model unchanged.
  gl.shadowMap.autoUpdate=false;
  scene.add(new T.HemisphereLight(0xfffaff,0xdcc9b3,.91));
  function light(x,y,z,color,power){const o=new T.DirectionalLight(color,power);o.position.set(x,y,z);scene.add(o);return o}
  const key=light(-3,9,5,0xfff5e3,2.04);key.castShadow=true;key.shadow.mapSize.set(1024,1024);
  Object.assign(key.shadow.camera,{left:-5.7,right:5.7,top:5.7,bottom:-5.7,near:.15,far:26});
  key.shadow.camera.updateProjectionMatrix(); key.shadow.normalBias=.009;key.shadow.bias=-.00025;
  light(6,4,1,0xddeeff,.924);light(2,5,-6,0xfff7e9,1.64);
 }
 function node(parent,x=0,y=0,z=0,rigid=false){
  const obj=new T.Group();obj.position.set(x,y,z);parent.add(obj);obj.userData.joint=rigid;return obj;
 }
 function part(parent,geom,material,x,y,z){
  const m=new T.Mesh(geom,material);m.position.set(x,y,z);parent.add(m);return m
 }
 const cache=new Map();
 function cached(k,make){if(!cache.has(k))cache.set(k,make());return cache.get(k)}
 function roundBox(w,h,d,r){
  if(!r)return new T.BoxGeometry(w,h,d);
  const a=new T.BoxGeometry(1,1,1,5,5,5),pos=a.attributes.position,nor=a.attributes.normal;
  const s=[w*.5,h*.5,d*.5],p=V(),n=V(),v=[0,0,0],c=[0,0,0];r=min(r,...s)*.999;
  for(let i=0;i<pos.count;i++){
   p.fromBufferAttribute(pos,i).toArray(v);
   for(let j=0;j<3;j++){
    const k=v[j];v[j]=Math.sign(k)*(s[j]-r+r*max(0,(abs(k)-.1)*2.5));
    c[j]=max(r-s[j],min(s[j]-r,v[j]))
   }
   n.set(v[0]-c[0],v[1]-c[1],v[2]-c[2]).normalize();
   pos.setXYZ(i,c[0]+r*n.x,c[1]+r*n.y,c[2]+r*n.z);nor.setXYZ(i,n.x,n.y,n.z)
  }
  return a
 }
 function box(p,m,x,y,z,w,h,d,r=0){
  const g=cached(['b',w,h,d,r].join(':'),()=>roundBox(w,h,d,r));return part(p,g,m,x,y,z)
 }
 function ball(p,m,x,y,z,a,b=a,c=a,n=24){
  const g=cached('s'+n,()=>new T.SphereGeometry(1,n,Math.max(8,Math.round(n*.67))));
  const ob=part(p,g,m,x,y,z);ob.scale.set(a,b,c);return ob
 }
 function cylinder(p,m,x,y,z,r,h,axis='y',n=32,top=r){
  const g=cached(['c',r,h,top,n].join(':'),()=>new T.CylinderGeometry(top,r,h,n));
  const ob=part(p,g,m,x,y,z);if(axis==='x')ob.rotation.z=-PI/2;if(axis==='z')ob.rotation.x=PI/2;return ob
 }
 function hoop(p,m,x,y,z,r,wire,axis='z',n=40){
  const g=cached(['o',r,wire,n].join(':'),()=>new T.TorusGeometry(r,wire,8,n));
  const ob=part(p,g,m,x,y,z);if(axis==='x')ob.rotation.y=PI/2;if(axis==='y')ob.rotation.x=PI/2;return ob
 }
 function strut(p,m,a,b,r,n=10){
  const start=V(...a),v=V(...b).sub(start),c=start.addScaledVector(v,.5);
  const o=cylinder(p,m,c.x,c.y,c.z,r,v.length(),'y',n);o.quaternion.setFromUnitVectors(Y,v.normalize());return o
 }
 function pipe(p,m,points,r,n=24){
  const path=new T.CatmullRomCurve3(points.map(q=>V(...q)));
  return part(p,new T.TubeGeometry(path,n,r,7,false),m,0,0,0)
 }
 function plate(p,m,verts,z,depth,bevel=.025){
  const shape=new T.Shape(verts.map(q=>new T.Vector2(...q)));
  const geo=new T.ExtrudeGeometry(shape,{depth:depth-2*bevel,bevelEnabled:!!bevel,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2});
  return part(p,geo,m,0,0,z-depth/2+bevel)
 }
 function label(p,text,x,y,z,w,h,ang=0,color='#fcf9ed'){
  const tex=artwork(512,128,(ctx,W,H)=>{
   ctx.fillStyle=color;ctx.font='900 108px Arial, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.translate(W/2,H/2);ctx.scale((W-8)/ctx.measureText(text).width,1.4);ctx.fillText(text,0,4);
  });
  const m=new T.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.16,depthWrite:false,side:T.FrontSide});
  const o=part(p,new T.PlaneGeometry(w,h),m,x,y,z);o.rotation.y=ang;return o
 }
 function band(p,x,y,z,w,h,d,axis='z',m=white){
  const o=node(p,x,y,z);if(axis==='x')o.rotation.y=PI/2;
  for(let i=0;i<3;i++)box(o,m,(i-1)*w/3,0,0,w*.17,h,d).rotation.z=-.38
 }
 // Merge the static pieces on each rigid link. Joints retain independent transforms.
 const links=[],base=[];
 function* bake(root){
  const linked=[],materials=new Map();
  function walk(o,M){
   o.updateMatrix();const a=M.clone().multiply(o.matrix);
   if(o.userData.joint){linked.push([o,a]);return}
   if(o.isMesh){if(!materials.has(o.material))materials.set(o.material,[]);materials.get(o.material).push([o.geometry,a])}
   for(const c of o.children)walk(c,a)
  }
  for(const c of root.children)walk(c,new T.Matrix4());
  root.clear();
  root.userData.meshes=[];links.push(root);
  for(const [m,items] of materials){
   let nv=0,ni=0;
   for(const [o] of items){nv+=o.attributes.position.count;ni+=o.index?o.index.count:o.attributes.position.count}
   const positions=new Float32Array(nv*3),normals=new Float32Array(nv*3),uv=new Float32Array(nv*2),ix=nv<65535?new Uint16Array(ni):new Uint32Array(ni);
   const a=V(),b=V();let off=0,f=0;
   for(const [o,M] of items){
    const N=new T.Matrix3().getNormalMatrix(M),v=o.attributes.position,normal=o.attributes.normal;
    for(let i=0;i<v.count;i++){
     a.fromBufferAttribute(v,i).applyMatrix4(M).toArray(positions,3*(i+off));
     b.fromBufferAttribute(normal,i).applyNormalMatrix(N).toArray(normals,3*(i+off))
    }
    if(o.attributes.uv)uv.set(o.attributes.uv.array,off*2);
    const id=o.index?o.index.array:null;
    for(let j=0;j<(id?id.length:v.count);j++)ix[f++]=off+(id?id[j]:j);
    off+=v.count;
   }
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.BufferAttribute(positions,3));geo.setAttribute('normal',new T.BufferAttribute(normals,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setIndex(new T.BufferAttribute(ix,1));
   const ob=part(root,geo,m,0,0,0);ob.castShadow=!m.map;ob.receiveShadow=true;
   ob.matrixAutoUpdate=false;ob.userData.finish=m;root.userData.meshes.push(ob);base.push(ob);
   yield
  }
  for(const [ob,M] of linked){M.decompose(ob.position,ob.quaternion,ob.scale);root.add(ob);yield* bake(ob)}
 }


 function rover(root){
  const wheels=[],arms=[];
  const body=node(root,0,0,0,true);
  // Recessed battery enclosure, bevelled armour, independently sprung wheel carriers.
  box(body,carbon,0,1.28,0,4.27,.54,2.02,.14);
  box(body,dark,0,1.55,0,4.62,.22,2.34,.08);
  const hull=[[-2.31,1.72],[-2.31,2.03],[-1.99,2.31],[1.78,2.31],[2.32,2.02],[2.32,1.73],[2.15,1.62],[-2.17,1.62]];
  plate(body,orange,hull,0,2.27,.065);
  box(body,carbon,-.08,2.34,0,3.67,.095,2.04,.045);
  box(body,cream,-.08,2.395,0,3.59,.055,1.97,.025);
  for(const side of double){
   const wall=node(body,0,0,0);wall.rotation.y=side===1?0:PI;
   box(wall,rust,-.12,1.974,1.136,2.95,.562,.028,.014);
   box(wall,orange,-.14,1.971,1.162,2.86,.504,.049,.023);
   box(wall,carbon,-1.23,1.969,1.194,.66,.397,.043,.021);
   for(let j=0;j<7;j++)box(wall,steel,-1.48+j*.084,1.965,1.22,.037,.302,.041).rotation.z=-.15;
   label(wall,'ARES',-.264,1.985,1.196,.88,.265);
   box(wall,cream,.475,1.978,1.192,.018,.314,.015);
   label(wall,'07',.894,1.982,1.199,.466,.331);
   for(const s of double){
    box(wall,carbon,s*1.652,1.96,1.143,.187,.583,.078,.034);
    for(const h of [1.8,2.13])cylinder(wall,silver,s*1.652,h,1.193,.047,.048,'z',6);
   }
   band(wall,1.954,1.922,1.14,.284,.207,.015);
   const z=side*1.57;
   for(let i=-1;i<2;i++){
    const x=1.985*i,carrier=node(root,x,.813,z,true),wheel=node(carrier,0,0,0,true);
    wheels.push({carrier,wheel,i,side});
    const out=node(wheel);if(side<0)out.rotation.y=PI;
    cylinder(out,tire,0,0,0,.737,.575,'z',48);
    for(const d of double)hoop(out,tire,0,0,d*.271,.638,.105,'z',52);
    for(let j=0;j<28;j++){
     const a=TAU*j/28,t=node(out,.739*cos(a),.739*sin(a),0);
     t.rotation.z=a;
     for(const s of double){
      const lugPart=box(t,lug,.017,0,s*.167,.103,.102,.345);
      lugPart.rotation.x=s*.32;
      box(t,tire,-.057,s*.027,s*.321,.16,.099,.066).rotation.x=s*.22
     }
    }
    cylinder(out,carbon,0,0,.336,.505,.074,'z',48);
    hoop(out,lug,0,0,.364,.566,.023);
    hoop(out,steel,0,0,.378,.456,.049);
    cylinder(out,dark,0,0,.38,.412,.028,'z');
    cylinder(out,orange,0,0,.395,.307,.094,'z',32,.287);
    for(let j=0;j<8;j++){
     const a=TAU*j/8;
     const spoke=box(out,steel,.347*cos(a),.347*sin(a),.407,.137,.068,.061);
     spoke.rotation.z=a;
     cylinder(out,carbon,.237*cos(a),.237*sin(a),.454,.038,.033,'z',6)
    }
    cylinder(out,silver,0,0,.457,.163,.064,'z',12);
    cylinder(out,carbon,0,0,.5,.113,.045,'z',8);
    cylinder(out,cream,0,0,.527,.049,.03,'z',8);
    const sign=i||-1;
    const pivot=x-.52*sign,axle=node(root,pivot,1.43,side*1.244,true);
    arms.push({axle,i,sign,side});
    cylinder(carrier,steel,0,0,-side*.32,.144,.52,'z',16);
    strut(axle,steel,[0,0,0],[.52*sign,-.62,0],.081);
    cylinder(axle,orange,0,0,0,.15,.14,'z',16);
    cylinder(axle,silver,0,0,side*.091,.074,.065,'z',6)
   }
  }
  for(const side of double){
   box(body,carbon,2.37,1.892,.737*side,.095,.302,.496,.046);
   box(body,white,2.427,1.904,.738*side,.045,.163,.355,.022);
   for(let j=-1;j<=1;j++)box(body,silver,2.452,1.904,.738*side+j*.107,.018,.152,.009);
   box(body,orange,2.205,1.335,.72*side,.25,.225,.253,.07);
   hoop(body,steel,2.387,1.297,.72*side,.134,.033);
   cylinder(body,carbon,-1.92,2.325,.815*side,.137,.107);
   cylinder(body,amber,-1.92,2.43,.815*side,.101,.115);
   const loop=side*.962;
   pipe(body,steel,[[-1.65,2.4,loop],[-1.58,2.56,loop],[.25,2.56,loop],[.32,2.4,loop]],.031);
  }
  box(body,dark,2.37,1.903,0,.064,.296,.86,.03);
  for(let i=-2;i<=2;i++)box(body,steel,2.408,1.903+i*.048,0,.035,.02,.758);
  box(body,carbon,2.342,1.545,0,.25,.147,2.108,.064);
  band(body,2.471,1.552,0,.433,.108,.014,'x',amber);
  // Solar bus and rear communications array.
  box(body,steel,-.407,2.451,.08,1.553,.094,1.443,.03);
  for(let i=0;i<6;i++)for(let j=0;j<4;j++)box(body,blue,-1.031+.247*i,2.504,-.428+.338*j,.23,.022,.323);
  for(let j=0;j<6;j++)box(body,silver,-1.031+.247*j,2.516,.08,.008,.009,1.334);
  cylinder(body,carbon,-1.428,2.545,-.515,.23,.282);
  cylinder(body,silver,-1.428,2.723,-.515,.157,.251);
  const dish=node(body,-1.446,2.821,-.515);dish.rotation.x=.74;dish.rotation.z=.54;
  const profile=[];for(let i=0;i<=10;i++)profile.push(new T.Vector2(i*.051,.222*(i/10)**2));
  part(dish,new T.LatheGeometry(profile,48),cream,0,0,0);hoop(dish,silver,0,.223,0,.511,.022,'y',48);
  for(let i=0;i<3;i++)strut(dish,steel,[.475*cos(i*TAU/3),.212,.475*sin(i*TAU/3)],[0,.484,0],.013);
  cylinder(dish,rust,0,.47,0,.082,.13,'y',16);
  cylinder(dish,cream,0,.556,0,.06,.05,'y',16);
  cylinder(body,carbon,-1.523,2.546,.652,.105,.289);
  cylinder(body,steel,-1.523,3.291,.652,.022,1.4,'y',12);
  for(const h of [2.842,3.682,3.947])cylinder(body,orange,-1.523,h,.652,.037,.074,'y',12);
  // Mast, cable loom, articulated stereo optics.
  const mast=node(body,1.115,2.426,0);
  cylinder(mast,carbon,0,.084,0,.409,.159);
  cylinder(mast,silver,0,.221,0,.303,.136);
  cylinder(mast,orange,0,.33,0,.267,.086);
  box(mast,cream,0,.823,0,.304,1.033,.32,.055);
  box(mast,steel,.102,.806,.167,.077,.91,.044);
  for(let j=0;j<3;j++)pipe(mast,j===1?orange:carbon,[[-.192,.265,.07*j],[-.291,.446,.07*j],[-.305,1.09,.07*j],[-.175,1.211,.07*j]],.028);
  cylinder(mast,carbon,0,1.208,0,.295,.167);
  cylinder(mast,steel,0,1.325,0,.251,.096);
  const pan=node(mast,0,1.389,0,true);
  box(pan,rust,0,.017,0,.435,.136,.938,.055);
  for(const side of double){
   box(pan,orange,0,.204,side*.404,.389,.427,.104,.048);
   cylinder(pan,carbon,0,.335,side*.47,.125,.089,'z',20);
  }
  const head=node(pan,0,.333,0,true);
  box(head,cream,.04,.091,0,.615,.605,1.252,.113);
  box(head,dark,.349,.084,0,.09,.472,1.13,.043);
  box(head,orange,.089,.37,0,.724,.112,1.28,.051);
  for(const side of double){
   const z=.302*side;
   cylinder(head,steel,.397,.088,z,.211,.092,'x',40);
   cylinder(head,carbon,.466,.088,z,.178,.118,'x',40);
   hoop(head,blue,.528,.088,z,.138,.024,'x');
   ball(head,glass,.525,.088,z,.043,.131,.131);
   cylinder(head,orange,.544,.088,z,.147,.016,'x',32);
   ball(head,glass,.553,.088,z,.032,.128,.128);
   ball(head,aqua,.584,.127,z-.042,.008,.026,.029,12);
   cylinder(head,steel,-.004,.096,.639*side,.174,.052,'z');
   cylinder(head,carbon,-.004,.096,.678*side,.123,.044,'z');
   cylinder(head,orange,-.004,.096,.705*side,.064,.031,'z')
  }
  box(head,cyan,.401,.104,0,.029,.214,.087,.014);
  for(let j=0;j<3;j++)box(head,aqua,.423,.032+j*.068,0,.026,.024,.059);
  return {root,wheels,arms,body,pan,head,yaw:.83,pitch:.375,margin:.895,shadow:[2.78,2.06],spots:wheels.map(w=>[w.i*1.985,w.side*1.57,.89,.465]),
   pose(t,on){
    const a=on?1:0;
    for(const {carrier,wheel,i,side} of wheels){
     carrier.position.y=.813+a*(.05+.05*sin(3.7*t+i*2+side));
     wheel.rotation.z=on?-t*1.54:0;
    }
    for(const {axle,i,sign,side} of arms)axle.rotation.z=a*sign*.105*sin(t*3.7+i*2+side);
    body.position.y=a*.048*sin(3.7*t);body.rotation.z=a*.039*sin(2.4*t);
    pan.rotation.y=-.575+a*.682*sin(t*1.19);
    head.rotation.z=.052+a*(.055+.174*sin(t*1.9))
   }}
 }


 function explorer(root){
  const fabric=mat(0xf67421,.67,.03),rib=mat(0x373d43,.79,.04),seal=mat(0x272e37,.56,.22);
  const visor=mat(0x101e33,.14,.63,1.05);
  function padded(p,m,x,y,z,w,h,d,e=.78){
   const front=p===head&&w>1;
   const geo=cached('pad'+e+'v'+front,()=>{
    const q=front?new T.SphereGeometry(1,72,48).rotateX(PI*.5):new T.SphereGeometry(1,48,32),v=q.attributes.position,n=q.attributes.normal;
    const power=(k,r)=>Math.sign(k)*Math.pow(abs(k),r);
    for(let i=0;i<v.count;i++){
     const a=V().fromBufferAttribute(v,i).toArray();
     v.setXYZ(i,...a.map(k=>power(k,e)));n.setXYZ(i,...V(...a.map(k=>power(k,2-e))).normalize().toArray())
    }
    return q
   });
   const o=part(p,geo,m,x,y,z);o.scale.set(w,h,d);return o
  }
  function cuff(p,m,y,r,h){return cylinder(p,m,0,y,0,r,h,'y',36)}
  // The pelvis carries both hip joints. The torso swings separately.
  const hips=node(root,0,1.445,0,true),body=node(hips,0,.112,0,true),head=node(body,0,2.27,.054,true);
  padded(hips,fabric,0,.094,0,.727,.387,.505);
  padded(body,fabric,0,.626,0,.743,.761,.529,.8);
  const pack=node(body,0,.827,-.635);
  box(pack,cream,0,0,0,1.513,1.852,.664,.197);
  box(pack,steel,0,.005,-.32,1.245,1.534,.106,.052);
  box(pack,white,0,.229,-.398,1.204,.995,.126,.059);
  label(pack,'ARES',0,.296,-.466,.828,.278,PI,'#35465a');
  box(pack,orange,0,-.318,-.4,1.132,.115,.105);
  for(let i=0;i<4;i++)box(pack,carbon,0,-.47-i*.06,-.394,.862,.035,.102);
  for(const d of double){
   const tank=node(pack,.785*d,.009,-.048);
   cylinder(tank,silver,0,0,0,.164,1.186);
   for(const k of double){
    ball(tank,cream,0,k*.584,0,.164,.162,.164);
    cuff(tank,steel,k*.45,.183,.103);cuff(tank,orange,k*.336,.178,.106);
   }
   box(tank,cream,0,0,0,.337,.491,.332,.14)
  }
  strut(pack,steel,[-.756,.697,-.092],[-.982,1.38,-.287],.031,14);
  strut(pack,orange,[-.971,1.337,-.272],[-1.008,1.448,-.303],.058,14);
  // Suit seams, harness and life-support console.
  padded(body,seal,0,.056,0,.752,.158,.513,.48);
  box(body,silver,0,.073,.546,.476,.246,.148,.055);
  box(body,carbon,0,.073,.634,.339,.122,.04,.02);
  band(body,0,.076,.658,.234,.072,.016,'z',amber);
  for(const side of double){
   const x=side*.422;
   box(body,cream,x,.19,.475,.236,.317,.172,.049);
   box(body,silver,x,.253,.585,.229,.083,.053,.022);
   pipe(body,cream,[[x*1.15,1.172,-.249],[x*1.17,1.263,.17],[x*1.23,1.045,.365],[x,.696,.458],[x,.283,.337]],.086);
   box(body,steel,side*.487,.942,.451,.209,.197,.101,.034);
   box(body,dark,side*.487,.942,.508,.153,.081,.022,.009);
   pipe(body,carbon,[[side*.425,.539,.52],[side*.673,.362,.537],[side*.724,.236,.229],[side*.766,.327,-.64]],.061);
   cylinder(body,silver,x,.563,.501,.096,.188,'x',8)
  }
  box(body,carbon,0,.694,.525,.849,.648,.223,.108);
  box(body,cream,0,.715,.603,.844,.612,.148,.068);
  box(body,blue,0,.811,.693,.638,.228,.048,.022);
  label(body,'07',-.171,.822,.726,.217,.147,0,'#e0f7fc');
  for(let j=0;j<3;j++)box(body,j===2?orange:aqua,.041+j*.085,.78,.723,.048,.051+j*.037,.026);
  for(let j=0;j<4;j++)box(body,[orange,steel,steel,amber][j],-.225+j*.147,.549,.694,.111,.089,.065,.024);
  cuff(body,cream,1.156,.624,.16);cuff(body,seal,1.252,.703,.14);
  hoop(body,silver,0,1.312,0,.706,.054,'y');
  // A convex visor set into an enamel shell, with two reflected highlights.
  padded(head,cream,0,.013,-.017,1.187,1.142,1.091,.91);
  padded(head,orange,0,.004,.279,1.179,1.032,.952,.868);
  padded(head,seal,0,-.016,.454,1.127,.906,.853,.75);
  padded(head,steel,0,-.021,.519,1.097,.868,.837,.75);
  padded(head,visor,0,-.027,.568,1.057,.833,.834,.75);
  for(const d of double){
   const ear=node(head,d*1.076,-.032,.035);
   for(const [off,r,h,m] of [[.044,.477,.207,seal],[.173,.428,.165,steel],[.274,.391,.131,cream],[.346,.299,.066,orange],[.387,.162,.048,steel],[.418,.074,.032,carbon]]){
    cylinder(ear,m,d*off,0,0,r,h,'x',40)
   }
   for(let j=0;j<4;j++)cylinder(ear,carbon,d*.378,.241*cos(j*PI/2),.241*sin(j*PI/2),.023,.036,'x',6);
   const eyep=padded(head,aqua,.339*d,-.046,1.386,.054,.158,.023,.764);
   eyep.rotation.y=.162*d
  }
  box(head,cream,0,.967,.269,.685,.267,.475,.112);
  box(head,carbon,0,.978,.529,.501,.168,.088,.041);
  box(head,white,0,.981,.582,.399,.079,.036,.016);
  for(const d of double)box(head,orange,.393*d,.952,.136,.065,.227,.591,.031).rotation.z=-.32*d;
  pipe(head,aqua,[[-.123,-.244,1.384],[0,-.283,1.38],[.123,-.244,1.384]],.017);
  const legs=[],arms=[];
  for(const side of double){
   const leg=node(hips,.371*side,0,0,true),knee=node(leg,0,-.593,0,true),boot=node(knee,0,-.563,0,true);
   legs.push({side,leg,knee,boot});
   padded(leg,fabric,0,-.262,0,.342,.381,.357);
   box(leg,rust,side*.266,-.274,.092,.17,.245,.311,.064);
   box(leg,orange,side*.294,-.248,.092,.177,.201,.311,.055);
   cuff(leg,cream,-.362,.335,.083);
   for(let j=0;j<3;j++)cuff(leg,j===1?rib:seal,-.469-j*.071,.325-j*.009,.067);
   ball(knee,seal,0,-.022,.003,.315,.211,.309);
   box(knee,cream,0,-.023,.295,.496,.349,.187,.093);
   box(knee,silver,0,-.014,.388,.294,.076,.022,.01);
   padded(knee,orange,0,-.301,-.01,.324,.316,.334);
   cuff(knee,steel,-.41,.335,.084);cuff(knee,cream,-.513,.345,.141);
   padded(boot,cream,0,-.047,.094,.344,.236,.482,.63);
   box(boot,seal,0,-.209,.102,.73,.161,1.01,.076);
   box(boot,steel,0,-.112,.394,.71,.149,.421,.067);
   box(boot,rib,0,-.101,.592,.521,.099,.058,.027);
   for(let j=-2;j<=2;j++)box(boot,carbon,0,-.28,j*.178+.098,.642,.041,.112);
   const upper=node(body,side*.74,.972,.033,true),lower=node(upper,0,-.687,0,true),hand=node(lower,0,-.554,0,true);
   arms.push({upper,lower,hand,side});
   padded(upper,fabric,0,-.268,0,.303,.48,.311);
   padded(upper,cream,0,-.056,0,.345,.314,.356);
   cuff(upper,orange,-.185,.343,.075);
   cylinder(upper,blue,side*.328,-.022,0,.157,.048,'x',36);
   cylinder(upper,amber,side*.354,-.022,0,.107,.024,'x',36);
   for(let j=0;j<3;j++)cuff(upper,rib,-.534-j*.063,.264,.056);
   ball(lower,seal,0,0,0,.266,.236,.271);
   padded(lower,fabric,0,-.241,0,.271,.316,.286);
   cuff(lower,cream,-.339,.284,.107);cuff(lower,steel,-.455,.257,.102);cuff(lower,seal,-.526,.229,.056);
   padded(hand,cream,0,-.106,0,.237,.212,.235);
   padded(hand,carbon,0,-.257,.025,.211,.167,.214);
   for(let j=0;j<4;j++)ball(hand,cream,-side*.028,-.285,-.13+j*.092,.186,.134,.056,14);
   ball(hand,cream,-side*.142,-.131,.178,.121,.163,.118,16)
  }
  return {feet:legs.map(v=>v.boot),yaw:.531,pitch:.183,margin:.89,shadow:[1.512,.994],spots:[[-.38,.096,.69,.759],[.38,.096,.69,.759]],
   pose(t,on){
    const a=on?1:0,phi=t*3.95;
    hips.position.y=on?1.355+.076*sin(phi)**2:1.462;
    hips.position.x=a*.071*sin(phi);
    body.rotation.y=.026+a*.123*sin(phi);
    head.rotation.y=.104+a*(.117+.221*sin(1.81*t));
    head.rotation.z=-.041+a*.053*cos(phi);
    for(const {leg,knee,boot,side} of legs){
     const q=phi+(side===1?0:PI);
     // Sagittal two-link IK. The support foot stays on the ground throughout stance.
     const step=.413*cos(q),height=hips.position.y-.302-.205*max(0,-sin(q));
     const angle=Math.acos(max(-1,min(1,(step*step+height*height-.593**2-.563**2)/(2*.593*.563))));
     leg.rotation.z=side*.058;
     leg.rotation.x=on?-Math.atan2(step,height)-Math.atan2(.563*sin(angle),.593+.563*cos(angle)):-.059;
     knee.rotation.x=on?angle:.121;
     boot.rotation.x=-leg.rotation.x-knee.rotation.x;
     boot.rotation.z=-leg.rotation.z;boot.rotation.y=side*.132
    }
    for(const {upper,lower,hand,side} of arms){
     const wave=side===1?a*(.5+.5*cos(t*1.41)):0;
     upper.rotation.z=side*(.195+.099*(side===1?1:.15)+.165*a+wave*1.16);
     upper.rotation.x=.072+a*.395*side*cos(phi)*(1-wave);
     lower.rotation.x=-.378-.199*a;
     lower.rotation.z=side*(-.103+wave*1.12);
     hand.rotation.z=side*.114+wave*.355*sin(7.4*t)
    }
   }}
 }


 function outpost(root){
  const coral=mat(0xb16241,.97,.01),cliff=mat(0x785044,.98,.01),shadowRock=mat(0x4d3f3a,1,.01);
  const sand=mat(0xca8762,.96,.02),blush=mat(0xab6549,.96,.01),rock=mat(0x95604a,.96,.01);
  const pane=mat(0x214356,.22,.48,1.28);
  let seed=5189;
  function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  // A continuous faceted, stratified butte. All tiers share the same rim vertices.
  const rim=[[-3.42,-.85],[-3.27,.33],[-2.77,1.39],[-2.37,2.32],[-1.18,2.53],[-.25,2.97],[.88,2.75],[1.97,2.67],[2.7,1.76],[3.52,.63],[3.18,-.73],[2.58,-2.03],[1.27,-2.54],[.43,-2.76],[-.86,-2.57],[-2.24,-2.34],[-2.92,-1.84]];
  const layers=[[0,.798],[.323,.924],[.579,.98],[.718,1],[.934,.974],[1,.914]].map(([y,s],j)=>
   rim.map(([x,z],i)=>[x*s+(j===5?0:.167*(random()-.5)),y+(j===5||!j?0:.142*(random()-.5)),z*s+(j===5?0:.154*(random()-.5))]));
  function tri(p,m,a,b,c){
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c],3));geo.computeVertexNormals();
   part(p,geo,m,0,0,0)
  }
  for(let i=0;i<rim.length;i++){
   const j=(i+1)%rim.length;
   for(let h=0;h<5;h++){
    const a=layers[h][i],b=layers[h][j],c=layers[h+1][j],d=layers[h+1][i],m=[cliff,rock,coral,blush,sand][h];
    tri(root,m,b,a,c);tri(root,h===0?shadowRock:m,c,a,d)
   }
   tri(root,sand,[0,1,0],layers[5][i],layers[5][j]);tri(root,cliff,[0,0,0],layers[0][j],layers[0][i])
  }
  function boulder(x,z,w,h,d,m){
   const geo=new T.DodecahedronGeometry(1,0),pos=geo.attributes.position,spin=random()*TAU;
   for(let i=0;i<pos.count;i++){
    const v=V().fromBufferAttribute(pos,i);
    const l=.94+.1*sin(5*v.x+8*v.y+3*v.z+spin),k=1-.241*v.y;
    pos.setXYZ(i,(v.x*l*k-.2*v.y)*w,max(v.y*l*h,-1-.151*h),v.z*l*k*d)
   }
   geo.computeVertexNormals();
   const stone=part(root,geo,m,x,1+.151*h,z);
   stone.rotation.y=random()*.8-.4
  }
  for(const args of [[-2.24,-1.28,.854,2.47,.839,rock],[-1.53,-1.875,.735,2.98,.63,blush],[-2.765,-.522,.694,2.032,.745,coral],[-.522,-1.811,.68,1.352,.814,cliff],[1.85,-1.834,.701,2.04,.711,rock],[2.424,-1.22,.578,1.237,.659,coral],[2.555,-.83,.497,.562,.442,blush],[-2.579,.801,.521,.514,.45,rock],[-2.034,1.542,.57,.719,.414,coral],[-1.502,1.919,.529,.324,.376,blush],[1.861,1.955,.341,.436,.325,coral]])boulder(...args);
  for(let i=0;i<92;i++){
   const a=random()*TAU,r=.706+.25*random(),x=3.13*cos(a)*r,z=2.552*sin(a)*r;
   if(x>-.65&&x<1.17&&z>0)continue;
   const h=.048+.143*random()**2;
   boulder(x,z,h*1.21,h*.78,h,[rock,blush,cliff,coral][i%4])
  }
  // Main habitat on a raised service foundation. The doorway is an actual recess.
  const base=node(root,.126,1,-.405);
  box(base,carbon,0,.207,0,3.14,.413,2.47,.166);
  box(base,steel,0,.404,0,3.282,.192,2.615,.086);
  box(base,cream,0,1.404,-.197,3.032,1.928,2.011,.234);
  box(base,white,0,2.095,0,3.126,.687,2.447,.189);
  box(base,orange,0,2.31,0,3.227,.433,2.552,.137);
  box(base,cream,0,2.612,0,3.163,.226,2.486,.101);
  box(base,steel,0,2.739,0,2.816,.132,2.199,.062);
  for(const side of double){
   box(base,cream,1.122*side,1.209,1.015,.843,1.63,.451,.088);
   box(base,orange,1.376*side,.751,1.256,.268,.475,.079,.035);
   for(let j=0;j<4;j++)box(base,carbon,side*1.139,1.122+j*.094,1.25,.474,.051,.035);
   box(base,carbon,1.57*side,1.572,-.012,.174,.712,2.089,.083);
   for(let j=-1;j<=1;j++){
    box(base,pane,side*1.674,1.579,j*.648,.083,.526,.58,.04);
    box(base,cyan,side*1.721,1.391,j*.648,.025,.039,.427)
   }
   box(base,orange,side*1.582,.783,-.027,.129,.437,1.887,.058);
   box(base,cream,side*1.674,.781,-.103,.115,.345,1.198,.039);
   for(let j=0;j<8;j++)box(base,steel,side*1.74,.774,-.541+j*.12,.025,.227,.05);
   pipe(base,silver,[[side*1.156,.34,-1.19],[side*1.462,.559,-1.26],[side*1.461,1.783,-1.261],[side*1.309,2.113,-1.21]],.069)
  }
  label(base,'ARES   07',0,2.313,1.281,1.414,.246);
  band(base,1.628,2.301,.548,.572,.222,.036,'x');
  const doors=[];
  box(base,dark,0,1.172,.831,1.512,1.572,.054);
  box(base,blue,0,1.383,.872,.732,.652,.027);
  for(let j=-2;j<=2;j++)box(base,aqua,0,1.391+j*.088,.894,.473,.021,.011);
  for(const s of double){
   const door=node(base,s*.347,1.193,1.023,true);doors.push({door,s});
   box(door,orange,0,0,0,.691,1.423,.105,.044);
   box(door,rust,s*.054,0,.068,.172,1.355,.033,.016);
   box(door,blue,0,.235,.097,.448,.403,.063,.028);
   box(door,pane,0,.231,.134,.341,.287,.023);
   box(door,white,0,-.279,.117,.646,.101,.043);
   box(door,carbon,-s*.248,-.129,.154,.085,.274,.079,.027);
   box(base,carbon,s*.731,1.147,1.238,.134,1.413,.21,.064);
   box(base,amber,s*.731,1.521,1.355,.048,.292,.053,.023);
   box(base,cream,1.126*s,1.706,1.24,.443,.355,.128,.035);
   box(base,blue,s*1.126,1.722,1.318,.35,.21,.053,.023);
   box(base,aqua,s*1.126,1.711,1.353,.252,.069,.034)
  }
  box(base,carbon,0,1.939,1.214,1.576,.269,.22,.073);
  box(base,white,0,1.976,1.319,1.32,.072,.054,.022);
  box(base,carbon,0,.41,1.642,1.721,.15,1.013,.059);
  for(let i=0;i<6;i++)box(base,steel,0,.498,1.31+i*.148,1.595,.041,.118);
  for(let i=0;i<4;i++){
   box(base,carbon,0,.347-i*.112,2.159+.19*i,1.316,.134,.231,.027);
   box(base,silver,0,.417-i*.112,2.168+.19*i,1.376,.049,.201);
   box(base,orange,0,.384-i*.112,2.273+.19*i,1.278,.051,.034)
  }
  for(const s of double){
   const x=s*.716;
   for(const z of [1.441,2.028])strut(base,steel,[x,.421,z],[x,.86,z],.032);
   strut(base,steel,[x,.083,2.681],[x,.489,2.681],.031);
   pipe(base,orange,[[x,.869,1.312],[x,.899,1.934],[x,.847,2.144],[x,.482,2.706]],.039)
  }
  // Service side. The heat exchanger sits between the vertical utility runs.
  const service=node(base,0,0,-1.226);service.rotation.y=PI;
  box(service,carbon,0,1.205,.022,2.166,1.219,.158,.077);
  for(const sign of double){
   box(service,cream,sign*.52,1.194,.11,.964,1.091,.111,.05);
   box(service,steel,sign*.52,1.359,.173,.779,.523,.058,.027);
   for(let i=0;i<5;i++)box(service,carbon,sign*.52,1.19+i*.079,.211,.693,.042,.039);
   box(service,orange,sign*.52,.912,.178,.772,.211,.071,.033);
   band(service,sign*.52,.903,.22,.352,.127,.014)
  }
  box(service,cream,0,1.925,.073,1.778,.147,.166,.058);
  for(let i=-1;i<=1;i++)box(service,blue,i*.414,2.314,.059,.265,.172,.079,.039);
  // Pressure vessel, inspection ladder, external coolant plumbing.
  const tank=node(root,-1.821,.992,.355);
  cylinder(tank,cream,0,.843,0,.599,1.594,'y',32);
  ball(tank,cream,0,1.637,0,.594,.322,.594);
  for(let i=0;i<3;i++)cylinder(tank,i===1?orange:steel,0,.24+.595*i,0,.624,i===1?.245:.076);
  for(const x of [-.189,.189])strut(tank,carbon,[x,.024,.615],[x,1.744,.615],.025);
  for(let j=0;j<9;j++)strut(tank,silver,[-.19,.194*j+.134,.626],[.19,.194*j+.134,.626],.023);
  for(let j=0;j<2;j++)pipe(tank,j?orange:steel,[[.027,1.919,-.204*j],[.145,2.242,-.198*j],[.558,2.266,-.198*j],[.756,2.26,-.198*j]],.053);
  for(const d of double){
   box(base,cream,.17,2.841,d*.701,1.231,.164,.524,.063);
   for(let i=0;i<7;i++)box(base,steel,-.298+i*.144,2.929,d*.701,.08,.022,.387);
  }
  // Rotating tracking antenna and a smaller instrument mast.
  cylinder(base,carbon,.694,2.921,.061,.359,.366);
  cylinder(base,cream,.694,3.167,.061,.281,.284);
  cylinder(base,orange,.694,3.328,.061,.323,.115);
  const tracking=node(base,.694,3.416,.061,true),dish=node(tracking,0,.438,0);
  strut(tracking,steel,[0,-.04,-.14],[0,.39,-.05],.075,16);
  dish.rotation.x=.928;
  const profile=[];for(let i=0;i<=12;i++)profile.push(new T.Vector2(i*.066,.285*(i/12)**2));
  part(dish,new T.LatheGeometry(profile,56),white,0,0,0);
  hoop(dish,orange,0,.285,0,.797,.028,'y',56);
  for(let j=0;j<3;j++){
   const a=TAU*j/3;
   strut(dish,steel,[.754*sin(a),.256,.754*cos(a)],[0,.606,0],.019)
  }
  cylinder(dish,orange,0,.586,0,.107,.218);
  cylinder(dish,carbon,0,.697,0,.088,.072);
  const mast=node(base,-.969,2.792,.477);
  cylinder(mast,steel,0,.778,0,.048,1.584);
  cylinder(mast,white,0,.156,0,.208,.32);
  for(let i=0;i<4;i++)cylinder(mast,orange,0,.336+i*.272,0,.065,.134);
  for(const s of double)strut(mast,silver,[s*.268,0,-.285],[0,.936,0],.026);
  cylinder(mast,carbon,0,1.531,0,.124,.223);
  cylinder(mast,amber,0,1.69,0,.092,.157);
  box(mast,silver,0,1.169,0,.645,.074,.09);
  for(const x of [-.267,.267])box(mast,orange,x,1.244,0,.118,.151,.092);
  // Freestanding photovoltaic panels and shielded utility cable.
  for(const z of [-.22,.898]){
   const stand=node(root,2.321,1.386,z);
   cylinder(stand,steel,0,-.17,0,.069,.424);
   cylinder(stand,carbon,0,-.335,0,.226,.145);
   const panel=node(stand,0,.121,0);panel.rotation.z=-.501;
   box(panel,silver,0,0,0,1.239,.097,.963,.039);
   for(let i=0;i<4;i++)for(let j=0;j<3;j++)box(panel,blue,-.448+i*.296,.064,-.302+.302*j,.273,.052,.283)
  }
  pipe(root,carbon,[[1.634,1.33,-.522],[1.789,1.117,-.258],[2.277,1.055,-.216],[2.378,1.022,.874]],.029);
  return {yaw:.565,pitch:.372,margin:.886,shadow:[3.806,3.021],spots:[[0,0,3.582,2.689]],
   pose(t,on){
    tracking.rotation.y=.324+(on?t*1.385:0);
    for(const {door,s} of doors)door.position.x=s*(.347+(on?.648*(.5-.5*cos(1.651*t))**.76:0))
   }}
 }


 if(!container){
  const obj=rover(new T.Group());for(const _ of bake(obj.root)){}obj.pose(0,false);obj.root.updateMatrixWorld(true);
  return obj;
 }


 // Offline Canvas2D path for WebGL-disabled machines. Reuse the same rigid links,
 // projected triangles and sampled vertices. A depth buffer removes hidden lines.
 function software(){
  const w=holder.width,h=holder.height,ctx=pen;
  cam.updateMatrixWorld();obj.root.updateMatrixWorld(true);
  const sceneToScreen=new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
  const zbuf=new Float32Array(w*h).fill(Infinity),im=ctx.createImageData(w,h),rgb=im.data;
  const p=V(),q=V(),color=new T.Color();
  function projection(o){
   const M=new T.Matrix4().multiplyMatrices(sceneToScreen,o.matrixWorld),geom=o.geometry,v=geom.attributes.position;
   const p3=new Float32Array(v.count*3);
   for(let j=0;j<v.count;j++){
    p.fromBufferAttribute(v,j).applyMatrix4(M);p3[j*3]=(1+p.x)*w/2;p3[j*3+1]=(1-p.y)*h/2;p3[j*3+2]=p.z;
   }
   return p3
  }
  const L=V(-.416,.807,.483).normalize(),H=V().subVectors(cam.position,obj.target).normalize().add(L).normalize();
  for(const mesh of obj.base){
   if(!mesh.visible)continue;
   const finish=mesh.userData.finish;
   const g=mesh.geometry,id=g.index.array,uv=g.attributes.uv;
   const flat=stage===1,normal=g.attributes.normal,nmat=new T.Matrix3().getNormalMatrix(mesh.matrixWorld);
   const xy=projection(mesh),tone=new Float32Array(normal.count);
   const tex=finish.map&&finish.map.image;
   if(tex&&!mesh.userData.alpha)mesh.userData.alpha=tex.getContext('2d').getImageData(0,0,tex.width,tex.height).data;
   const image=mesh.userData.alpha;
   color.copy(flat?lineFill.color:finish.color).convertLinearToSRGB();
   if(!flat&&!tex&&stage>1)for(let j=0;j<normal.count;j++){
    q.fromBufferAttribute(normal,j).applyNormalMatrix(nmat);const diffuse=max(0,q.dot(L));
    tone[j]=.603+.425*diffuse+.084*q.y+.14*max(0,q.x)+(.39-finish.roughness*.345)*Math.pow(max(0,q.dot(H)),16)
   }
   for(let k=0;k<id.length;k+=3){
    const i=id[k]*3,j=id[k+1]*3,l=id[k+2]*3;
    const x=xy[i],y=xy[i+1],z=xy[i+2],u=xy[j]-x,v=xy[j+1]-y,dz=xy[j+2]-z,a=xy[l]-x,b=xy[l+1]-y,ez=xy[l+2]-z;
    const det=u*b-v*a;
    if(abs(det)<.000001)continue;
    const x0=max(0,Math.floor(x+min(0,u,a))),x1=min(w-1,Math.ceil(x+max(0,u,a)));
    const y0=max(0,Math.floor(y+min(0,v,b))),y1=min(h-1,Math.ceil(y+max(0,v,b)));
    const I=1/det;
    for(let py=y0;py<=y1;py++){
     const fy=py+.5-y;
     for(let px=x0;px<=x1;px++){
      const fx=px+.5-x,r=(fx*b-fy*a)*I,s=(fy*u-fx*v)*I;
      if(r<0||s<0||r+s>1.000001)continue;
      const idx=py*w+px,depth=z+dz*r+ez*s;
      if(depth>=zbuf[idx])continue;
      if(tex){
       const tx=Math.floor((uv.getX(id[k])*(1-r-s)+uv.getX(id[k+1])*r+uv.getX(id[k+2])*s)*tex.width);
       const ty=Math.floor((1-uv.getY(id[k])*(1-r-s)-uv.getY(id[k+1])*r-uv.getY(id[k+2])*s)*tex.height);
       if(image[(ty*tex.width+tx)*4+3]<128)continue
      }
      zbuf[idx]=depth;if(stage===0)continue;
      const light=flat||tex?1:(tone[id[k]]*(1-r-s)+tone[id[k+1]]*r+tone[id[k+2]]*s);
      const n=idx*4;
      rgb[n]=255*light*color.r;rgb[n+1]=255*light*color.g;rgb[n+2]=255*light*color.b;rgb[n+3]=255
     }
    }
   }
  }
  function dot(x,y,z,c,r){
   const i=x|0,j=y|0;
   if(i<0||i>=w-1||j<0||j>=h-1||z>zbuf[j*w+i]+.00114)return;
   for(let dy=0;dy<=r;dy++)for(let dx=0;dx<=r;dx++){
    const n=((j+dy)*w+i+dx)*4;
    rgb[n]=c.r*255;rgb[n+1]=c.g*255;rgb[n+2]=c.b*255;rgb[n+3]=255
   }
  }
  if(stage===0)for(const link of obj.links){
   const cloud=link.userData.cloud;if(!cloud)continue;
   const C=cloud.geometry.attributes.color,pts=projection(cloud);
   for(let i=0;i<pts.length;i+=3)dot(pts[i],pts[i+1],pts[i+2],color.fromBufferAttribute(C,i/3).convertLinearToSRGB(),1)
  }
  if(stage===1)for(const ob of obj.base){
   const lines=ob.userData.edges;if(!lines)continue;
   const xy=projection(lines);color.copy(lines.material.color).convertLinearToSRGB();
   for(let i=0;i<xy.length;i+=6){
    const dx=xy[i+3]-xy[i],dy=xy[i+4]-xy[i+1],dz=xy[i+5]-xy[i+2],steps=max(1,Math.ceil(max(abs(dx),abs(dy))));
    for(let a=0;a<=steps;a++){const u=a/steps;dot(xy[i]+u*dx,xy[i+1]+u*dy,xy[i+2]+u*dz,color,0)}
   }
  }
  ctx.putImageData(im,0,0);
  if(stage!==0){
   const center=V().applyMatrix4(sceneToScreen),sz=w/(cam.right-cam.left),r=obj.shadow[0]*sz;
   ctx.save();ctx.globalCompositeOperation='destination-over';ctx.globalAlpha=.26;
   ctx.drawImage(shadeTex.image,(center.x+1)*w/2-r,(1-center.y)*h/2-r*.285,2*r,.57*r);ctx.restore()
  }
 }


 let fitDirty=true,revision=0,pending=null,compiling=false,warmed=false,waitForDetails=false;
 let asset=0,stage=2,obj=null,shades=[],visible=true,paused=!!g.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 let yaw=0,pitch=0,spin=0,clock=0,width=0,height=0,ratio=1,dirty=true,drag=null,request=0,last=0;
 const depthFill=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:3});
 const models=[], lineFill=new T.MeshBasicMaterial({color:0xf6f7f3,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1.35,polygonOffsetUnits:2});
 const ground=new T.Mesh(new T.PlaneGeometry(70,70),new T.ShadowMaterial({color:0x48433b,opacity:.036}));
 ground.rotation.x=-PI/2;ground.position.y=-.013;ground.receiveShadow=true;scene.add(ground);
 const shadeTex=artwork(128,128,(ctx,w,h)=>{
  const a=ctx.createRadialGradient(64,64,0,64,64,64);
  for(const [p,o] of [[0,1],[.37,.82],[.68,.32],[.83,.1],[1,0]])a.addColorStop(p,'rgba(37,29,19,'+o+')');
  ctx.fillStyle=a;ctx.fillRect(0,0,128,128)
 });
 function shadow(x,z,w,h,opacity){
  const ob=new T.Mesh(new T.PlaneGeometry(w*2,h*2),new T.MeshBasicMaterial({map:shadeTex,transparent:true,opacity,depthWrite:false}));
  ob.rotation.x=-PI/2;ob.position.set(x,.003,z);scene.add(ob);shades.push(ob)
 }
 const lineMat=[0x2f4651,0xce581d,0x5a8490].map(color=>new T.LineBasicMaterial({color}));
 function pointSet(link,rate){
  let rnd=35803;const random=()=>{rnd=(Math.imul(rnd,1664525)+1013904223)>>>0;return rnd/4294967296};
  const p=[],cs=[],a=V(),b=V(),c=V(),ab=V();
  for(const ob of link.userData.meshes){
   const m=ob.userData.finish;if(m.map)continue;
   const color=m.color.clone();if(color.g>.45&&color.b>.42)color.set(0x52717d);
   const geo=ob.geometry, ix=geo.index.array,v=geo.attributes.position;
   for(let j=0;j<ix.length;j+=3){
    a.fromBufferAttribute(v,ix[j]);b.fromBufferAttribute(v,ix[j+1]).sub(a);c.fromBufferAttribute(v,ix[j+2]).sub(a);
    const num=Math.floor(ab.crossVectors(b,c).length()*.5*rate+random());
    for(let t=0;t<num;t++){
     let u=random(),w=random();if(u+w>1){u=1-u;w=1-w}
     p.push(a.x+b.x*u+c.x*w,a.y+b.y*u+c.y*w,a.z+b.z*u+c.z*w);
     const f=.62+.38*random();cs.push(color.r*f,color.g*f,color.b*f)
    }
   }
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('color',new T.Float32BufferAttribute(cs,3));
  const pc=new T.Points(geo,new T.PointsMaterial({vertexColors:true,size:1.8,sizeAttenuation:false}));
  pc.material.onBeforeCompile=shader=>{shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n gl_Position.z -= 0.00077*gl_Position.w;')};
  pc.frustumCulled=false;link.add(pc);link.userData.cloud=pc
 }
 // Sample the pose once. Keep a packed copy for camera fitting on drag.
 function frame(model){
  let count=0;
  const step=n=>max(1,Math.floor(n/850));
  for(const ob of model.base){
   const n=ob.geometry.attributes.position.count;count+=Math.ceil(n/step(n))
  }
  const points=new Float64Array(count*3),p=V();let at=0;
  for(const ob of model.base){
   const attr=ob.geometry.attributes.position,stride=step(attr.count);
   for(let i=0;i<attr.count;i+=stride){
    p.fromBufferAttribute(attr,i).applyMatrix4(ob.matrixWorld).toArray(points,at);at+=3
   }
  }
  return points
 }
 function reframe(){
  fitDirty=false;
  const h=V(cos(yaw),0,-sin(yaw)),v=V(-sin(yaw)*sin(pitch),cos(pitch),-cos(yaw)*sin(pitch));
  let lo=1e5,hi=-lo,b=lo,t=-lo;
  const p=obj.points;
  for(let i=0;i<p.length;i+=3){
   const a=p[i]*h.x+p[i+2]*h.z,q=p[i]*v.x+p[i+1]*v.y+p[i+2]*v.z;
   lo=min(lo,a);hi=max(hi,a);b=min(b,q);t=max(t,q)
  }
  const aspect=width/height,H=max(t-b,(hi-lo)/aspect)/obj.margin,W=H*aspect;
  obj.target=h.multiplyScalar((lo+hi)/2).addScaledVector(v,(t+b)/2);
  const depth=V(sin(yaw)*cos(pitch),sin(pitch),cos(yaw));
  obj.target.addScaledVector(depth,obj.center.dot(depth));
  Object.assign(cam,{left:-W/2,right:W/2,top:H/2,bottom:-H/2});cam.updateProjectionMatrix()
 }
 // Equivalent to THREE.EdgesGeometry on the baked, indexed meshes.
 // Weld once per vertex at 1e-4, then pair directed edges by integer IDs
 // instead of allocating strings and Vector3s for every triangle edge.
 function outline(geo,angle){
  const v=geo.attributes.position,ix=geo.index.array,ids=new Uint32Array(v.count);
  const verts=new Map(),edges=new Map(),out=[],limit=cos(angle*PI/180);
  for(let i=0;i<v.count;i++){
   const x=Math.round(v.getX(i)*1e4),y=Math.round(v.getY(i)*1e4),z=Math.round(v.getZ(i)*1e4);
   const key=max(abs(x),abs(y),abs(z))<65536?(x*131072+y)*131072+z:x+','+y+','+z;
   let id=verts.get(key);if(id===undefined){id=verts.size;verts.set(key,id)}
   ids[i]=id
  }
  const a=V(),b=V(),c=V(),n=V(),normals=new Float64Array(ix.length);
  function emit(i,j){out.push(v.getX(i),v.getY(i),v.getZ(i),v.getX(j),v.getY(j),v.getZ(j))}
  const next=k=>k%3===2?k-2:k+1;
  for(let i=0;i<ix.length;i+=3){
   const u=ix[i],w=ix[i+1],z=ix[i+2];
   if(ids[u]===ids[w]||ids[w]===ids[z]||ids[z]===ids[u])continue;
   T.Triangle.getNormal(a.fromBufferAttribute(v,u),b.fromBufferAttribute(v,w),c.fromBufferAttribute(v,z),n).toArray(normals,i);
   for(let k=i;k<i+3;k++){
    const from=ix[k],to=ix[next(k)],x=ids[from],y=ids[to],opposite=y*verts.size+x;
    const prev=edges.get(opposite);
    if(prev>=0){
     const j=prev-prev%3;
     if(n.x*normals[j]+n.y*normals[j+1]+n.z*normals[j+2]<=limit)emit(from,to);
     edges.set(opposite,-1)
    }else{
     const key=x*verts.size+y;if(!edges.has(key))edges.set(key,k)
    }
   }
  }
  for(const k of edges.values())if(k>=0)emit(ix[k],ix[next(k)]);
  return new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(out,3))
 }
 const yieldTask=()=>g.scheduler?.yield?.()||new Promise(resolve=>setTimeout(resolve,0));
 async function addDetails(id,model,mode){
  let start=performance.now();
  for(const link of model.links){
   if(mode===0&&!link.userData.cloud)pointSet(link,[323,626,321][asset]);
   if(mode===1)for(const ob of link.userData.meshes){
    const m=ob.userData.finish;
    if(m.map||ob.userData.edges)continue;
    const type=m===orange||m===rust?1:m===glass||m===blue?2:0;
    const lines=new T.LineSegments(outline(ob.geometry,asset===1?3.7:12),lineMat[type]);
    lines.matrixAutoUpdate=false;link.add(lines);ob.userData.edges=lines;
    if(performance.now()-start>=5){
     invalidate();await yieldTask();if(id!==revision)return;
     start=performance.now()
    }
   }
   if(mode===0&&performance.now()-start>=5){
    invalidate();await yieldTask();if(id!==revision)return;
    start=performance.now()
   }
  }
  waitForDetails=false;invalidate()
 }
 function visualize(){
  revision++;
  // The software renderer rasterizes the full scene on the CPU. Only draw
  // once the point cloud or outlines are complete on that path.
  waitForDetails=!gl&&stage<2;
  for(const link of obj.links){
   if(link.userData.cloud)link.userData.cloud.visible=stage===0;
   for(const ob of link.userData.meshes){
    const m=ob.userData.finish;
    ob.visible=stage>=2||!m.map;
    ob.renderOrder=stage===0?-1:0;
    ob.material=stage===0?depthFill:stage===1?lineFill:m;
    if(ob.userData.edges)ob.userData.edges.visible=stage===1
   }
  }
  ground.visible=stage>=2;shades.forEach(o=>o.visible=stage>=1);
  if(gl){gl.shadowMap.enabled=stage>=2;gl.shadowMap.needsUpdate=stage>=2}
  if(stage<2)addDetails(revision,obj,stage)
 }
 // Assemble the next asset off-scene. Slicing at material boundaries
 // keeps scrolling responsive and lets a newer selection cancel this job.
 async function assemble(job){
  await yieldTask();if(pending!==job)return;
  const root=new T.Group(),data=[rover,explorer,outpost][job.k](root);
  await yieldTask();if(pending!==job)return;
  links.length=0;base.length=0;
  let start=performance.now();
  for(const _ of bake(root)){
   if(performance.now()-start<5)continue;
   await yieldTask();if(pending!==job)return;
   start=performance.now()
  }
  const model=Object.assign(data,{root,links:links.slice(),base:base.slice()});
  model.pose(0,false);root.updateMatrixWorld(true);
  model.center=new T.Box3().setFromObject(root).getCenter(V());model.points=frame(model);
  scene.add(root);models[job.k]=model;
  set(job.k,job.s)
 }
 async function warm(model){
  warmed=true;compiling=true;
  try{await gl.compileAsync(model.root,cam,scene)}
  catch(e){console.warn('Compiling materials on first render.',e)}
  finally{compiling=false;invalidate()}
 }
 function set(k=asset,s=stage){
  k=min(2,max(0,k|0));s=min(3,max(0,s|0));
  if(!models[k]){
   if(pending?.k===k)pending.s=s;
   else{pending={k,s};assemble(pending)}
   return
  }
  pending=null;
  if(!obj||asset!==k){
   if(obj)obj.root.visible=false;
   for(const sh of shades){scene.remove(sh);sh.geometry.dispose();sh.material.dispose()}shades=[];
   asset=k;
   obj=models[k];obj.root.visible=true;
   shadow(0,0,...obj.shadow,.22);
   for(const [x,z,w,h] of obj.spots)shadow(x,z,w,h,.36);
   yaw=obj.yaw;pitch=obj.pitch;spin=0;drag=null;fitDirty=true
  }
  stage=s;clock=0;obj.pose(0,stage===3);visualize();
  if(!warmed&&gl?.compileAsync&&stage>=2)warm(obj);
  invalidate()
 }
 function reset(){if(!obj)return;drag=null;spin=0;clock=0;yaw=obj.yaw;pitch=obj.pitch;fitDirty=true;invalidate()}
 function pause(flag){if(paused===!!flag)return;paused=!!flag;last=0;invalidate()}
 function resize(){
  const w=max(1,holder.clientWidth),h=max(1,holder.clientHeight);
  const dpr=min(max(gl?1.3:1,g.devicePixelRatio||1),gl?1.86:1.15,Math.sqrt(1350000/(w*h)));
  if(w===width&&h===height&&dpr===ratio)return;
  width=w;height=h;ratio=dpr;
  if(gl)gl.setDrawingBufferSize(w,h,ratio);
  else{holder.width=Math.round(w*ratio);holder.height=Math.round(h*ratio)}
  fitDirty=true;invalidate()
 }
 function draw(){
  if(fitDirty)reframe();
  const a=yaw+.119*sin(spin),c=cos(pitch);
  cam.position.set(sin(a)*c,sin(pitch),cos(a)*c).multiplyScalar(18).add(obj.target);cam.lookAt(obj.target);
  if(stage===3){obj.pose(clock,true);if(gl)gl.shadowMap.needsUpdate=true}
  if(obj.feet)obj.feet.forEach((f,i)=>{const pos=f.getWorldPosition(V());shades[i+1].position.set(pos.x,.003,pos.z+.09)});
  if(gl)gl.render(scene,cam);else software()
 }
 function schedule(){
  if(visible&&!document.hidden&&!request&&!compiling&&!waitForDetails&&holder.isConnected)request=requestAnimationFrame(tick)
 }
 function invalidate(){dirty=true;schedule()}
 function tick(now){
  request=0;if(!visible||document.hidden||!holder.isConnected||!obj||compiling||waitForDetails){last=0;return}
  const animate=!paused&&(stage===3||!drag);
  const delay=gl?(stage===3?32:48):105;
  if(dirty||animate&&now-last>=delay){
   const dt=last?min(.12,(now-last)/1000):0;last=now;
   if(!paused&&!drag)spin+=dt*.555;
   if(!paused&&stage===3)clock+=dt;
   dirty=false;draw()
  }
  if(animate)schedule()
 }
 holder.addEventListener('pointerdown',e=>{
  if(drag||e.button>0||!obj)return;
  holder.setPointerCapture(e.pointerId);yaw+=.119*sin(spin);spin=0;
  drag=[e.pointerId,e.clientX,e.clientY,yaw,pitch];holder.style.cursor='grabbing'
 });
 holder.addEventListener('pointermove',e=>{
  if(!drag||drag[0]!==e.pointerId)return;
  yaw=drag[3]-(e.clientX-drag[1])*4.8/width;pitch=max(.025,min(1.39,drag[4]+(e.clientY-drag[2])*2.4/height));fitDirty=true;invalidate()
 });
 function release(e){
  if(!drag||drag[0]!==e.pointerId)return;
  drag=null;holder.style.cursor='grab';invalidate()
 }
 for(const key of ['pointerup','pointercancel','lostpointercapture'])holder.addEventListener(key,release);
 holder.addEventListener('dblclick',reset);
 const io=g.IntersectionObserver&&new IntersectionObserver(items=>{visible=items[items.length-1].isIntersecting;last=0;invalidate()});
 if(io)io.observe(container);
 const ro=g.ResizeObserver&&new ResizeObserver(resize);
 if(ro)ro.observe(container);
 g.addEventListener('resize',resize);
 document.addEventListener('visibilitychange',invalidate);
 resize();set(initAsset,initStage);
 return {set,reset,pause}
}
})(window);
;
/* car-view.js */
/* Parallax. Browser rendering of the film vehicle, exported from Foundry.blend.
 * Coordinates in metres. A single front hub supplies all four wheel assemblies.
 * Local scripts keep both mesh and maps usable in a file:// preview. */
(function (g) {
'use strict';
const dir=new URL('assets/coachwork/',document.currentScript.src);
const url=f=>new URL(f,dir).href;
const clamp=(v,l=0,h=1)=>Math.max(l,Math.min(h,v));
const mix=(a,b,t)=>a*(1-t)+b*t;
const radians=Math.PI/180;
const layers=['paint','base','roughness','normal'];
const samples=[[106],[184,213,224,232,239,248,258],[452,'base','rough','normal'],[429,420,415,412,408,404,398]];
const promises=new Map();
function load(name){
 if(!promises.has(name)){
  promises.set(name,new Promise((resolve,reject)=>{
   const s=document.createElement('script');
   s.onload=()=>{s.remove();resolve()};
   s.onerror=()=>{s.remove();promises.delete(name);reject(Error('Asset unavailable'))};
   s.src=url(name);document.head.append(s)
  }))
 }
 return promises.get(name)
}
const yieldTask=()=>g.scheduler?.yield?.()||new Promise(resolve=>setTimeout(resolve,0));
async function packedGeometry(){
 const response=await fetch(url('vehicle.bin'));
 if(!response.ok||!response.body)throw Error('Vehicle pack unavailable');
 const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
 const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
 const start=4+new DataView(bytes.buffer).getUint32(0,true);
 const meta=JSON.parse(new TextDecoder().decode(bytes.subarray(4,start)));
 const data=new ArrayBuffer(bytes.length-start),out=new Uint16Array(data);
 let cursor=start,pos=0,budget=performance.now();
 for(const [part,mat,grid,count,n] of meta){
  for(const [stride,num] of [[8,count],[1,n]]){
   for(let k=0;k<stride;k++){
    let prev=0;
    for(let i=0;i<num;i++){
     const z=bytes[cursor+i]|(bytes[cursor+i+num]<<8);
     const dest=pos+i*stride+k;
     if(stride===1&&z<8){
      if(z>=i)throw Error('Invalid index reference');
      out[dest]=out[dest-z-1]
     }else{
      const d=stride===1?z-8:z;
      prev=(prev+((d>>>1)^-(d&1)))&65535;
      out[dest]=prev
     }
    }
    cursor+=num*2;
    if(performance.now()-budget>5){await yieldTask();budget=performance.now()}
   }
   pos+=num*stride
  }
 }
 if(cursor!==bytes.length)throw Error('Unexpected vehicle size');
 return {meta,data}
}
async function geometry(){
 // Older deployments and file:// previews retain the original script path.
 if(dir.protocol!=='file:'&&g.fetch){
  try{return await packedGeometry()}catch{}
 }
 await load('vehicle.js');
 const [meta,payload]=g.coachwork;
 let bytes;
 if(Uint8Array.fromBase64)bytes=Uint8Array.fromBase64(payload);
 else{
  const raw=atob(payload);
  bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++){
   bytes[i]=raw.charCodeAt(i);
   if((i&524287)===524287)await yieldTask()
  }
 }
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
 return {meta,data:await new Response(stream).arrayBuffer()}
}
async function surfaces(){
 await load('surfaces.js');
 return Promise.all(g.coachcoat.map(async src=>{
  const img=new Image();img.decoding='async';
  if(img.decode){img.src=src;await img.decode()}
  else await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=src});
  return img
 }))
}
// Start loading before THREE arrives. Both the warm-up and the live viewer
// share one request per asset. Failed requests can be retried on entry.
let prepared,still,requestedStill=false;
function prepare(){
 if(!prepared)prepared=Promise.all([geometry(),surfaces()]).catch(e=>{prepared=null;throw e});
 return prepared
}
g.preloadCarView=function(){
 if(!requestedStill){
  requestedStill=true;still=new Image();still.decoding='async';
  still.onerror=()=>{still=null};still.src=url('452.webp')
 }
 return g.DecompressionStream?prepare().then(()=>true,()=>false):Promise.resolve(false)
};
async function decode(T){
 const [{meta,data},images]=await prepare();
 const maps=images.map(img=>{const tex=new T.Texture(img);tex.needsUpdate=true;return tex});
 const blocks=[];let at=0;
 for(const [part,mat,grid,count,n] of meta){
  // Keep the export's interleaved 16-bit vertices on the GPU. The shader
  // applies the original scale factors, including for the UV animation.
  const src=new T.InterleavedBuffer(new Int16Array(data,at,count*8),8);at+=count*16;
  const idx=new Uint16Array(data,at,n);at+=n*2;
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.InterleavedBufferAttribute(src,3,0));
  geo.setAttribute('normal',new T.InterleavedBufferAttribute(src,3,3));
  geo.setAttribute('uv',new T.InterleavedBufferAttribute(src,2,6));
  geo.setIndex(new T.BufferAttribute(idx,1));
  blocks.push({part,mat,grid,geo})
 }
 return {blocks,maps}
}
// Seam, livery and UV layout from the original panel's Paint shop coordinates.
// Analytic softboxes form the light tent, including the two coloured rim lights.
const vertexShader=`
 uniform float gridType,unfold;
 varying vec3 pt,nn;
 varying vec2 st;
 void main(){
  st=uv/60000.+.5;
  mat4 model=modelMatrix*instanceMatrix;
  pt=(model*vec4(position/12000.,1.)).xyz;
  nn=normalize(mat3(model)*(normal/24000.));
  if(gridType==1.){
   vec3 flatPt=vec3((st.x-.5)*5.36,.575+(st.y-.5)*4.02,0.);
   pt=mix(pt,flatPt,unfold);
   pt.z+=sin(unfold*3.14159265)*(.12+.16*cos(st.x*6.283));
   nn=mix(nn,vec3(0.,0.,1.),unfold);
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
 }`;
const fragmentShader=`
 varying vec3 pt,nn;
 varying vec2 st;
 uniform vec3 color;
 uniform float metal,blur,glow,kind,gridType,stage,unfold,layer;
 uniform sampler2D paint,roughness,grain;
 float band(float coord,float width,float feather){return 1.-smoothstep(width,width+feather,abs(coord));}
 float gridAlpha(vec2 uv,float thick){
  vec2 d=abs(fract(uv-.5)-.5)/max(fwidth(uv),vec2(.0001));
  return 1.-smoothstep(thick*.2,thick*1.37,min(d.x,d.y));
 }
 vec3 lightTent(vec3 r,float b){
  float y=r.y;
  vec3 sky=vec3(.011,.026,.047)+vec3(.12,.19,.29)*smoothstep(-.08,.18,y);
  sky*=1.-.88*smoothstep(.23,.84,y);
  sky+=vec3(.11,.19,.24)*band(y+.34,.075,.31);
  float f=.012+b*b*.94;
  float white=band(y-.42+.25*r.z,.058,f)*smoothstep(.01,.4,r.x);
  float spine=band(y-.72-.18*r.x,.067,f)*smoothstep(-.18,.24,-r.z);
  float seam=band(y-.23+.22*r.x,.019,f)*smoothstep(.02,.2,r.z);
  float amber=band(y-.30-.33*r.z,.044,f)*smoothstep(-.06,.55,-r.x);
  float rim=band(y-.02-.051*r.x,.016,f*.9)*smoothstep(-.2,.14,-r.z);
  float wall=band(r.z+.67,.029,f)*smoothstep(-.35,.15,y)*smoothstep(-.05,.29,r.x);
  sky+=vec3(4.2,4.9,5.4)*(white+spine*.68);
  sky+=vec3(2.,4.,6.)*(seam*.36+rim*.68+wall*.5);
  sky+=vec3(6.,1.75,.65)*amber;
  sky+=vec3(.94,.72,.61)*smoothstep(.3,.9,y)*smoothstep(-.92,.6,r.z);
  sky+=vec3(1.5,.58,.17)*band(r.z-.51,.025,f)*smoothstep(.29,.68,-r.x);
  return mix(sky,vec3(.16,.23,.30),smoothstep(.09,.64,b)*.94);
 }
 vec3 display(vec3 x){
  vec3 c=max(vec3(0.),x);
  c=clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);
  return pow(c,vec3(.45455));
 }
 void main(){
  vec3 n=normalize(nn),v=normalize(cameraPosition-pt);
  if(dot(n,v)<0.)n=-n;
  float rough=blur,m=metal;
  vec3 pigment=color;
  bool surface=gridType==1.;
  bool clay=stage==0.;
  bool mesh=stage==1.;
  bool inspect=stage==2.&&layer>0.;
  if(surface&&stage>=2.){
   vec3 p=texture2D(paint,st).rgb;
   float r=texture2D(roughness,st).r;
   vec3 delta=texture2D(grain,st).rgb;
   if(inspect){
    vec3 shown=layer==1.?p:layer==2.?vec3(r):delta;
    gl_FragColor=vec4(shown,1.);return;
   }
   pigment=pow(p,vec3(2.2));
   vec2 dX=dFdx(st),dY=dFdy(st);
   vec3 t=normalize(dFdx(pt)*dY.y-dFdy(pt)*dX.y);
   if(dX.x*dY.y-dY.x*dX.y<0.)t=-t;
   vec3 bit=normalize(cross(n,t));
   n=normalize(n+.44*((delta.x*2.-1.)*t+(delta.y*2.-1.)*bit));
   rough=clamp(r,.125,.415);
  }
  if(clay){
   if(kind<3.||kind==5.)pigment=vec3(.49,.554,.615);
   else if(kind==3.||kind>=9.)pigment=vec3(.22,.256,.285);
   else pigment=vec3(.078,.106,.14);
   m=.205;rough=.46;
  }
  float fres=pow(1.-max(dot(v,n),0.),4.);
  vec3 refl=reflect(-v,n);
  float ao=smoothstep(-.036,.44,pt.y);
  float key=max(dot(n,normalize(vec3(.35,.68,.83))),0.);
  float warm=max(dot(n,normalize(vec3(-.5,.38,.28))),0.);
  float side=max(dot(n,normalize(vec3(.8,.42,-.75))),0.);
  vec3 fill=vec3(.10,.16,.23)*(.9+n.y*.75)+vec3(.69,.81,.96)*key+vec3(1.1,.55,.36)*warm+vec3(.17,.55,.88)*side;
  vec3 bounce=lightTent(refl,rough);
  vec3 f0=mix(vec3(.042),pigment,m);
  vec3 c=pigment*fill*(1.-m*.885)+bounce*mix(f0,vec3(.93),fres)*(.96-.73*rough);
  if(!clay&&kind<2.)c+=bounce*(.052+fres*.1);
  if(!clay&&glow>0.)c+=pigment*glow;
  c*=mix(.20,1.,ao);
  if(!surface&&inspect)c*=.28;
  c=display(c);
  if(mesh){
   if(gridType>0.){
    vec2 uv=st;
    if(surface)uv=vec2((st.x-.04)/.92,(st.y>.5 ? .965-st.y : st.y-.035)/.40);
    vec2 ratio=surface?vec2(46.,11.):gridType==2.?vec2(18.5,9.):gridType==3.?vec2(13.,6.):vec2(9.,4.);
    float line=gridAlpha(uv*ratio,.74);
    float seam=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
    float s=surface?1.-smoothstep(0.,max(fwidth(seam)*1.65,.0005),seam):0.;
    vec3 blue=vec3(.03,.12,.18)*(.72+key+fres*.25)+c*.12;
    vec3 net=mix(blue,vec3(.38,.83,.995),line*(surface ? .95 : .78));
    vec2 tile=st*vec2(32.,24.);
    float checker=mod(floor(tile.x)+floor(tile.y),2.);
    vec3 board=mix(vec3(.07,.23,.34),vec3(.64,.83,.91),checker);
    c=mix(net,board,smoothstep(.15,.87,unfold));
    c=mix(c,vec3(1.,.56,.19),s);
   }else if(glow==0.)c=vec3(.015,.046,.075)+c*vec3(.25,.51,.58);
  }
  gl_FragColor=vec4(c,1.);
 }`;
// Linear RGB / metalness / roughness / emission.
const palette=[
 [.47,.50,.52,.735,.202,0],[.412,.479,.525,.81,.191,0],[.58,.621,.667,.9,.19,0],
 [.075,.092,.113,.81,.235,0],[.014,.019,.026,.55,.237,0],[.009,.022,.035,.68,.104,0],
 [.0025,.004,.007,.14,.49,0],[.007,.009,.012,.05,.51,0],[.0015,.002,.0028,.05,.6,0],
 [.49,.225,.051,.85,.225,0],[.90,.087,.016,.42,.29,.27],[.38,.867,1,.08,.165,6.],
 [1,.188,.018,.12,.19,2.2],[.99,.01,.012,.1,.19,2.8]
];
function build(T,renderer,scene,maps,blocks){
 const paint={value:maps[0]},roughness={value:maps[1]},grain={value:maps[2]};
 maps.forEach(m=>m.anisotropy=Math.min(6,renderer.capabilities.getMaxAnisotropy()));
 const stage={value:2},layer={value:0},unfold={value:0};
 const runningGear=new T.Group();scene.add(runningGear);
 // A single instanced shader covers both single panels and four identical
 // corners. Only the hub transforms change when the wheels turn or separate.
 const wheels=[],parts=Array.from({length:6},()=>[]),materials=new Map();
 for(const sign of [-1,1])for(const front of [true,false]){
  const axle=new T.Group();axle.rotation.y=sign===1?0:Math.PI;runningGear.add(axle);
  wheels.push({sign,front,axle})
 }
 for(const {part,grid,mat,geo} of blocks){
  const key=mat+':'+grid;
  if(!materials.has(key)){
   const [r,g,b,m,q,l]=palette[mat];
   materials.set(key,new T.ShaderMaterial({
    vertexShader,fragmentShader,side:T.DoubleSide,extensions:{derivatives:true},
    uniforms:{paint,roughness,grain,stage,layer,unfold,color:{value:new T.Vector3(r,g,b)},metal:{value:m},blur:{value:q},glow:{value:l},kind:{value:mat},gridType:{value:grid}}
   }))
  }
  const mesh=new T.InstancedMesh(geo,materials.get(key),part<0?1:4);
  // Bounds are in metres, not the encoded units stored in the buffer.
  mesh.boundingSphere=new T.Sphere(new T.Vector3(0,.55,0),4);
  mesh.matrixAutoUpdate=false;
  if(part>=0){parts[part].push(mesh);mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)}
  (grid===1?scene:runningGear).add(mesh)
 }
 const floor=new T.Mesh(new T.PlaneGeometry(9,9),new T.ShaderMaterial({
  transparent:true,depthWrite:false,extensions:{derivatives:true},uniforms:{spread:{value:0}},
  vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 p;uniform float spread;
   void main(){
    float r=length(p);
    vec2 d=abs(p)-vec2(.91+.96*spread,1.49);
    float tire=exp(-dot(d*d,vec2(13.,19.)));
    float body=1.-smoothstep(.51,1.45,length(pow(abs(p)/vec2(1.20,2.51),vec2(3.))));
    float shadow=max(tire,body);
    float line=abs(r-3.068);
    float w=max(.001,fwidth(r));
    float ring=1.-smoothstep(0.,1.2*w,line);
    float theta=atan(p.x,p.y);
    float dash=abs(fract(theta*22.91831)-.5)*6.28;
    float ticks=(1.-smoothstep(0.,.42,dash))*(1.-smoothstep(.012,.045,abs(r-3.135)));
    float bloom=exp(-18.*line);
    vec3 c=mix(vec3(.24,.62,.82),vec3(1.,.49,.21),smoothstep(.3,.8,sin(theta*3.+.7)));
    float factor=clamp(.91*shadow+.34*ring+.048*bloom+.35*ticks,0.,1.);
    gl_FragColor=vec4(mix(c,vec3(.002,.008,.014),smoothstep(.0,.48,shadow)),factor);
   }`
 }));
 floor.rotation.x=-Math.PI/2;floor.position.y=-.008;runningGear.add(floor);
 // Light spill on the front running lights and a thin trace over the tail.
 const light=document.createElement('canvas');light.width=240;light.height=120;
 const ctx=light.getContext('2d');
 const gradient=ctx.createRadialGradient(120,60,0,120,60,60);
 for(const [stop,alpha] of [[0,1],[.12,.49],[.38,.2],[.66,.07],[1,0]])gradient.addColorStop(stop,'rgba(255,255,255,'+alpha+')');
 ctx.fillStyle=gradient;ctx.fillRect(0,0,240,120);
 const haloMap=new T.CanvasTexture(light);
 const lamps=[];
 for(const s of [-1,1])for(const tail of [false,true]){
  const light=new T.Sprite(new T.SpriteMaterial({map:haloMap,transparent:true,blending:T.AdditiveBlending,depthWrite:false,color:tail?0xff3c1a:0x57c6ff}));
  if(tail)light.position.set(.71*s,.67,-2.34);
  else light.position.set(.622*s,.518,2.28);
  light.scale.set(1.6,.218,1);runningGear.add(light);lamps.push({tail,light})
 }
 const pinMaterial=new T.LineDashedMaterial({color:0xff924e,dashSize:.089,gapSize:.038,opacity:.84,transparent:true});
 for(const wh of wheels){
  const axis=new T.BufferGeometry().setFromPoints([new T.Vector3(-1.91,0,0),new T.Vector3(1.36,0,0)]);
  const axisLine=new T.Line(axis,pinMaterial);axisLine.computeLineDistances();wh.axle.add(axisLine);wh.line=axisLine;
 }
 const offsets=[-.42,-.42,0,.26,.523,.816],local=new T.Matrix4(),spin=new T.Matrix4();
 let lastSpread,lastRotation;
 function update(s,u,p,t,rotation,angle){
  stage.value=s;unfold.value=u;layer.value=p;
  runningGear.position.y=-5*clamp(u*3)**1.2;
  runningGear.visible=u<.29;
  floor.material.uniforms.spread.value=t;
  const face=Math.cos(angle);
  for(const {light,tail} of lamps){
   light.visible=s>=2&&p===0;
   light.material.opacity=.64*clamp(.5+(tail?-.86:.86)*face)
  }
  if(t===lastSpread&&rotation===lastRotation)return;
  lastSpread=t;lastRotation=rotation;
  for(let i=0;i<wheels.length;i++){
   const {axle,front,sign,line}=wheels[i];
   axle.position.set(sign*((front ? .875 : .92)+t*(front ? 1.02 : .87)),.386+.13*t,front ? 1.52 : -1.46);
   axle.updateMatrix();line.visible=t>.28;
   spin.makeRotationX(sign*rotation);
   for(let j=0;j<parts.length;j++){
    local.copy(axle.matrix);if(j!==0)local.multiply(spin);
    local.elements[12]+=sign*t*offsets[j];
    for(const mesh of parts[j])mesh.setMatrixAt(i,local)
   }
  }
  for(const group of parts)for(const mesh of group)mesh.instanceMatrix.needsUpdate=true
 }
 // Fit a perspective frustum to a sparse set of actual body vertices and the wheel envelopes.
 // Offsetting the look-at target removes the usual close-up clipping at 3/4 views.
 const hull=[];
 for(const b of blocks){
  if(b.part>=0)continue;
  const p=b.geo.attributes.position.array;
  for(let i=0;i<p.length;i+=49*8)hull.push(p[i]/12000,p[i+1]/12000,p[i+2]/12000,0,0);
 }
 for(const sign of [-1,1])for(const front of [true,false]){
  const dx=front ? 1.02 : .87;
  for(const [offset,radius,slide] of [[-.15,.385,0],[.15,.385,0],[.16,.30,.26],[.16,.28,.523],[.18,.068,.816]]){
   const x=(front ? .875 : .92)+offset;
   for(let k=0;k<12;k++){
    const phi=Math.PI*k/6;
    hull.push(sign*x,.386+radius*Math.sin(phi),(front ? 1.52 : -1.46)+radius*Math.cos(phi),sign*(slide+dx),.13)
   }
  }
 }
 const points=new Float32Array(hull);
 function aim(cam,a,pitch,spread,unwrap,zoom){
  const ca=Math.cos(a),sa=Math.sin(a),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const k=Math.tan(cam.fov*Math.PI/360),kx=k*cam.aspect*.906,ky=k*.84;
  let left=10,right=-10,up=-10,down=10;
  for(let i=0;i<points.length;i+=5){
   const x=points[i]+points[i+3]*spread,y=points[i+1]+points[i+4]*spread-.55,z=points[i+2];
   const horizontal=x*ca-z*sa,depth=x*sa+z*ca;
   const vertical=y*cp-depth*sp,along=depth*cp+y*sp;
   left=Math.min(left,horizontal-kx*along);right=Math.max(right,horizontal+kx*along);
   down=Math.min(down,vertical-ky*along);up=Math.max(up,vertical+ky*along)
  }
  const cx=.5*(left+right)*(1-unwrap),cy=.5*(down+up)*(1-unwrap);
  const distance=Math.max(6.10,(right-left)/(2*kx),(up-down)/(2*ky));
  const d=mix(distance,Math.max(8.42,11.84/cam.aspect),unwrap)/mix(zoom,1,unwrap);
  const x=cx*ca-cy*sa*sp,z=-cx*sa-cy*ca*sp,y=cy*cp+mix(.55,.575,unwrap);
  cam.position.set(x+d*sa*cp,y+d*sp,z+d*ca*cp);
  cam.lookAt(x,y,z)
 }
 function dispose(){
  const drop=new Set([haloMap,...maps]);
  scene.traverse(mesh=>{
   if(mesh.isInstancedMesh)drop.add(mesh);
   if(mesh.material&&!mesh.isSprite)drop.add(mesh.geometry);
   if(mesh.material)drop.add(mesh.material)
  });
  drop.forEach(x=>x.dispose())
 }
 return {update,dispose,aim}
}
g.createCarView=function(host){
 const T=g.THREE,canvas=document.createElement('canvas');
 const front=still||document.createElement('img');
 if(still){front.onerror=null;front.dataset.photo='452';still=null}
 requestedStill=true;front.decoding='async';
 const initial=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const css='width:100%;height:100%;display:block;object-fit:contain;';
 canvas.style.cssText=css+'cursor:grab;touch-action:pan-y;outline-offset:-4px;';
 front.style.cssText=css+'pointer-events:none;mask-image:linear-gradient(transparent,#000 9%,#000 89%,transparent),linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-composite:intersect;';
 front.alt='';front.draggable=false;
 let s=2,u=0,channel=0,t=0,hold=false,auto=0,wheel=2.5,theta=0,phi=0,zoom=1;
 let camera,renderer,scene,rig,drag=null,ready=false,live=false,seen=true,gone=false,paused=initial;
 let dirty=true,request=0,wake=0,width=0,height=0,ratio=0,previous=0,nextSpin=0,renderTime=0,lastReport=-1,orbit=0;
 const event=(name,detail)=>host.dispatchEvent(new CustomEvent(name,{detail}));
 const fromFrame=()=>{
  const arr=samples[s];
  let i=s===2?channel:Math.round((arr.length-1)*(s===1?u:t));
  const item=arr[i]||arr[0];
  if(front.dataset.photo!==String(item)){front.src=url(item+'.webp');front.dataset.photo=String(item)}
 };
 fromFrame();host.append(front);
 function announce(active){
  ready=true;live=active;host.dataset.render=active?'3d':'stills';
  event('carready',{live});invalidate();
 }
 function fallback(){
  if(gone)return;
  fromFrame();canvas.remove();if(!front.isConnected)host.append(front);
  if(rig)rig.dispose();rig=null;
  if(renderer)renderer.dispose();renderer=null;
  announce(false)
 }
 async function create(){
  await yieldTask();
  if(gone||!T||!g.DecompressionStream){fallback();return}
  try{
   const context=canvas.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'low-power'});
   if(!context||gone)return fallback();
   renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
   renderer.setClearColor(0,0);scene=new T.Scene();
   camera=new T.PerspectiveCamera(29,1,.15,50);
   const {maps,blocks}=await decode(T);
   if(gone||!renderer)return;
   rig=build(T,renderer,scene,maps,blocks);
   // Keep the film still on screen while drivers link shaders in parallel.
   if(renderer.compileAsync)await renderer.compileAsync(scene,camera);
   if(gone||!renderer)return;
   measure();announce(true)
  }catch(e){console.warn('Using the film stills for this preview.',e);fallback()}
 }
 function measure(){
  if(!host.isConnected||gone)return;
  const w=host.clientWidth,h=host.clientHeight;
  const dpr=Math.min(Math.max(1.07,g.devicePixelRatio||1),1.85,Math.sqrt(1450000/(w*h)));
  if(width===w&&height===h&&ratio===dpr)return;
  width=w;height=h;
  if(renderer&&w&&h){
   ratio=dpr;renderer.setDrawingBufferSize(w,h,dpr);
   camera.aspect=w/h;camera.updateProjectionMatrix()
  }
  invalidate()
 }
 function render(){
  if(s===3){
   if(!hold)t=.5+.5*Math.sin(auto*.84+.53);
   const amount=Math.round(t*1000)/1000;
   if(lastReport!==amount){lastReport=amount;event('carspread',amount)}
  }
  if(!live){fromFrame();return}
  const spread=s===3?t:0,unwrap=s===1?u:0;
  const ease=unwrap*unwrap*(3-2*unwrap);
  const base=theta+.36*Math.sin(orbit);
  const a=Math.atan2(Math.sin(base),Math.cos(base))*(1-ease),pitch=phi*(1-ease);
  rig.aim(camera,a,pitch,spread,ease,zoom);
  rig.update(s,unwrap,s===2?channel:0,spread,wheel,a);
  renderer.render(scene,camera);
  if(front.isConnected)front.replaceWith(canvas)
 }
 function schedule(){
  if(!gone&&ready&&!request&&seen&&width&&height&&!document.hidden&&host.isConnected)request=requestAnimationFrame(tick)
 }
 function invalidate(){if(wake){clearTimeout(wake);wake=0}dirty=true;schedule()}
 function tick(now){
  request=0;
  if(gone||document.hidden||!seen||!width||!height||!host.isConnected){previous=0;return}
  const animate=!paused&&!drag&&((live&&!(s===1&&u>.999))||(s===3&&!hold));
  if(dirty||animate&&now-renderTime>=(live?32:120)){
   const dt=previous?Math.min((now-previous)/1000,.080):0;previous=renderTime=now;
   if(animate&&now>=nextSpin){
    orbit+=dt*.29;
    if(s===3){if(!hold)auto+=dt;wheel+=dt*.47}
   }
   dirty=false;render()
  }
  if(animate&&now<nextSpin){
   previous=0;wake=setTimeout(()=>{wake=0;schedule()},nextSpin-now)
  }else if(animate)schedule()
 }
 function reset(){
  drag=null;zoom=1;orbit=0;nextSpin=0;auto=0;wheel=2.5;hold=false;
  theta=(s===3?35:52)*radians;phi=(s===3?19:14)*radians;
  invalidate()
 }
 function set(stage){
  s=clamp(Math.floor(Number(stage)||0),0,3);
  u=0;channel=0;hold=false;t=0;
  canvas.style.cursor='grab';lastReport=-1;
  reset();if(!live)fromFrame()
 }
 function setExplode(v){
  t=clamp(Number(v)||0);hold=true;invalidate()
 }
 function setUnwrap(v){
  u=clamp(Number(v)||0);canvas.style.cursor=u>.995?'default':'grab';invalidate()
 }
 function setChannel(name){
  channel=Math.max(0,layers.indexOf(name));invalidate()
 }
 function setAngle(deg){
  theta=(Number(deg)||0)*radians;phi=(s===3?19:14)*radians;zoom=1;orbit=0;nextSpin=performance.now()+2300;invalidate()
 }
 function pause(state){
  if(paused===!!state)return;
  paused=!!state;previous=0;invalidate()
 }
 function release(e){
  if(drag&&e.pointerId===drag.id){drag=null;canvas.style.cursor='grab';nextSpin=performance.now()+3100;invalidate()}
 }
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0||drag||u>.995)return;
  canvas.setPointerCapture(e.pointerId);
  theta+=.36*Math.sin(orbit);orbit=0;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:theta,b:phi};
  canvas.style.cursor='grabbing'
 });
 canvas.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  theta=drag.a-(e.clientX-drag.x)*5/width;
  phi=clamp(drag.b+(e.clientY-drag.y)*2.65/height,.043,1.47);
  invalidate()
 });
 for(const name of ['lostpointercapture','pointerup','pointercancel'])canvas.addEventListener(name,release);
 canvas.addEventListener('dblclick',reset);
 canvas.addEventListener('wheel',e=>{
  if((!e.altKey&&!e.ctrlKey)||u>.995)return;
  e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.0016),.72,1.70);invalidate()
 },{passive:false});
 canvas.addEventListener('webglcontextlost',fallback);
 const io=new IntersectionObserver(items=>{seen=items[items.length-1].isIntersecting;previous=0;invalidate()});
 io.observe(host);
 const ro=new ResizeObserver(measure);ro.observe(host);
 document.addEventListener('visibilitychange',invalidate);
 function destroy(){
  gone=true;ro.disconnect();io.disconnect();cancelAnimationFrame(request);clearTimeout(wake);
  document.removeEventListener('visibilitychange',invalidate);
  if(rig)rig.dispose();if(renderer)renderer.dispose();
  canvas.remove();front.remove()
 }
 reset();measure();create();
 return {set,pause,reset,setUnwrap,setChannel,setExplode,setAngle,destroy,get live(){return live}}
};
})(window);
;
/* site.js */
(() => {
'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const D=window.SURVEY_DATA, html=document.documentElement;
const defs={
 cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"/>',
 down:'<path d="M12 3v18m-7-7 7 7 7-7"/>',arrow:'<path d="M3 12h18m-7-7 7 7-7 7"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M3 12h18"/>',
 quote:'<path fill="currentColor" stroke="none" d="M10.6 4v5.2c-2.7.3-3.8 1.7-3.9 3.5h3.8V20H2.6v-6.4C2.6 7.9 5.3 4.7 10.6 4Zm10.9 0v5.2c-2.7.3-3.8 1.7-3.9 3.5h3.8V20h-7.9v-6.4c0-5.7 2.7-8.9 8-9.6Z"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
 file:'<path d="M6 2.5h8l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1ZM14 3v5h5M9 12h6m-6 4h5"/>',
 ne:'<path d="M5 19 19 5M6 5h13v13"/>',
 play:'<path fill="currentColor" stroke="currentColor" stroke-width="2.2" d="M5 3.5 20 12 5 20.5z"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',up:'<path d="M12 21V3m-7 7 7-7 7 7"/>',plus:'<path d="M12 4v16M4 12h16"/>',
 orbit:'<path d="M5 8c-6 3-4 9 7 9 15 0 13-11 1-11H8m3-3L8 6l3 3"/><circle cx="12" cy="12" r="1"/>',
 pause:'<path stroke-width="3" d="M8 5v14m8-14v14"/>',reset:'<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 15H3V3h12v1"/>'
};
const svg=k=>'<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+defs[k]+'</svg>';
const icon=k=>'<i data-icon="'+k+'">'+svg(k)+'</i>';
all('i[data-icon]').forEach(i=>i.innerHTML=svg(i.dataset.icon));
const bilingual=all('[data-zh]').map(el=>[el,el.innerHTML,el.dataset.zh]);
const motionOK=matchMedia('(prefers-reduced-motion: no-preference)').matches;
const tr=(en,zh)=>html.lang==='zh'?zh:en, say=pair=>tr(...pair);
const title=[['Objects','物体'],['Characters','角色'],['Scenes','场景']];
const chosen=[['Rover','探测车'],['Astronaut','宇航员'],['Outpost','前哨站']];
const stepNames=[['Point cloud','点云'],['Mesh topology','网格拓扑'],['Materials','材质'],['Motion','运动']];
const info=[
 [
 ['Samples reveal the shape of the wheels and sensor mast. Without edges, a point alone says little about which surface it belongs to.','采样点勾勒出车轮和传感器支架的形状。单看一个没有连边的点，很难判断它属于哪个表面。'],
 ['Trace the tire tread and the gaps around each hub. Separate wheel meshes allow each wheel to turn independently.','沿轮胎花纹观察轮毂周围的间隙。车轮采用独立网格，才能分别绕轴转动。'],
 ['Watch how the light moves across the rubber tires, painted panels and reflective sensor glass as you turn the rover.','转动探测车，观察光线在橡胶轮胎、漆面外壳和传感器玻璃上呈现的不同反射。'],
 ['The wheel hubs spin, the suspension rises and the sensor pans. Watch how the camera stays attached to the mast through each turn.','轮毂转动、悬挂起伏，传感器左右摆动。观察相机转向时与支架的连接。']
 ],[
 ['Orbit the scan to see where the arms meet the torso. The gaps under the arms are hard to recover from one view.','旋转点云，查看手臂与躯干的交接处。腋下空隙很难仅用一个视角还原。'],
 ['Look at the joints between the rigid suit segments. These edges define where one part ends and another can rotate.','观察航天服硬质部件之间的关节。边界决定了相邻部件在哪里分开和旋转。'],
 ['The dark visor reflects the environment. The fabric and rigid shell scatter light differently as the view changes.','深色面罩映出周围环境。改变视角，观察织物和硬质外壳对光线的不同反应。'],
 ['Follow one foot through a stride. Its path combines the rotation of the hip, knee and ankle with the rise of the pelvis.','跟踪迈步时一只脚的轨迹，观察髋、膝、踝的转动如何与骨盆起伏相配合。']
 ],[
 ['The sample cloud shows the station’s footprint and the space above the roof. Rotate it to separate the antenna from the buildings.','点云展示了前哨站的占地范围和屋顶上方的空间。旋转模型，分辨天线与建筑的轮廓。'],
 ['Follow the edges of the doorway. Sliding panels need a gap in the wall and space on either side to open.','沿舱门边缘查看网格。滑动门需要墙体留出开口，两侧也要留出收纳门板的空间。'],
 ['The glazed openings and painted wall panels share the same lighting. Orbit the station to compare their reflections.','观察同一光照下的玻璃和涂装墙板。绕前哨站旋转，对比两种表面的反射。'],
 ['Track the moving antenna and the sliding doors. Each part needs an unobstructed path through the surrounding structure.','观察天线旋转和舱门开合。每个活动部件的运动路径都要避开周围结构。']
 ]
];
let current=0, asset=3,stage=2,view=null,paused=!motionOK;
const menu=$('#menu'), header=$('#header');
function toggleNav(flag){header.classList.toggle('open',flag);$('#nav-toggle').setAttribute('aria-expanded',String(flag));$('#nav-toggle i').innerHTML=svg(flag?'close':'menu')}
$('#nav-toggle').onclick=()=>toggleNav(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(header.classList.contains('open')&&!e.composedPath().includes($('#nav-toggle')))toggleNav(false)});
window.addEventListener('keydown',e=>{if(e.key==='Escape')toggleNav(false)});
const links=all('#menu a'),sections=links.map(el=>$(el.hash));
// Long fragment jumps should not start every demonstration en route.
// Leave navigation, focus, history and the URL to the browser.
let smoothTimer;
function directJump(target){
 if(!target||Math.abs(target.getBoundingClientRect().top)<innerHeight*1.8)return;
 html.style.scrollBehavior='auto';
 clearTimeout(smoothTimer);
 smoothTimer=setTimeout(()=>html.style.removeProperty('scroll-behavior'),180)
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]');
 if(link&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)directJump(document.getElementById(link.hash.slice(1)))
},true);
const progressBar=$('.progress');
let queued=false,activeLink=-1,sectionTops=null,scrollRange=1;
function onScroll(){
 queued=false;
 if(!sectionTops){
  sectionTops=sections.map(s=>s.getBoundingClientRect().top+scrollY);
  scrollRange=Math.max(1,html.scrollHeight-innerHeight)
 }
 const f=scrollY/scrollRange;
 const idx=f>.998?links.length-1:Math.max(0,sectionTops.findLastIndex(y=>y<scrollY+Math.max(110,innerHeight*.3)));
 header.classList.toggle('scrolled',scrollY>25);
 progressBar.style.transform='scaleX('+Math.min(1,f)+')';
 if(idx!==activeLink){
  (links[activeLink]||links[0]).removeAttribute('aria-current');
  links[idx].setAttribute('aria-current','location');activeLink=idx;
 }
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(onScroll)}}
function updateOffsets(){sectionTops=null;schedule()}
const sectionSizes=new ResizeObserver(updateOffsets);
for(const section of [...sections,document.body])sectionSizes.observe(section);
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',updateOffsets);onScroll();
const cover=$('#cover'), coverControl=$('#cover-control'), movie=$('#movie');
// The PDF outline sets the page destinations. Counts use unique records per chapter.
const topicsBySection={
 2:[[4,'3D representations','三维表示'],[4,'Generative paradigms','生成范式']],
 3:[[6,'Objects','物体数据'],[6,'Avatars','角色数据'],[6,'Scenes','场景数据'],[7,'Data gaps','结构性缺口']],
 7:[[20,'Fidelity','几何与外观保真度'],[20,'Usability','可用性与部署'],[21,'Scene & human evaluation','场景与人工评测']],
 8:[[22,'Data & control','数据与可控性'],[22,'Physics','物理约束'],[22,'Persistent state','持久状态'],[23,'Scale, cost & society','规模、效率与社会影响']]
};
const chaptersIndex=[
 [['Introduction','引言'],['What makes a model <em>usable?</em>','模型何时可以交付？'],['A render shows the shape. Try opening a drawer or closing a pair of scissors and the hidden structure starts to matter. The survey follows three asset types from data to use in a scene.','抽屉能否拉开，剪刀能否合拢？这些操作能暴露静态渲染看不见的结构问题。综述从数据出发，追踪物体、角色与场景如何进入实际应用。']],
 [['Representations','表示与生成'],['How is shape <em>stored?</em>','如何描述形状？'],['A point cloud samples a surface. A mesh records how those samples connect. The representation controls what an artist can edit, while the learning objective shapes what the model preserves.','点云对表面采样，网格还记录点之间的连接。三维表示决定了艺术家可以编辑哪些信息，学习目标则影响模型会保留哪些特征。']],
 [['Data & benchmarks','数据与基准'],['What do datasets <em>capture?</em>','数据覆盖了什么？'],['Compare part labels, captured motion and room layouts. Which datasets record how parts move, how clothes deform or whether a room is traversable?','对照物体部件、角色动作与室内布局的标注。哪些数据集记录部件怎样运动、衣物如何变形，或房间能否通行？']],
 [['Objects & props','通用物体与道具'],['From surface to <em>asset</em>','从表面到资产'],['Follow one object through geometry, topology and appearance. The car in the studio lets you trace a stripe from its flat texture map onto the curved body.','沿几何、拓扑与外观三条路线观察同一个物体。在工坊里，可以追踪平面贴图上的条纹如何贴合弯曲的车身。']],
 [['Characters & avatars','角色与化身'],['Where does a limb <em>bend?</em>','关节如何弯曲？'],['Start with a body template, then compare full-body synthesis with head and face models. A moving elbow shows how bone placement and skin weights affect the surface.','从人体模板出发，对照全身合成与头部、面部建模。弯曲手肘，观察骨骼位置与蒙皮权重如何影响皮肤表面。']],
 [['Scenes & environments','场景与环境'],['From props to <em>places</em>','从物体到场景'],['Layout gives objects a place and a relationship to their surroundings. Trace the path from populating a room to building terrain and interactive worlds.','布局决定物体的位置及其与周围环境的关系。从室内物体摆放出发，进一步看地形、远景与可交互世界的生成。']],
 [['Evaluation','评测协议'],['Does it <em>work?</em>','资产能正常使用吗？'],['Compare geometry and appearance, then test the exported asset. Ask several people to carry out the same interaction in the scene and report where the task fails.','先衡量几何和外观的保真度，再测试导出后的资产。让不同使用者在场景中完成同一项交互，记录任务在哪一步失败。']],
 [['Open challenges','开放挑战'],['What persists <em>after an edit?</em>','编辑后还剩下什么？'],['Can generated worlds preserve edits, respect physical constraints and remember actions? Scaling up also raises questions about computation, data rights and consent.','生成的世界如何保留编辑、遵守物理约束并记住操作结果？扩大规模还涉及算力成本、数据权利与使用授权。']],
 [['Conclusion','结论'],['From a render to <em>interaction</em>','从渲染走向交互'],['The next test depends on the task. Look for editable surfaces on an object, joint deformation on a character and navigable space in a scene.','验证方法取决于资产的用途。物体要看表面是否可编辑，角色要看关节如何变形，场景则要检查通行空间。']]
];
let pageIndex=0;
const pad=x=>String(x).padStart(2,'0');
function refs(section,query=''){
 if(window.openSurveyLibrary)window.openSurveyLibrary({section,query});
 else location.hash='library'
}
function showGuide(n=pageIndex,byKey=false){
 pageIndex=(n+9)%9;
 const entry=D.sections[pageIndex],sec=entry.id;
 const papers=D.references.filter(r=>r.sections.includes(sec));
 const index=$('.folio-index');
 index.setAttribute('aria-label',tr('Survey chapters','论文章节'));
 if(!index.children.length ||index.lang!==html.lang){
  index.lang=html.lang;
  index.innerHTML=chaptersIndex.map(([label],i)=>'<button type="button" data-page="'+i+'"><small>'+pad(i+1)+'</small>'+say(label)+icon('arrow')+'</button>').join('');
  [...index.children].forEach((b,i)=>b.onclick=()=>showGuide(i))
 }
 [...index.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(pageIndex===i)));
 const active=index.children[pageIndex];
 if(byKey)active.focus({preventScroll:true});
 if(index.scrollWidth>index.clientWidth+1)index.scrollLeft=active.offsetLeft-(index.clientWidth-active.clientWidth)/2;
 const href='downloads/paper.pdf#page='+entry.page;
 const part=chaptersIndex[pageIndex];
 const annotation=tr('Section ','第 ')+pad(sec)+tr('',' 节')+' <i></i> '+tr('Page ','第 ')+pad(entry.page)+tr('',' 页');
 const link=papers.length?'<button class="ref-link" type="button">'+tr(papers.length+' cited papers',papers.length+' 篇引用文献')+icon('arrow')+'</button>':'<button class="ref-link" type="button">'+tr('Cite this survey','引用本文')+icon('quote')+'</button>';
 $('.folio-text').innerHTML='<div class="folio-copy"><small>'+annotation+'</small><h2>'+say(part[1])+'</h2><p>'+say(part[2])+'</p><div><a href="'+href+'" class="pill watch" target="_blank" rel="noopener">'+tr('Read section','阅读本节')+icon('ne')+'</a>'+link+'</div></div>';
 if(topicsBySection[sec]){
  const ul=document.createElement('ul');ul.className='guide-topics';
  ul.innerHTML=topicsBySection[sec].map(([pg,en,cn],i)=>'<li><a href="downloads/paper.pdf#page='+pg+'" target="_blank" rel="noopener">§'+sec+'.'+(i+1)+' '+tr(en,cn)+' ↗</a></li>').join('');
  $('.folio-copy p').after(ul)
 }
 if(sec>=4 && sec<=6){
  const a=document.createElement('a');a.className='folio-jump';a.href='#'+['objects','avatars','scenes'][sec-4];
  a.innerHTML=tr('Explore '+(sec===4?3:4)+' topics','进入本章 '+(sec===4?3:4)+' 个小节')+icon('down');
  $('.folio-copy').append(a)
 }
 $('.folio-text button').onclick=()=>papers.length?refs(sec):openDialog('cite');
 const a=$('.paper-stack');a.href=href;a.setAttribute('aria-label',tr('Read PDF page ','阅读 PDF 第 ')+entry.page+tr('',' 页'));
 const sheet=$('.sheet');
 sheet.src='assets/edition/page-'+entry.page+'.webp';
 $('.sheet-back').src='assets/edition/page-'+D.sections[(pageIndex+1)%9].page+'.webp';
 if(motionOK && sheet.animate)sheet.animate([{transform:'translateX(-9%) rotate(-8deg)',opacity:.4},{transform:'rotate(-4deg)',opacity:1}],{duration:430,easing:'cubic-bezier(.16,.8,.37,1)'});
 $('.turn-pages span').textContent=pad(sec)+' / 09';
 buttonLabel($('#prior-page'),tr('Previous section','上一节'));
 buttonLabel($('#next-page'),tr('Next section','下一节'));
 $('.ref-link[href="#library"] span').textContent=tr('All '+D.references.length+' papers','全部 '+D.references.length+' 篇文献');
}
$('#prior-page').onclick=()=>showGuide(pageIndex-1);
$('#next-page').onclick=()=>showGuide(pageIndex+1);
$('.folio-index').onkeydown=e=>{
 const k=['ArrowUp','ArrowLeft'].includes(e.key)?-1:['ArrowDown','ArrowRight'].includes(e.key)?1:0;
 if(k){e.preventDefault();showGuide(pageIndex+k,true)}
};
$('.ref-link[href="#library"]').onclick=e=>{if(window.openSurveyLibrary){e.preventDefault();window.openSurveyLibrary({})}};

function alignGuide(){
 const rail=$('.folio-index'),active=rail.querySelector('[aria-pressed=true]');
 if(active&&rail.clientWidth<rail.scrollWidth)rail.scrollLeft=active.offsetLeft-(rail.clientWidth-active.clientWidth)/2;
}
if(window.ResizeObserver)new ResizeObserver(alignGuide).observe($('.folio-index'));
function sourcesForStudies(){
 for(const [id,sec] of [['compare','7.1'],['motion','7.2']]){
  const headline=$('#'+id+' .overline');
  let row=headline.parentElement;
  if(!row.classList.contains('context-head')){
   const box=document.createElement('div');box.className='context-head';row.insertBefore(box,headline);
   box.append(headline);row=box;
  }
  row.querySelector('.study-link')?.remove();
  row.insertAdjacentHTML('beforeend','<div class="study-link"><a href="downloads/paper.pdf#page=20" target="_blank" rel="noopener">'+tr('Read §','阅读 §')+sec+icon('ne')+'</a><button>'+tr('Related papers','相关文献')+icon('arrow')+'</button></div>');
  row.querySelector('.study-link button').onclick=()=>refs(7,'§'+sec)
 }
}
if(motionOK&&'IntersectionObserver' in window){
 const lift=new IntersectionObserver(items=>{
  for(const item of items)if(item.isIntersecting){
   lift.unobserve(item.target);
   if(item.target.animate)item.target.animate([{opacity:.18,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.16,.76,.27,1)'});
  }
 },{rootMargin:'0px 0px 25px 0px'});
 all('.section-intro,.guide-header').forEach(e=>lift.observe(e))
}

const garage=[
 {
  id:'parallax',title:['Supercar','时空超跑'],
  full:['A silver track car accelerates through a tunnel into a city at sunrise','银钛超跑穿过光环隧道，驶入日出时的城市高架'],
  heading:['Through the <em>light gate</em>','穿越光门的时空超跑'],
  lead:['Follow a titanium body shell through the paint shop. Watch the wheel assemblies lock into place before the car accelerates through the light gate.','观察银钛车壳的成形、展开与涂装。轮组装配完成后，跟随超跑冲出隧道，穿过光门驶向日出的城市。'],
  credit:['An original Blender film. The two main body panels illustrate Sections 4.1–4.3. A shader traces the mesh patterns. Wheel rotation follows a keyframed path.','原创建模与 Blender 动画。两片主车壳演示第 4.1 至 4.3 节的制作流程。网格线由着色器绘制，车轮按关键帧路径的里程转动。'],
  times:[0,5,9,12,16,20,26,34],
  labels:[['Geometry','几何生成'],['Topology','网格拓扑'],['UV unwrap','UV 展开'],['Paint','材质涂装'],['Assembly','轮组装配'],['Launch','隧道加速'],['Daybreak','穿越光门']],
  notes:[
   ['A beam moves from nose to tail. It traces the fenders and reveals the surface between the profile curves.','扫描光从车头移向车尾，勾出翼子板的轮廓，曲线之间逐渐显出车身表面。'],
   ['The scan compares a triangular pattern with the flow of the quad grid. The two body panels contain 16,192 quads.','扫描线掠过前舱，比较三角形线网与沿车身转折的四边网格。两片主车壳共含 16,192 个四边面。'],
   ['The two body panels lift away and flatten into UV islands. Follow the checker pattern around the wheel arches.','左右车壳升起，展开为两个 UV 岛。轮拱附近棋盘格的变化显示曲面与平面之间的尺度差异。'],
   ['Orange stripes travel along the panels. Roughness controls the reflections and a normal map adds fine detail to the surface.','橙黑条纹沿车壳铺开。粗糙度控制反射的锐利程度，法线贴图呈现细小的表面纹理。'],
   ['The ceramic brake discs, rims, spokes and center locks line up on each axle. The calipers stay on their carriers as the wheels begin to turn.','陶瓷刹车盘、轮圈、辐条和中心锁沿轮轴归位。车轮转动时，卡钳留在支架上。'],
   ['The camera pulls back from the spinning front wheel. Watch the overhead lights pass across the roof and travel down the door.','镜头从旋转的前轮拉远，隧道灯光掠过车顶和车门，车尾的光迹逐渐拉长。'],
   ['Concentric rings give way to a sunlit viaduct. The camera circles the car and rises above the skyline.','同心光环过后，阳光照亮高架桥面。镜头绕过车身，从上方看超跑驶向城市深处。']
  ]
 },
 {
  id:'morpho',title:['Mechanical butterfly','机械蝶'],
  full:['From a silver drop to a mechanical butterfly in flight','一滴银液化为机械蝶，飞入月下莲池'],
  heading:['The making of <em>a butterfly</em>','机械蝶的第一次飞行'],
  lead:['Follow four wings from bare geometry to a first flight over a lotus pond. Select a chapter to examine the mesh, its materials or the moving parts.','银滴落入水中，涟漪间升起一只机械蝶。点击章节，查看四片翅面如何成形、展开、着色并开始运动。'],
  credit:['An original Blender animation connecting geometry, topology and appearance in Section 4 with articulation and scene integration in Sections 5–7.','这部原创 Blender 动画用同一只机械蝶演示第 4 节的几何、拓扑与外观，并串联第 5 至 7 节的关节运动与场景应用。'],
  times:[0,5,9,13,19,22,31],labels:[
 ['Geometry','几何生成'],['Topology','网格拓扑'],['UV unwrap','UV 展开'],
 ['Materials','材质贴图'],['Articulation','翼根装配'],['Flight','飞入场景']
],
  notes:[
 ['A drop strikes the surface. Samples gather into four curved wings around the central movement.','银滴触水，采样点向中央机芯聚拢，逐渐形成四片弧形翅面。'],
 ['A sweep across the same wing compares dense triangles with a grid of 450 quads per wing.','沿同一片翅面观察密集三角网和有序四边网格的区别。每片翅面有 450 个四边面。'],
 ['The edges light up. The four wings flatten into separate UV islands. A checker pattern reveals how they use the texture space.','翼缘亮起，四片翅面展开成互不重叠的 UV 岛。观察棋盘格，检查纹理在各处的尺度。'],
 ['Base color supplies the pattern. Roughness controls the spread of highlights. The normal map catches light on the tiny scales.','底色描绘翅纹，粗糙度控制高光的宽窄，法线贴图让细小的鳞片在光下显形。'],
 ['The pins slide into the wing roots. Forewings and hindwings turn about separate pivots, slightly out of phase.','销轴嵌入翼根。前后翅绕独立的转轴先后摆动，带动双翼扇起。'],
 ['The butterfly banks over a lotus pond. Petals pass in front of it as the reflections move across its wings.','机械蝶侧身掠过莲池。花瓣从镜头前经过，水面与灯火的光在翅面上移动。']
]
 }
];
let selected=0,carousel=0,{times,labels,notes}=garage[0];
const stamp=[{cover:0,movie:0},{cover:0,movie:0}];
const chapterAt=t=>Math.max(0,Math.min(labels.length-1,times.findLastIndex(x=>x<=t)));
const quality=$('#quality');
let fullQuality=false,qualityChosen=false;
const sourceToggle=$('#cover-source');
let useSource=false;
const coverPath=id=>useSource?'assets/'+id+'.mp4':window.previewFilm(id);
function labelSource(){
 sourceToggle.setAttribute('aria-pressed',String(useSource));
 buttonLabel(sourceToggle,useSource?tr('Return to adaptive video','恢复自动画质'):tr('Play the original 1600 × 800 film','播放 1600 × 800 原片'))
}
sourceToggle.onclick=()=>{
 const at=cover.currentTime,running=!cover.paused,film=garage[selected].id;
 // Keep the current shot visible while a native range seek is pending.
 if(cover.readyState>=2&&cover.videoWidth){
  try{
   const still=document.createElement('canvas');
   still.width=cover.videoWidth;still.height=cover.videoHeight;
   still.getContext('2d').drawImage(cover,0,0);
   cover.poster=still.toDataURL('image/jpeg',.94);
  }catch{}
 }
 window.firstShot?.dispose();
 useSource=!useSource;labelSource();
 cover.pause();cover.loop=true;cover.preload='auto';
 cover.src=coverPath(film);cover.currentTime=at;
 allowCover=running;syncCover()
};
const filmPath=id=>fullQuality?'assets/'+id+'.mp4':window.previewFilm(id);
movie.src=filmPath('parallax');
function qualityLabel(){
 quality.setAttribute('aria-pressed',String(fullQuality));
 buttonLabel(quality,fullQuality?tr('Use the lighter video','切换到流畅版'):tr('Play the full-resolution film','播放高清原片'));
}
quality.onclick=()=>{
 qualityChosen=true;
 const t=movie.currentTime,rate=movie.playbackRate,playing=!movie.paused;
 fullQuality=!fullQuality;qualityLabel();
 movie.pause();movie.src=filmPath(garage[selected].id);
 movie.defaultPlaybackRate=movie.playbackRate=rate;
 if(t>0)movie.currentTime=t;
 if(playing)playFilm();else movie.preload='metadata';
};
function audioControl(){
 const on=!movie.muted&&movie.volume>0;
 const b=$('#fx');
 b.hidden=selected!==0;
 b.setAttribute('aria-pressed',String(on));
 b.querySelector('span').textContent=on?tr('Sound on','有声'):tr('Sound off','静音');
 buttonLabel(b,on?tr('Mute sound effects','关闭音效'):tr('Play with sound effects','开启音效'));
}
movie.addEventListener('volumechange',audioControl);
$('#fx').onclick=()=>{
 const enable=movie.muted||movie.volume===0;
 if(enable&&!movie.volume)movie.volume=.7;
 movie.muted=!enable;
 if(enable&&movie.paused)playFilm();
 audioControl()
};
function updateFilm(){
 audioControl();qualityLabel();labelSource();
 const clip=garage[selected], length=times.at(-1);
 home.dataset.film=clip.id; $('#film').dataset.film=clip.id;
 $('.duration').textContent='0:'+length;
 $('#film .section-intro h2').innerHTML=say(clip.heading);
 $('#film .section-intro p').textContent=say(clip.lead);
 $('#film .credit').textContent=say(clip.credit);
 seq.setAttribute('aria-label',say(clip.full));
 for(const el of [cover,movie])el.setAttribute('aria-label',say(clip.full));
 all('.film-pick').forEach((b,i)=>{
  b.setAttribute('aria-pressed',String(i===selected));
  b.querySelector('span').textContent=say(garage[i].title);
 });
 $('.film-choices').setAttribute('aria-label',tr('Select a film','选择影片'));
 $('.switcher').setAttribute('aria-label',tr('Films and artwork','影片与场景'));
}
function swapFilm(i,fromPlayer){
 if(i===selected)return;
 window.firstShot?.dispose();
 cover.loop=true;
 stamp[selected]={cover:cover.currentTime||0,movie:movie.currentTime||0};
 const wasPlaying=!movie.paused;
 movie.pause();cover.pause();selected=i;sampleTime=-1;
 ({times,labels,notes}=garage[selected]);
 const next=garage[i].id;
 for(const el of [cover,movie]){
  el.poster='assets/preview/'+next+'-poster.webp';
  el.preload='none';
  el.src=el===cover?coverPath(next):filmPath(next);
  const resume=stamp[i][el.id];
  if(resume>0&&resume<times.at(-1)-.15)el.currentTime=resume;
 }
 movie.defaultPlaybackRate=movie.playbackRate=1;
 $('#slow').textContent='1×';$('#slow').setAttribute('aria-pressed','false');
 $('.film-start').hidden=false;
 makeCuts();chapters();
 if(fromPlayer&&(wasPlaying||motionOK))playFilm();
}

const home=$('#home'), cuts=$('.cuts'), seq=$('.sequence'), expand=$('.expand-cover');
let background=false,coverPaint=-1;
window.coverBound=true;
let allowCover=motionOK&&!navigator.connection?.saveData&&!window.coverPausedEarly,coverInView=!location.hash||location.hash==='#home',coverFrame=0,lastCut=-1,steps=[];
const pinList=[[],[[.714,.631,2],[.846,.261,1]],[[.749,.27,1],[.792,.679,3]]];
// Direct manipulation of the hero film with a pre-rendered preview every half second.
const seek=$('#seek'),zone=$('.seek-zone'),pop=$('.seek-pop'),now=$('.now');
const frameLabel=t=>'00:'+String(Math.floor(t)).padStart(2,'0');
let scrubbing=false,resumeScrub=false;
function setRail(){
 seek.max=times.at(-1);seek.setAttribute('aria-label',tr('Scrub the opening film','拖动观看首屏影片'));
 $('.seek-reel i').innerHTML=times.slice(1,-1).map(t=>'<b style="left:'+t/times.at(-1)*100+'%"></b>').join('');
 if(pop.dataset.film!==garage[selected].id)pop.firstElementChild.style.backgroundImage='';
 $('#film-name').textContent=selected?'Morpho':'Parallax';
 $('.match-3d').hidden=!!selected;
}
function railAt(t){
 const txt=frameLabel(t);
 if(now.textContent!==txt)now.textContent=txt;
 const p=Math.min(1,t/times.at(-1));
 if(!scrubbing&&Math.abs(seek.valueAsNumber-t)>=.035)seek.value=String(t);
 zone.style.setProperty('--progress',p*100+'%');
}
function loadPreview(){
 const id=garage[selected].id;
 if(pop.dataset.film===id)return;
 pop.dataset.film=id;
 pop.firstElementChild.style.backgroundImage='url(assets/edition/'+id+'-seek.webp)';
}
seek.addEventListener('pointerenter',loadPreview,{passive:true});
seek.addEventListener('focus',loadPreview);
function previewAt(t){
 loadPreview();
 const ix=Math.max(0,Math.min(Math.floor(t*2),times.at(-1)*2-1));
 pop.firstElementChild.style.backgroundPosition=(ix%10*100/9)+'% '+(Math.floor(ix/10)*100/6)+'%';
 pop.lastElementChild.textContent=frameLabel(t)+'  ·  '+say(labels[chapterAt(t)]);
 const x=zone.clientWidth*t/times.at(-1);
 pop.style.left=Math.max(48,Math.min(zone.clientWidth-48,x))+'px'
}
function finishScrub(){
 if(!scrubbing)return;
 scrubbing=false;zone.classList.remove('scrub');
 allowCover=resumeScrub;syncCover()
}
seek.addEventListener('pointerdown',()=>{
 scrubbing=true;resumeScrub=!cover.paused;allowCover=false;cover.pause();
 zone.classList.add('scrub')
});
for(const event of ['pointerup','pointercancel','blur','lostpointercapture'])seek.addEventListener(event,finishScrub);
window.addEventListener('pointerup',finishScrub);
seek.addEventListener('pointermove',e=>{
 const rect=seek.getBoundingClientRect();
 previewAt(Math.min(1,Math.max(0,(e.clientX-rect.left)/rect.width))*times.at(-1))
});
seek.oninput=()=>{
 let t=Math.min(Number(seek.value),times.at(-1)-1/24);
 previewAt(t);seekCover(t);trackFrame()
};
const filmSource=[
 [['4.1',8],['4.2',10],['4.3',11],['4.3',11],['7.2',20],['6.2',18],['6.3',18]],
 [['4.1',8],['4.2',10],['4.3',11],['4.3',11],['7.2',20],['6.2',18]]
];
function filmLinks(i){
 const [sec,p]=filmSource[selected][i];
 $('#related-page').href='downloads/paper.pdf#page='+p;
 $('#related-page span').textContent=tr('Read §','阅读 §')+sec;
 $('.cinema-refs span').textContent=tr('Related papers','相关文献');
 $('.cinema-refs').onclick=()=>{movie.pause();refs(+sec[0],'§'+sec)};
 $('.match-3d span').textContent=tr('Inspect in 3D','三维拆解')
}
function openStudioFor(i){
 if(current)return inspect(current);
 if(selected)return;
 inspect(3,[0,1,1,2,3,2,2][i]??2,i===2)
}
$('#into-studio').onclick=()=>{if(current){
 const id=current===1?'avatars':'scenes';directJump($('#'+id));location.hash=id
}else openStudioFor(chapterAt(cover.currentTime))};
$('.match-3d').onclick=()=>inspect(3,[0,1,1,2,3,2,2][chapterAt(movie.currentTime)],chapterAt(movie.currentTime)===2);

function seekCover(t){
 // A jump ahead of the streamed data should use native byte-range seeking.
 if(window.firstShot){
  const b=cover.buffered;
  if(!b.length||t>b.end(b.length-1)-.05){window.firstShot.exit(t,!cover.paused);return}
 }
 if(!cover.readyState)cover.preload='auto';
 cover.currentTime=t
}
function makeCuts(){
 cuts.innerHTML=labels.map((r,i)=>'<button class="cut" data-ch="'+i+'"><span class="cut-line"></span><span class="cut-name"><b>0'+(i+1)+'</b>'+say(r)+'</span></button>').join('');
 steps=all('.cut');
 steps.forEach((b,i)=>{
  buttonLabel(b,say(labels[i])+' · 0:'+String(times[i]).padStart(2,'0')+' · '+say(notes[i]));
  b.onclick=()=>{if(current!==0)slide(selected);seekCover(times[i]+.01);allowCover=true;movie.pause();syncCover()}
 });
 lastCut=-1;
 buttonLabel(expand,tr('Play in full screen','全屏观看'));
 cuts.setAttribute('aria-label',tr('Choose a stage','选择制作阶段'));
 updateFilm();setRail();
}
function reflectCover(){
 coverControl.hidden=!!cover.error;
 coverControl.querySelector('i').innerHTML=svg(cover.paused?'play':'pause');
 buttonLabel(coverControl,cover.paused?tr('Play animation','播放首屏动画'):tr('Pause animation','暂停首屏动画'));
}
// Low-resolution light spill. Draw only while the opening is visible.
const spill=document.createElement('canvas');
spill.setAttribute('aria-hidden','true');
spill.className='light-spill';
spill.width=26;spill.height=13;
cover.before(spill);
const blur2D=spill.getContext('2d',{alpha:false});
// Apply the light spill on a tiny surface instead of blurring the entire hero.
if(blur2D && 'filter' in blur2D)blur2D.filter='blur(1.4px) saturate(1.4)';
let sampleTime=-1;
function edgeLight(t){
 if(!blur2D||selected!==0||cover.readyState<2||cover.seeking||!coverInView||
 document.hidden||document.fullscreenElement||innerWidth<=900)return;
 if(Math.abs(t-sampleTime)<.2&&!cover.paused)return;
 blur2D.globalAlpha=(cover.paused||Math.abs(t-sampleTime)>1) ? .97 : .46;
 blur2D.drawImage(cover,0,0,spill.width,spill.height);
 sampleTime=t
}
const nextCoverFrame=cover.requestVideoFrameCallback?.bind(cover)||requestAnimationFrame;
const stopCoverFrame=cover.cancelVideoFrameCallback?.bind(cover)||cancelAnimationFrame;
function trackFrame(){
 if(coverFrame)stopCoverFrame(coverFrame);
 coverFrame=0;
 if(current!==0)return;
 const t=cover.currentTime,k=chapterAt(t);
 if(!cover.paused&&coverInView&&!document.hidden&&!background&&lastCut===k&&t>=coverPaint&&t-coverPaint<.038){
  coverFrame=nextCoverFrame(trackFrame);return
 }
 coverPaint=t;
 edgeLight(t);railAt(t);
 if(k!==lastCut){
  lastCut=k;home.dataset.cut=k;
  $('#take-name').textContent=pad(k+1)+'  '+say(labels[k]);
  steps.forEach((b,i)=>{
   if(i===k)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
   b.style.setProperty('--done',i<k?'100%':'0%');
  })
 }
 if(steps[k])steps[k].style.setProperty('--done',Math.min(100,(t-times[k])/(times[k+1]-times[k])*100)+'%');
 coverControl.style.setProperty('--progress',String(100-100*t/times.at(-1)));
 if(!cover.paused&&coverInView&&!document.hidden)coverFrame=nextCoverFrame(trackFrame)
}
function syncCover(){
 const wanted=!background&&allowCover&&current===0&&(coverInView||document.fullscreenElement===cover)&&!document.hidden&&movie.paused;
 if(wanted&&cover.paused){const p=cover.play();if(p)p.catch(reflectCover)}
 else if(!wanted&&!cover.paused)cover.pause();
 reflectCover();trackFrame()
}
cover.muted=cover.defaultMuted=true;
cover.addEventListener('click',()=>{
 if(!cover.controls&&document.fullscreenElement!==cover)coverControl.click()
});
cover.addEventListener('playing',()=>{reflectCover();trackFrame()});
cover.addEventListener('pause',()=>{reflectCover();trackFrame()});
cover.addEventListener('loadeddata',trackFrame);cover.addEventListener('seeked',trackFrame);
cover.addEventListener('error',()=>{coverControl.hidden=!!cover.error});
coverControl.addEventListener('click',()=>{allowCover=cover.paused;movie.pause();syncCover()});
expand.onclick=async()=>{
 if(current!==0)slide(selected);
 movie.pause();allowCover=true;syncCover();
 try{
  if(cover.requestFullscreen){await cover.requestFullscreen();cover.controls=true}
  else if(cover.webkitEnterFullscreen)cover.webkitEnterFullscreen();
  else throw new Error('inline');
 }catch(e){movie.currentTime=cover.currentTime;playFilm();watchPosition()}
};
document.addEventListener('fullscreenchange',()=>{if(document.fullscreenElement!==cover&&cover.controls){cover.controls=false;cover.muted=true;allowCover=!cover.paused;syncCover()}});
document.addEventListener('visibilitychange',syncCover);
// The fixed header can leave a thin strip of the hero intersecting
// above Guide. Do not start a full download underneath the header.
const coverWatcher=new IntersectionObserver(entries=>{
 const e=entries.at(-1);
 coverInView=e.isIntersecting&&e.intersectionRatio>=.13;
 syncCover()
},{threshold:[0,.13]});
if(coverInView)coverWatcher.observe(home);
else{
 // Let native fragment navigation settle before observing the hero.
 html.style.scrollBehavior='auto';
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  html.style.removeProperty('scroll-behavior');
  coverWatcher.observe(home)
 }))
}
function slide(n,fromPlayer=false){
 carousel=(n+4)%4;
 current=Math.max(0,carousel-1);
 if(current===0)swapFilm(carousel,fromPlayer);
 home.classList.toggle('morpho',current===0);
 home.dataset.slide=String(carousel);
 $('#into-studio').hidden=selected===1&&!current;
 $('#into-studio span').textContent=current===1?tr('Explore characters','查看角色'):current===2?tr('Explore scenes','查看场景'):tr('Inspect in 3D','三维拆解');
 $('.take').hidden=!!current;
 header.classList.toggle('night',current===0);
 seq.hidden=current!==0;
 all('.land').forEach((a,i)=>{
  if(i===current&&a.dataset.full&&!a.src)a.src=a.dataset.full;
  a.classList.toggle('active',i===current)
 });
 all('.thumb').forEach((a,i)=>{a.setAttribute('aria-pressed',String(i===carousel));buttonLabel(a,say(i<2?garage[i].title:title[i-1]));a.querySelector('span').textContent=i===0?tr('Supercar','时空超跑'):i===1?tr('Butterfly','机械蝶'):say(title[i-1])});
 $('#slide-name').textContent=say(current===0?garage[selected].title:title[current]);$('#slide-count').textContent='0'+(carousel+1);
 $('.pin-layer').innerHTML=pinList[current].map(([x,y,k])=>{
  const text=say(title[current])+' · '+say(stepNames[k]);
  return '<button class="pin" style="left:'+x*100+'%;top:'+y*100+'%" aria-label="'+text+'" data-k="'+k+'">'+icon('plus')+'<span class="pin-label">'+text+' ↗</span></button>';
 }).join('');
 all('.pin').forEach(p=>p.onclick=()=>{
  inspect(current,+p.dataset.k)
 });
 syncCover();
}
all('.thumb').forEach((b,i)=>{
 const ready=()=>{
  const full=all('.land')[i-1];
  if(full?.dataset.full&&!full.src)full.src=full.dataset.full
 };
 b.addEventListener('pointerenter',ready,{passive:true});
 b.addEventListener('focus',ready);
 b.onclick=()=>slide(i)
});
all('.film-pick').forEach((b,i)=>b.onclick=()=>{if(selected!==i)slide(i,true);else if(movie.paused)playFilm()});
$('#prev').onclick=()=>slide(carousel-1);$('#next').onclick=()=>slide(carousel+1);
$('.switcher').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();slide(carousel+(e.key==='ArrowRight'?1:-1));all('.thumb')[carousel].focus()}};
let touch;
$('.art').addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true});
$('.art').addEventListener('touchend',e=>{if(!touch)return;const f=e.changedTouches[0],dx=f.clientX-touch.clientX;if(Math.abs(dx)>Math.max(46,Math.abs(f.clientY-touch.clientY)*1.8))slide(carousel+(dx<0?1:-1));touch=null});

const names=D.authors.map(a=>'<span>'+a.name+'<sup>'+a.affiliations.join(',')+a.marks+'</sup></span>');
$('.byline').innerHTML=names.join('');
function watchPosition(){
 const player=$('.film-player').getBoundingClientRect(), intro=$('#film .film-selector').getBoundingClientRect(), nav=header.offsetHeight;
 const y=player.bottom-intro.top+nav+105<=innerHeight?intro.top-nav-22:player.top-nav-Math.max(8,(innerHeight-nav-player.height)/2);
 window.scrollBy({top:y,behavior:motionOK&&Math.abs(y)<innerHeight*1.8?'smooth':'instant'})
}
function playFilm(){
 const p=movie.play();
 if(p)p.catch(()=>{$('.film-start').hidden=false});
}
function chapters(){
 $('.chapters').innerHTML=labels.map((label,i)=>'<button data-sec="'+times[i]+'"><img src="assets/edition/'+garage[selected].id+i+'.webp" alt="" loading="lazy"><span>'+say(label)+'</span><small>0:'+pad(times[i])+'</small></button>').join('');
 $('#film-script ol').innerHTML=notes.map(n=>'<li>'+say(n)+'</li>').join('');
 all('.chapters button').forEach(b=>b.onclick=()=>{movie.currentTime=+b.dataset.sec;playFilm()});chapterBar();
}
function chapterBar(){
 const t=movie.currentTime, n=chapterAt(t);
 const key=selected+'-'+html.lang+'-'+n;
 if(movie.dataset.scene!==key){movie.dataset.scene=key;filmLinks(n);
 $('.shot-index').textContent='0'+(n+1);
 $('.shot-text').textContent=say(notes[n]);
 $('#slow').title=tr('Change playback speed','切换播放速度');
 $('#slow').setAttribute('aria-label',$('#slow').title);
 }
 all('.chapters button').forEach((b,i)=>{
 const on=t>=times[i]&&(t<times[i+1]||i===labels.length-1);if(on)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
 b.style.setProperty('--played',Math.max(0,Math.min(100,(t-times[i])/(times[i+1]-times[i])*100))+'%')
 })
}
$('#slow').onclick=()=>{
 movie.playbackRate=movie.playbackRate===1 ? .5 : movie.playbackRate===.5 ? .25 : 1;
 $('#slow').textContent=movie.playbackRate+'×';
 $('#slow').setAttribute('aria-pressed',String(movie.playbackRate!==1));
};
movie.addEventListener('play',()=>{$('.film-start').hidden=true;syncCover()});
movie.addEventListener('pause',syncCover);
movie.addEventListener('ended',()=>$('.film-start').hidden=false);
movie.addEventListener('timeupdate',chapterBar);
$('.film-start').onclick=playFilm;
$('#watch').onclick=e=>{
 e.preventDefault();
 if(movie.ended)movie.currentTime=0;
 if(!qualityChosen&&!fullQuality&&!navigator.connection?.saveData)quality.click();
 playFilm();watchPosition()
};
const watchObserver=new IntersectionObserver(events=>{if(events[0].isIntersecting)movie.dataset.inview='1';else if(movie.dataset.inview){movie.pause();delete movie.dataset.inview}});
watchObserver.observe(movie);
// Let readers see the film as they reach it. Respect explicit playback and sound choices.
let filmStarted=false,filmCue=0,autoFilm=false;
const quietFilms=matchMedia('(prefers-reduced-motion: reduce)');
const cancelFilmCue=()=>{filmStarted=true;autoFilm=false;clearTimeout(filmCue)};
for(const ev of ['pointerdown','keydown'])$('#film').addEventListener(ev,cancelFilmCue,{capture:true,passive:true});
movie.addEventListener('play',()=>{filmStarted=true});
quietFilms.addEventListener('change',()=>{if(autoFilm&&quietFilms.matches)movie.pause()});
new IntersectionObserver(([entry])=>{
 clearTimeout(filmCue);
 if(filmStarted||entry.intersectionRatio<.4||quietFilms.matches||navigator.connection?.saveData)return;
 filmCue=setTimeout(()=>{
  if(!background&&!filmStarted&&movie.paused&&movie.muted&&!movie.ended&&!document.hidden&&!quietFilms.matches){
   autoFilm=true;playFilm()
  }
 },290)
},{threshold:[0,.4]}).observe(movie);
const carStages=[['Body shape','车身几何'],['Topology & UV','拓扑与 UV'],['Material maps','材质贴图'],['Wheel assembly','轮组装配']];
const carNotes=[
 ['Look along the unpainted fender. The curved shoulder has to meet the hood while leaving room for a wheel to turn.','沿着未上漆的翼子板观察，弧形肩线与前舱盖衔接的同时还要留出轮拱空间。'],
 ['The two shells have 16,192 quads in total. Flatten them into two UV islands. The checker pattern makes changes in scale visible.','两片车壳共有 16,192 个四边面。将它们展开成两个 UV 岛，观察棋盘格在曲面与平面上的尺度变化。'],
 ['The orange stripe follows the body panels. Switch maps to see which channel carries the color, controls reflections or adds fine surface detail.','沿车壳观察橙色拉花。切换贴图，分辨哪些信息决定底色、控制反射或呈现细微的表面起伏。'],
 ['Pull the wheels away from the body along their axles. Follow the brake assembly and the parts that rotate with the rim.','让轮组沿车轴离开车身。观察制动组件，找出随轮圈一起旋转的部件。']
];
const host=$('#vehicle'),exhibit=$('#exhibit');
let carView=null,shownStage=-1,shownAsset=-1,uv=0,channel='paint',spread=0,angle=null;
const studioPapers=[
 [['4.1',8],['4.2',10],['4.3',11],['7.2',20]],
 [['5.2',12],['5.1',12],['5.2',12],['5.4',15]],
 [['6.1',17],['6.2',18],['6.2',18],['6.4',19]]
];
const carShown=()=>asset===3;
// Download the renderer, geometry and maps in parallel. Create the
// graphics context only on approach, or when a reader asks to inspect.
let loaded=false,live,loadingThree=false,studioTimer=0,warmTimer=0,viewerWanted=false;
const pipeline=$('#pipeline'),surface=$('#pipeline .view');
function prepareViewer(){
 clearTimeout(warmTimer);
 pipeline.classList.add('nearby');
 if(carShown()&&!carView)window.preloadCarView?.();
 if(loadingThree||window.THREE)return;
 loadingThree=true;
 const script=document.createElement('script');
 script.src='assets/vendor/three.min.js';
 script.onload=()=>{
  if(!window.THREE)return script.onerror();
  loadingThree=false;
  if(viewerWanted)startViewer()
 };
 script.onerror=()=>{
  loadingThree=false;surface.removeAttribute('aria-busy');script.remove();
  if(viewerWanted&&!carView&&carShown())carView=window.createCarView(host)
 };
 document.head.append(script)
}
function startViewer(){
 clearTimeout(studioTimer);viewerWanted=true;
 if(!window.THREE){
  surface.setAttribute('aria-busy','true');
  prepareViewer();return
 }
 surface.removeAttribute('aria-busy');
 loaded=true;
 if(carShown()){
  if(view)view.pause(true);
  if(!carView&&window.createCarView)carView=window.createCarView(host);
  if(carView){
   if(shownStage!==stage||shownAsset!==asset){
    carView.set(stage);
    if(stage===1&&uv)carView.setUnwrap(uv);
    if(stage===2)carView.setChannel(channel);
    if(stage===3&&paused)carView.setExplode(spread);
    if(angle!==null)carView.setAngle(angle)
   }
   carView.pause(paused||background)
  }
 }else{
  if(carView)carView.pause(true);
  if(!view)view=window.createExhibit(exhibit,asset,stage);
  else if(shownStage!==stage||shownAsset!==asset)view.set(asset,stage);
  view.pause(paused||background)
 }
 shownStage=stage;shownAsset=asset
}
const economize=()=>navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||'');
const approaching=new IntersectionObserver(entries=>{
 clearTimeout(warmTimer);
 if(entries.at(-1).isIntersecting&&!loaded&&!economize()&&!document.hidden)
  warmTimer=setTimeout(prepareViewer,90)
},{rootMargin:'0px 0px 1900px'});
approaching.observe(pipeline);
const lazyViewer=new IntersectionObserver(entries=>{
 clearTimeout(studioTimer);
 const near=entries.at(-1).isIntersecting;
 if(near&&!loaded)studioTimer=setTimeout(startViewer,35);
 if(!near&&!loaded){viewerWanted=false;surface.removeAttribute('aria-busy')}
},{rootMargin:'0px 0px 660px'});
lazyViewer.observe(pipeline);
for(const type of ['pointerover','focusin','pointerdown']){
 document.addEventListener(type,e=>{
  if(loaded||loadingThree||window.THREE||economize())return;
  if(e.target.closest('a[href="#pipeline"],.match-3d,#objects [data-inspect]')||
     (!current&&e.target.closest('#into-studio')))prepareViewer()
 },{passive:true})
}
pipeline.addEventListener('pointerdown',()=>{if(!loaded)startViewer()},{passive:true});
pipeline.addEventListener('focusin',()=>{if(!loaded)startViewer()});
function buttonLabel(el,v){el.setAttribute('aria-label',v);el.title=v}
function updatePlayback(){
 const b=$('#still');b.innerHTML=icon(paused?'play':'pause');
 buttonLabel(b,paused?tr('Play','播放'):tr('Pause','暂停'));
 const v=carShown()?carView:view;
 if(v)v.pause(paused||background)
}
function studioControls(){
 if(!carShown())return '';
 if(stage===2)return '<div class="layers" role="group" aria-label="'+tr('Material channel','材质通道')+'">'+Object.entries({paint:['Paint','成品'],base:['Base color','底色'],roughness:['Roughness','粗糙度'],normal:['Normal','法线']}).map(([key,val])=>'<button type="button" class="layer" aria-pressed="'+(channel===key)+'" data-map="'+key+'"><i></i>'+say(val)+'</button>').join('')+'</div>';
 if(stage!==1&&stage!==3)return '';
 const unwrap=stage===1,label=unwrap?tr('UV unwrap','UV 展开'):tr('Wheel separation','轮组间距');
 const v=Math.round(100*(unwrap?uv:spread));
 return '<div class="isolate"><label for="isolate">'+label+'</label><output for="isolate" aria-live="off">'+v+'%</output><input id="isolate" type="range" min="0" max="100" step="1" value="'+v+'" style="--pos:'+v+'%"></div>'
}
function pickAngle(y){
 if(live===false||stage===1&&uv>=.995)return;
 angle=y;if(!carView)startViewer();carView?.setAngle(y);paused=true;updatePlayback();
 all('.view-presets button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.deg===angle)))
}
const modelLead=[
 ['Follow the rover’s wheel hubs from isolated samples to moving parts. Rotate the model to see how the suspension connects to the chassis.','从点云看到活动轮毂。旋转探测车，观察悬挂与底盘的连接方式。'],
 ['Examine how the suit joins at the knee. Switch to motion and follow the same limb through a stride.','先查看航天服膝部的结构，再切到运动模式，跟踪同一条腿迈步时的变化。'],
 ['Inspect the spaces between buildings and the clearance around the doors. Watch how the entrance opens as the antenna turns.','检查建筑之间的空间与舱门两侧的间隙，看看天线转动时入口如何打开。'],
 ['Orbit the car from the film. Unwrap the body panels, isolate a material map or slide the wheels off their axles.','拖动超跑，换个角度看车身。展开曲面、切换材质通道，或把轮组从车轴上拆开。']
];
function updateStudioBadge(){
 const flat=carShown()&&stage===1&&uv>=.995;
 const still=carShown()&&live===false;
 $('.studio-mode').classList.toggle('is-still',still);
 $('#pipeline .section-intro p').textContent=still?tr('Explore the car with stills from the film. Use the sliders to unfold the panels or separate the wheels.','本设备使用影片选帧展示超跑。切换制作阶段，拖动滑杆查看车壳展开和轮组拆解。'):say(modelLead[asset]);
 $('#still').hidden=flat||(still&&stage!==3);
 $('#reset').hidden=still&&stage===0;
 $('.studio-mode').textContent=carShown()&&live===false?tr('Film stills','影片选帧'):carShown()?'PARALLAX':say(chosen[asset]);
 $('.view-presets').hidden=!carShown()||live===false||flat;
 const hint=flat?tr('Flat UV layout','UV 平面图'):still?tr('Choose a stage to inspect','切换阶段查看'):tr('Drag to rotate','拖动旋转');
 $('.canvas-actions>span span').textContent=hint;
 host.tabIndex=still||flat?-1:0;
 host.setAttribute('aria-label',still||flat?hint:tr('Supercar. Use left and right arrow keys to turn.','超跑。按左右方向键旋转。'))
}
function drawStage(change){
 const isCar=carShown(),list=isCar?carStages:stepNames;
 if(change){uv=0;channel='paint';angle=null;spread=0;shownStage=-1}
 host.hidden=!isCar;exhibit.hidden=isCar;
 $('.view').dataset.stage=stage;$('.view').dataset.model=asset;
 $('.asset-tabs').innerHTML=[3,0,1,2].map(i=>'<button data-model="'+i+'" aria-pressed="'+(i===asset)+'">'+(i===3?tr('Supercar','超跑'):say(chosen[i]))+'</button>').join('');
 const [sec,pg]=isCar&&stage===1&&uv>0?['4.3',11]:studioPapers[isCar?0:asset][stage];
 $('.stages').innerHTML=list.map((name,i)=>'<button type="button" class="stage-select" aria-expanded="'+(stage===i)+'" aria-controls="stage-'+i+'"><span>'+pad(i+1)+'</span>'+say(name)+icon('plus')+'</button><div class="stage-body" id="stage-'+i+'" '+(stage===i?'':'hidden')+'><p>'+say((isCar?carNotes:info[asset])[i])+'</p>'+(stage===i?studioControls():'')+'</div>').join('');
 $('.view-presets').innerHTML=[[0,['Front','正面']],[90,['Side','侧面']],[180,['Rear','车尾']]].map(([a,t])=>'<button data-deg="'+a+'" aria-pressed="'+(a===angle)+'">'+say(t)+'</button>').join('');
 $('.studio-related').innerHTML='<a target="_blank" rel="noopener" href="downloads/paper.pdf#page='+pg+'">'+icon('file')+tr('Read §','阅读 §')+sec+icon('ne')+'</a><button class="ref-link">'+tr('Related papers','相关文献')+icon('arrow')+'</button>';
 $('.studio-related button').onclick=()=>refs(+sec[0],'§'+sec);
 if(isCar){
  const replay=document.createElement('button');replay.type='button';replay.className='replay';
  replay.innerHTML=icon('play')+tr('See in film','回看镜头');
  replay.onclick=()=>{
   if(selected!==0||current!==0)slide(0);
   movie.currentTime=times[[0,uv>.01?2:1,3,4][stage]]+.06;
   playFilm();watchPosition()
  };
  $('.studio-related').append(replay)
 }
 all('.asset-tabs button').forEach((b,i)=>b.onclick=()=>{if(+b.dataset.model===asset)return;asset=+b.dataset.model;drawStage(true);all('.asset-tabs button')[i].focus({preventScroll:true})});
 all('.stage-select').forEach((b,i)=>b.onclick=()=>{if(i===stage){
   const body=$('#stage-'+i);body.hidden=!body.hidden;
   b.setAttribute('aria-expanded',String(!body.hidden));return
  }stage=i;if(i===3)paused=!motionOK;drawStage(true);all('.stage-select')[i].focus({preventScroll:true})});
 all('.view-presets button').forEach(b=>b.onclick=()=>pickAngle(+b.dataset.deg));
 all('.layer').forEach(b=>b.onclick=()=>{
  channel=b.dataset.map;
  all('.layer').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  if(!carView)startViewer();carView?.setChannel(channel);
 });
 const range=$('#isolate');
 if(range)range.oninput=()=>{
  if(!carView)startViewer();
  const v=+range.value/100;
  reflectRange(v);
  if(stage===1){
   uv=v;carView?.setUnwrap(v);updateStudioBadge();
   const [sec,pg]=studioPapers[0][v>0?2:1],source=$('.studio-related a');
   source.href='downloads/paper.pdf#page='+pg;
   source.innerHTML=icon('file')+tr('Read §','阅读 §')+sec+icon('ne');
   $('.studio-related button').onclick=()=>refs(sec)
  }
  else {spread=v;carView?.setExplode(v);paused=true;updatePlayback()}
 };
 updateStudioBadge();if(change)startViewer();updatePlayback()
}
function reflectRange(v){
 const bar=$('#isolate');
 if(!bar)return;
 const p=String(Math.round(v*100));bar.value=p;
 bar.style.setProperty('--pos',p+'%');$('.isolate output').textContent=p+'%'
}
host.addEventListener('carspread',e=>{if(carShown()&&stage===3){spread=e.detail;reflectRange(spread)}});
host.addEventListener('carready',e=>{live=e.detail.live;updateStudioBadge()});
host.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();pickAngle(((angle??35)+(e.key==='ArrowLeft'?345:15))%360)}});
host.addEventListener('pointerdown',()=>{angle=null;all('.view-presets button').forEach(x=>x.setAttribute('aria-pressed','false'))});
$('#still').onclick=()=>{
 if(!loaded)startViewer();
 paused=!paused;
 if(!paused&&carShown()&&stage===3)carView?.set(3);
 if(!paused){angle=null;all('.view-presets button').forEach(x=>x.setAttribute('aria-pressed','false'))}
 updatePlayback()
};
$('#reset').onclick=()=>{drawStage(true);if(!loaded)startViewer();(carShown()?carView:view)?.reset()};
document.addEventListener('survey-inspect',e=>inspect(...e.detail));
function inspect(j,s=2,unfold=false){
 asset=j;stage=s;paused=!motionOK;movie.pause();drawStage(true);
 if(!loaded)startViewer();
 if(unfold&&$('#isolate')){$('#isolate').value=100;$('#isolate').dispatchEvent(new Event('input'))}
 directJump(pipeline);location.hash='pipeline'
}

window.addEventListener('blur',()=>{
 background=true;syncCover();
 if(autoFilm&&movie.muted&&!document.fullscreenElement)movie.pause();
 (carShown()?carView:view)?.pause(true)
});
window.addEventListener('focus',()=>{
 background=false;syncCover();
 (carShown()?carView:view)?.pause(paused)
});
const modal=$('#modal'),content=$('.dialog-content');
const secCN=['引言','三维表示与生成范式','数据基础与基准','通用物体和道具','角色与化身','场景与环境','评测指标与协议','开放挑战与未来方向','结论'];
const abstractCN='渲染效果出色的三维模型，在编辑或动画制作时仍可能遇到困难。我们按资产类型和制作阶段梳理三维生成研究，跟踪物体、角色和场景从训练数据到游戏及模拟器应用的过程。综述分析了网格拓扑如何影响形变、材质贴图如何支持重新打光，以及场景布局如何约束交互。这些依赖关系也提示了模型导出后应做哪些测试。在同一把剪刀的四个重建结果中，刀片运动时均未互相穿过，但其中两例出现了指环穿插。';
function openDialog(kind){
 if(kind==='cite'){
 content.innerHTML='<h2 id="modal-title">'+tr('Cite this survey','引用本文')+'</h2><p>'+tr('The citation points to the arXiv preprint. The PDF on this site includes the updated experiments.','以下条目引用 arXiv 预印本。本站 PDF 包含更新后的实验。')+'</p><pre></pre><button id="copy" class="pill black">'+icon('copy')+'<span>'+tr('Copy BibTeX','复制 BibTeX')+'</span></button><a class="pill watch" id="bib" download="3DGen-Survey.bib">'+icon('download')+tr('Save .bib','下载 .bib')+'</a>';
 content.querySelector('pre').textContent=D.bibtex;
 $('#bib').href='data:text/plain;charset=utf-8,'+encodeURIComponent(D.bibtex+'\n');
 $('#copy').onclick=async()=>{
  let done=false;try{await navigator.clipboard.writeText(D.bibtex);done=true}catch{
   const selection=getSelection();selection.selectAllChildren(content.querySelector('pre'));
   try{done=document.execCommand('copy')}catch{}if(done)selection.removeAllRanges()
  }
  if($('#copy span'))$('#copy span').textContent=done?tr('Copied','已复制'):tr('Select and copy','请选中复制');
 };
 }else{
 const toc=D.sections.map((s,i)=>'<a href="downloads/paper.pdf#page='+s.page+'" target="_blank" rel="noopener"><span>0'+s.id+'</span>'+tr(s.name,secCN[i])+icon('ne')+'</a>').join('');
 const foot=tr('† Equal contribution　‡ Internship at HKUST　§ Project lead　¶ Corresponding author','† 共同贡献　‡ 香港科技大学实习期间完成　§ 项目负责人　¶ 通讯作者');
 content.innerHTML='<h2 id="modal-title">'+tr('About the survey','关于综述')+'</h2><p class="names">'+names.join('　')+'</p><p class="details">'+D.affiliations.map((v,i)=>(i+1)+'　'+v).join('<br>')+'<br><br>'+foot+'</p><h3>'+tr('Abstract','摘要')+'</h3><p>'+tr(D.abstract,abstractCN)+'</p><h3>'+tr('Chapters','章节')+'</h3><div class="toc">'+toc+'</div>';
 }
 modal.showModal();modal.scrollTop=0;
}
all('[data-dialog]').forEach(b=>b.onclick=()=>openDialog(b.dataset.dialog));
$('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
function language(){
 bilingual.forEach(([node,en,zh])=>node.innerHTML=tr(en,zh));
 for(const [s,en,zh] of [['#prev','Previous','上一张'],['#next','Next','下一张'],['#nav-toggle','Menu','导航菜单'],['#reset','Reset view','复位视角'],['.byline','Authors and affiliations','作者和机构'],['.close','Close','关闭'],['.film-start','Play film','播放影片'],['#language','中文','English']])buttonLabel($(s),tr(en,zh));
 showGuide();sourcesForStudies();makeCuts();slide(carousel);chapters();drawStage(false);
 $('#menu').setAttribute('aria-label',tr('Main','主导航'));
 $('.asset-tabs').setAttribute('role','group');
 $('.asset-tabs').setAttribute('aria-label',tr('Select a model','选择模型'));
 $('.view-presets').setAttribute('aria-label',tr('Camera presets','相机预设'));
 $('footer .outline-round').setAttribute('aria-label',tr('Back to top','回到顶部'));
 document.dispatchEvent(new CustomEvent('survey-lang',{detail:{lang:html.lang}}));schedule()
}
$('#language').onclick=()=>{
 const focus=[...sections,$('.film-player'),$('.studio'),$('#compare-ui'),$('#motion-lab'),$('#library-ui')].filter(e=>e.getBoundingClientRect().top<=innerHeight*.4).sort((a,b)=>b.getBoundingClientRect().top-a.getBoundingClientRect().top)[0];
 const top=focus?.getBoundingClientRect().top;
 html.lang=tr('zh','en');language();
 if(focus)scrollBy({top:focus.getBoundingClientRect().top-top,behavior:'instant'})
};
language()
})();
;
/* compare.js */
// Static geometry comparison. The archived render orientation and the common
// orientation used to score all six models are independent choices.
(() => {
  'use strict';
  const root = document.getElementById('compare-ui');
  const cases = window.STATIC_CASES;
  if (!root || !cases?.length || root.dataset.compareReady) return;
  root.dataset.compareReady = '1';

  const find = selector => root.querySelector(selector);
  const all = selector => root.querySelectorAll(selector);
  const t = (en, cn) => document.documentElement.lang === 'zh' ? cn : en;
  const text = (el, value) => { el.textContent = value; };
  const active = (el, yes) => el.setAttribute('aria-pressed', String(yes));
  const label = (el, value) => el.setAttribute('aria-label', value);
  const icons = {
    input:'M3 5h18v14H3ZM3 16l5-5 4 4 3-3 6 6M15 9h.01',
    left:'M3 5h18v14H3ZM12 5v14M9 12H5m2-2-2 2 2 2',
    split:'M12 3v18M8 12H2m3-3-3 3 3 3m11-3h6m-3-3 3 3-3 3',
    right:'M3 5h18v14H3ZM12 5v14m3-7h4m-2-2 2 2-2 2',
    pair:'M2 5h8v14H2ZM14 5h8v14h-8Z',
    raw:'M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 1 0 0-19ZM12 2.5v19M12 6l2-2m-2 6 5-5m-5 9 7-7m-7 11 9-9m-6 10 6-6',
    sort:'M8 20V4L4 8m12-4v16l4-4',
    descend:'M12 4v16m-6-6 6 6 6-6',
    down:'M5 12h14M12 5l7 7-7 7',
    arrow:'m6 9 6 6 6-6',
    handle:'m8 7-5 5 5 5M16 7l5 5-5 5'
  };
  const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[key]+'"/></svg>';
  let item=cases[0], lhs='REF', rhs=item.models[0].id;
  let protocol='display', second=false, mode='split', split=50, raw=false, order='';
  const model = key => item.models.find(m=>m.id===key);
  const name = key => key==='REF' ? t('Reference','参考模型') : model(key).name;
  const picture = key => key==='REF'
    ? (second ? item.inspectReference : item.reference)
    : (second ? model(key).inspectSrc : model(key).src);
  const subject = () => t(item.name,item.nameZh);
  const view = () => second?t(item.inspectName,item.inspectNameZh):t('Main view','主视角');

  // Remove near-white matte only for the optional studio view. Files and scoring stay intact.
  root.innerHTML =
    '<svg class="cmp-filter" width="0" height="0" aria-hidden="true"><defs><filter id="cmp-cutout" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -7 -7 -7 21 0"/></filter></defs></svg>'+
    '<div class="cmp-cases" role="group"></div>'+
    '<div class="cmp-layout">'+
      '<div class="cmp-viewer">'+
        '<div class="cmp-top">'+
          '<div class="cmp-pick"><select class="cmp-select"></select>'+icon('arrow')+'</div>'+
          '<div class="cmp-angles" role="group">'+
            '<button type="button" data-view="front"></button>'+
            '<button type="button" data-view="inspect"></button>'+
          '</div>'+
          '<div class="cmp-pick cmp-target"><select class="cmp-select"></select>'+icon('arrow')+'</div>'+
        '</div>'+
        '<div class="cmp-stage">'+
          '<div class="cmp-layer"><img loading="lazy" class="cmp-img cmp-b" draggable="false" decoding="async" alt=""></div>'+
          '<div class="cmp-layer"><img loading="lazy" class="cmp-img cmp-a" draggable="false" decoding="async" alt=""></div>'+
          '<img loading="lazy" class="cmp-img cmp-input" draggable="false" decoding="async" alt="" hidden>'+
          '<div class="cmp-rule" aria-hidden="true"><span>'+icon('handle')+'</span></div>'+
          '<input class="cmp-split" type="range" min="0" max="100" step="0.1" value="50">'+
        '</div>'+
        '<div class="cmp-tools"><div class="cmp-modes" role="group">'+['input','left','split','pair','right'].map(k=>
          '<button type="button" data-mode="'+k+'">'+icon(k)+'<span></span></button>').join('')+'</div>'+
          '<button class="cmp-raw" type="button">'+icon('raw')+'<span></span></button></div>'+
      '</div>'+
      '<div class="cmp-scores">'+
        '<div class="cmp-scorebar"><strong></strong><div class="cmp-options" role="group">'+
          '<button type="button" data-score="display"></button>'+
          '<button type="button" data-score="rot24"></button>'+
        '</div></div>'+
        '<div class="cmp-caption"><span></span>'+['F1','F2'].map((key,i)=>'<button type="button" data-metric="'+key+'">F@'+(i+1)+'%<i></i></button>').join('')+'</div>'+
        '<div class="cmp-list" role="group"></div>'+
        '<div class="cmp-method"></div>'+
      '</div>'+
    '</div>'+
    '<div class="cmp-meta"><div class="cmp-source"></div><div class="cmp-orientation"></div>'+
      '<a class="cmp-link" href="#motion" hidden><span></span>'+icon('down')+'</a></div>';

  const selector=find('.cmp-select'),target=find('.cmp-target select'), range=find('.cmp-split'), stage=find('.cmp-stage');
  const leftImage=find('.cmp-a'), rightImage=find('.cmp-b'), inputImage=find('.cmp-input');
  const rule=find('.cmp-rule');
  // Decode only the requested pair in advance. Keep a small working set,
  // not all six models, both viewpoints, and every object.
  const images=new Map();
  function prepare(...urls){
    if(document.hidden||navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||''))return;
    for(const src of urls){
      if(!src||images.has(src))continue;
      const img=new Image();img.decoding='async';img.fetchPriority='low';
      images.set(src,img);img.src=src;
      img.decode?.().catch(()=>images.delete(src));
      if(images.size>4)images.delete(images.keys().next().value);
    }
  }
  function intent(b,fn){
    b.addEventListener('pointerenter',fn,{passive:true});
    b.addEventListener('focus',fn);
  }
  const thumbs=cases.map(c=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='cmp-case';
    button.dataset.case=c.id;
    button.innerHTML='<img loading="lazy" alt="" width="64" height="64"><span></span>';
    button.querySelector('img').src='assets/static/'+c.id+'-thumb.webp';
    intent(button,()=>{
      if(c===item)return;
      const alt=second&&c.inspectReference;
      const src=id=>{
        if(id==='REF')return alt||c.reference;
        const entry=c.models.find(m=>m.id===id);
        return alt?entry.inspectSrc:entry.src
      };
      prepare(src(lhs),src(rhs))
    });
    button.addEventListener('click',()=>{
      if(item===c)return;
      item=c;
      if(!c.inspectReference)second=false;
      render();
    });
    find('.cmp-cases').append(button);
    return button;
  });
  const scoreButtons=item.models.map(m=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='cmp-row';
    button.dataset.id=m.id;
    button.innerHTML='<span class="cmp-model"><i></i><span><em></em><small></small></span></span>'+
      '<span class="cmp-score"><b></b><i></i></span>'.repeat(2);
    intent(button,()=>prepare(picture(m.id)));
    button.addEventListener('click',()=>pickRight(m.id));
    find('.cmp-list').append(button);
    return button;
  });
  function pickRight(id){
    if(lhs===id)lhs=rhs;
    rhs=id;
    if(mode==='input'||mode==='left')mode='split';
    if(mode==='split'&&split===100)split=50;
    render();
  }
  function setSource(){
    const holder=find('.cmp-source'), source=t(item.source,item.sourceZh);
    holder.replaceChildren();
    const addLink=(caption,url)=>{
      const a=document.createElement('a');
      a.href=url; a.target='_blank'; a.rel='noopener noreferrer';
      text(a,caption); holder.append(a);
    };
    if(!item.sourceUrl) {
      text(holder,source);
      return;
    }
    const [prefix,tail]=source.split('CAS-Bench');
    const [mid,suffix]=tail.split('CC BY 4.0');
    holder.append(prefix);
    addLink('CAS-Bench',item.sourceUrl);
    holder.append(mid);
    addLink('CC BY 4.0',item.licenseUrl);
    holder.append(suffix);
  }
  function scores(){
    text(find('.cmp-scorebar strong'), t('F-score (%)','F 分数（%）'));
    text(find('.cmp-caption span'), t('Select a model','选择对比模型'));
    label(find('.cmp-options'),t('Alignment for scoring','评分时的朝向'));
    label(find('.cmp-list'),t('Right-hand model and scores','右侧模型与分数'));
    all('[data-score]').forEach(b=>{
      const key=b.dataset.score;
      text(b,key==='display'?t('Original','原始朝向'):t('24 rotations','24 向对齐'));
      active(b,protocol===key);
    });
    const dataFields=[protocol+'F1',protocol+'F2'];
    for(const b of scoreButtons){
      const m=model(b.dataset.id);
      const selected=m.id===rhs;
      active(b,selected);
      text(b.querySelector('.cmp-model em'),m.name);
      const faces=m.faces.toLocaleString('en-US')+t(' faces',' 个面');
      text(b.querySelector('.cmp-model small'),faces);
      b.classList.toggle('cmp-left',m.id===lhs);
      const values=dataFields.map(k=>m[k]);
      b.querySelectorAll('.cmp-score').forEach((el,i)=>{
        text(el.querySelector('b'),values[i].toFixed(1));
        el.style.setProperty('--cmp-value',values[i]+'%');
      });
      const desc=m.name+', F@1% '+values[0].toFixed(1)+'%, F@2% '+values[1].toFixed(1)+'%';
      label(b,desc+', '+faces);
      b.title=t('Show on the right','在右侧显示')+' · '+desc;
    }
    const list=find('.cmp-list');
    const ranked=[...scoreButtons];
    if(order)ranked.sort((a,b)=>model(b.dataset.id)[protocol+order]-model(a.dataset.id)[protocol+order]);
    if(ranked.some((b,i)=>list.children[i]!==b))list.append(...ranked);
    all('[data-metric]').forEach(b=>{
      const selected=order===b.dataset.metric;
      active(b,selected);
      b.querySelector('i').innerHTML=icon(selected?'descend':'sort');
      b.title=selected?t('Restore model order','恢复模型顺序'):t('Sort highest first','按分数从高到低排序');
      label(b,b.textContent+' · '+b.title);
    });
    const method=protocol==='display'
      ?t('Each prediction keeps its original orientation.','保留各模型输出的原始朝向。')
      :t('Of 24 axis rotations, we use the one with the lowest Chamfer distance to the reference.','对照参考几何，从 24 种轴旋转中选取 Chamfer 距离最小的朝向进行评分。');
    text(find('.cmp-method'),method+t(' Scores average five sampling runs. Tolerances are 1% and 2% of the longest bounding-box edge.','以包围盒最长边的 1% 和 2% 为容差，取五轮表面采样的均值。'));
    text(find('.cmp-orientation'),t('Alignment changes scores only. Code-Any-Shape and Dust renders use reference-assisted alignment.','切换朝向仅更新分数。Code-Any-Shape 和 Dust 的展示图采用参考辅助对齐。'));
  }
  function setSplit(value){
    split=Math.max(0,Math.min(100,value));
    const x=+split.toFixed(1);
    if(+range.value!==x)range.value=x;
    rule.style.setProperty('--cmp-split',x+'%');
    if(mode==='split'){
      rightImage.parentNode.style.clipPath='inset(0 0 0 '+x+'%)';
      leftImage.parentNode.style.clipPath='inset(0 '+(100-x)+'% 0 0)';
    }
    const label=name(lhs)+' '+Math.round(x)+'%, '+name(rhs)+' '+Math.round(100-x)+'%';
    if(range.getAttribute('aria-valuetext')!==label)range.setAttribute('aria-valuetext',label);
  }
  function showMode(){
    const both=mode==='split', paired=mode==='pair';
    range.hidden=!both;
    find('.cmp-rule').hidden=!both;
    leftImage.hidden=!(both||paired||mode==='left');
    rightImage.hidden=!(both||paired||mode==='right');
    inputImage.hidden=mode!=='input';
    stage.dataset.mode=mode;
    stage.classList.toggle('cmp-original',raw||mode==='input');
    stage.classList.toggle('cmp-black',mode==='input'&&item.input!==item.reference);
    const toggle=find('.cmp-raw');
    toggle.disabled=mode==='input';
    active(toggle,raw||mode==='input');
    text(toggle.querySelector('span'),t('Backdrop','原底色'));
    toggle.title=mode==='input'?t('Unmodified input image','原始输入图'):raw?t('Isolate the shapes on a dark background','在暗色背景中查看模型'):t('View the original renders with white backgrounds','查看白色背景的原始渲染图');
    label(toggle,toggle.title);
    if(!both)rightImage.parentNode.style.clipPath=leftImage.parentNode.style.clipPath='none';
    const captions={
      input:t('Input','输入图'),left:t('Left','左图'),split:t('Split','滑动'),pair:t('Pair','并排'),right:t('Right','右图')
    };
    all('.cmp-modes button').forEach(b=>{
      const id=b.dataset.mode;
      text(b.querySelector('span'),captions[id]);
      const detail=id==='pair'?t('Side by side','并排对比'):id==='left'?name(lhs):id==='right'?name(rhs):id==='split'?t('Drag to compare','拖动分隔线对比'):subject();
      b.title=captions[id]+' · '+detail;
      label(b,b.title);
      active(b,mode===id);
    });
    all('[data-view]').forEach(b=>active(b,mode!=='input'&&second===(b.dataset.view==='inspect')));
    setSplit(split);
  }
  function setImage(img,url,caption){
    if(img.getAttribute('src')!==url)img.src=url;
    img.alt=caption;
  }
  function render(){
    thumbs.forEach((b,i)=>{
      active(b,cases[i].id===item.id);
      text(b.querySelector('span'),t(cases[i].name,cases[i].nameZh));
    });
    label(find('.cmp-cases'),t('Choose an object','选择物体'));
    label(find('.cmp-angles'),t('Rendering angle','渲染角度'));
    label(find('.cmp-modes'),t('Viewing mode','显示方式'));
    label(range,t('Drag to compare the two renders','拖动分隔线比较两张渲染图'));
    label(selector,t('Left-hand reference or model','左侧参考模型或生成模型'));
    selector.replaceChildren();
    for(const id of ['REF',...item.models.map(m=>m.id)]){
      const opt=new Option(name(id),id,false,id===lhs);
      selector.add(opt);
    }
    selector.title=t('Left','左图')+' · '+name(lhs);
    target.replaceChildren(...item.models.map(m=>new Option(m.name,m.id,false,m.id===rhs)));
    target.title=t('Right','右图')+' · '+name(rhs);
    label(target,t('Right-hand model','右侧模型'));
    const route=item.id==='garlic-press'?'garlic-press':item.id.startsWith('case-')?'drawer':'';
    const link=find('.cmp-link');
    link.hidden=!route;
    link.dataset.route=route;
    text(link.querySelector('span'),route==='drawer'?t('Drawer motion','抽屉运动实验'):t('Garlic press motion','压蒜器运动实验'));
    link.title=t('Open the separate motion experiment for this object','打开该物体单独进行的运动实验');
    text(find('[data-view="front"]'),t('Main view','主视角'));
    const alt=find('[data-view="inspect"]');
    alt.hidden=!item.inspectReference;
    text(alt,t(item.inspectName,item.inspectNameZh)||'');
    find('.cmp-angles').hidden=!item.inspectReference;
    const prefix=subject()+' · '+view()+' · ';
    setImage(leftImage,picture(lhs),prefix+name(lhs));
    setImage(rightImage,picture(rhs),prefix+name(rhs));
    setImage(inputImage,item.input,subject()+' · '+t('Original input image','原始输入图'));
    showMode(); scores(); setSource();
  }

  for(const b of all('[data-view]'))intent(b,()=>{
    if(second===(b.dataset.view==='inspect'))return;
    const other=id=>id==='REF'?(second?item.reference:item.inspectReference):(second?model(id).src:model(id).inspectSrc);
    prepare(other(lhs),other(rhs))
  });
  intent(find('[data-mode="input"]'),()=>prepare(item.input));
  target.addEventListener('change',()=>pickRight(target.value));
  find('.cmp-link').addEventListener('click',e=>{
    if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey)document.dispatchEvent(new CustomEvent('survey-motion',{detail:e.currentTarget.dataset.route}));
  });
  find('.cmp-raw').addEventListener('click',()=>{raw=!raw;showMode()});
  all('[data-metric]').forEach(b=>b.addEventListener('click',()=>{
    order=order===b.dataset.metric?'':b.dataset.metric;
    scores();
  }));
  selector.addEventListener('change',()=>{
    const next=selector.value;
    if(next===rhs){
      if(lhs!=='REF')rhs=lhs;
      else rhs=item.models.find(m=>m.id!==next).id;
    }
    lhs=next;
    if(mode!=='left'&&mode!=='pair')mode='split';
    if(split===0)split=50;
    render();
  });
  range.addEventListener('input',()=>setSplit(+range.value));
  range.addEventListener('keydown',event=>{
    const delta={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[event.key];
    if(delta){event.preventDefault();setSplit(split+delta*(event.shiftKey?10:1));}
  });
  range.addEventListener('dblclick',()=>setSplit(50));
  all('.cmp-modes button').forEach(b=>b.addEventListener('click',()=>{
    mode=b.dataset.mode;
    if(mode==='split'&&(split===0||split===100))split=50;
    showMode();
  }));
  all('[data-view]').forEach(b=>b.addEventListener('click',()=>{
    second=b.dataset.view==='inspect';
    if(mode==='input')mode='split';
    render();
  }));
  all('[data-score]').forEach(b=>b.addEventListener('click',()=>{
    protocol=b.dataset.score;
    scores();
  }));
  // A silent first pass shows the difference even before the divider is touched.
  // Once the reader takes the controls, keep their chosen framing.
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let touched=false,when=0,anim=0,entered=false;
  function stopPreview(){
    touched=true;cancelAnimationFrame(anim);anim=0;
  }
  function preview(){
    if(anim||!entered||touched||document.hidden||mode!=='split'||reduced.matches)return;
    if([leftImage,rightImage].every(img=>img.complete&&img.naturalWidth))anim=requestAnimationFrame(sweep);
  }
  for(const img of [leftImage,rightImage])img.addEventListener('load',preview);
  function sweep(time){
    anim=0;
    if(touched||document.hidden||!entered||reduced.matches||mode!=='split')return;
    if(!when)when=time;
    const f=Math.min((time-when)/4290,1);
    setSplit(50+34*Math.sin(f*Math.PI*2)*Math.sin(Math.PI*f)**.62);
    if(f<1)anim=requestAnimationFrame(sweep);
    else {setSplit(50);stopPreview()}
  }
  for(const ev of ['pointerdown','keydown','input','click'])root.addEventListener(ev,stopPreview,{capture:true,once:true,passive:true});
  new IntersectionObserver(([entry])=>{
    entered=entry.intersectionRatio>=.35;
    stage.classList.toggle('in-view',entered);
    if(!entered){
      cancelAnimationFrame(anim);anim=0;when=0;
      if(!touched&&mode==='split')setSplit(50)
    }else preview()
  },{threshold:[0,.35]}).observe(stage);
  document.addEventListener('visibilitychange',preview);
  document.addEventListener('survey-lang',render);
  render();
})();
;
/* motion.js */
// Native-motion replay. Geometry, transforms, measurements, and the two
// rendering paths come from the survey's archived offline motion viewer.
(() => {
  'use strict';
  const root = document.getElementById('motion-lab');
  if (!root || root.dataset.motionInit) return;
  root.dataset.motionInit = '1';
  const folder = new URL('assets/motion/', document.currentScript.src);
  const palette = [[.62,.68,.73],[.20,.71,.84],[.82,.63,.30]];
  const objects = {
    scissors: ['Scissors', '剪刀', -.24, .21],
    drawer: ['Drawer', '抽屉', .75, .425],
    'garlic-press': ['Garlic press', '压蒜器', .36, .23],
    chair: ['Folding chair', '折叠椅', .93, .19]
  };
  const roles = {ASTRA:'GPT-6 Astra', ASTRA63:'GPT-6.3 Astra', OPUS:'Claude Opus 5.6', NEON:'Gemini Neon'};
  let key = 'scissors', active = null, yaw, pitch, scale, zoom = 1;
  let speed=1, focus=null;
  let visible = false, frame = 0, drawing = 0, playing = false, timer = 0;
  let zh = document.documentElement.lang.toLowerCase().startsWith('zh');
  const tr = (en, cn) => zh ? cn : en;
  const $ = s => root.querySelector(s);
  const paths = {
    scissors: 'M9 8 21 18M9 16 21 5M9 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0m0 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    drawer: 'M3 4h18v13h-3M6 17H3V4m3 5h12v4H6V9m-1 4h14v7H5Zm6 3h2',
    'garlic-press': 'M4 15h8a3 3 0 0 1 0 6H5a1 1 0 0 1-1-1V15Zm0 0L19 4m-8 11 10 2M6 13l3-2 2 2',
    chair: 'M6 3h12l-1 5H5Zm0 5 1 5m10-5-1 5M4 13h15v3H4Zm1 8 10-5m3 5L8 16',
    play: 'M7 4 20 12 7 20Z', pause: 'M7 5H10V19H7ZM14 5H17V19H14Z',
    reset: 'M3 5v6h6M3.5 10A8.5 8.5 0 1 1 5 17',
    orbit: 'M3 13C3 7 21 7 21 12C21 16 11 17 7 15M10 13l-3 2 2 3M9 9c1-4 3-6 4-6 3 0 5 9 3 15-.8 2-2 3-3 3-1 0-2-1-2-2',
    missing: 'M4 4h16v16H4ZM4 20 20 4',
    expand:'M9 4H4v5m11-5h5v5m0 6v5h-5M4 15v5h5',
    collapse:'M4 9h5V4m6 0v5h5m0 6h-5v5M9 20v-5H4',
    previous:'M6 5v14M18 5 9 12l9 7Z', next:'M18 5v14M6 5l9 7-9 7Z',
    onset:'M5 19V5m4 0 10 7-10 7Z',
    minus:'M5 12h14', plus:'M5 12h14M12 5v14'
  };
  const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><path d="'+paths[name]+'"/></svg>';
  const clamp = (x,lo,hi) => Math.min(hi,Math.max(lo,x));

  // The archived renderer expects column-major matrices in a shared display basis.
  const I=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
  function decode(s,type){
   if(s instanceof type)return s;
   if(Uint8Array.fromBase64)return new type(Uint8Array.fromBase64(s).buffer);
   const str=atob(s),b=new Uint8Array(str.length);for(let i=0;i<b.length;i++)b[i]=str.charCodeAt(i);return new type(b.buffer)
  }
  // Reuse decoded arrays and normals when revisiting a model. The CPU path
  // shades the projected triangles itself and needs no vertex normals.
  const meshes=new WeakMap();
  function unpack(a,normals=true){
   let p=meshes.get(a);
   if(!p){
    p={v:decode(a.v,Float32Array),f:decode(a.i,Uint16Array),T:a.t?decode(a.t,Float32Array):null,c:a.c};
    meshes.set(a,p);
   }
   if(!normals||p.n)return p;
   const {v,f}=p,n=new Float32Array(v.length);
   for(let k=0;k<f.length;k+=3){
    let a=3*f[k],b=3*f[k+1],c=3*f[k+2],x=v[b]-v[a],y=v[b+1]-v[a+1],z=v[b+2]-v[a+2],u=v[c]-v[a],w=v[c+1]-v[a+1],r=v[c+2]-v[a+2];
    let nx=y*r-z*w,ny=z*u-x*r,nz=x*w-y*u;
    n[a]+=nx;n[a+1]+=ny;n[a+2]+=nz;
    n[b]+=nx;n[b+1]+=ny;n[b+2]+=nz;
    n[c]+=nx;n[c+1]+=ny;n[c+2]+=nz;
   }
   for(let k=0;k<n.length;k+=3){let h=Math.hypot(n[k],n[k+1],n[k+2])||1;n[k]/=h;n[k+1]/=h;n[k+2]/=h}
   p.n=n;return p;
  }
  function view(){
   const a=Math.cos(yaw),b=Math.sin(yaw),d=Math.cos(pitch),e=Math.sin(pitch);
   return new Float32Array([a,-b*e,b*d,0,d,e,-b,-a*e,a*d])
  }
  // Read layout before writing canvas sizes or annotations. Only the frame
  // number changes during playback, so the four views share one projection.
  let projection=null;
  function camera(){
   if(projection&&projection.yaw===yaw&&projection.pitch===pitch&&projection.active===active)return projection;
   const B=view();
   let width=0, height=0;
   for(const {size:[x,y,z]} of Object.values(active)){
    width=Math.max(width,x*Math.abs(B[0])+z*Math.abs(B[6]));
    height=Math.max(height,x*Math.abs(B[1])+y*Math.abs(B[4])+z*Math.abs(B[7]));
   }
   return projection={yaw,pitch,active,B,width,height};
  }
  function webgl(canvas,gl){
   const vert='#version 300 es\n'+
   'precision highp float;layout(location=0) in vec3 V;layout(location=1) in vec3 N;uniform mat4 M;uniform mat3 B;uniform vec3 O;uniform vec3 S;out vec3 p;out vec3 n;void main(){p=B*((M*vec4(V,1.)).xyz-O);n=B*mat3(M)*N;gl_Position=vec4(S*p,1.);}';
   const frag='#version 300 es\n'+
   'precision highp float;in vec3 p;in vec3 n;uniform vec3 C;out vec4 color;void main(){vec3 f=normalize(cross(dFdx(p),dFdy(p)));vec3 a=normalize(n);if(a.z<0.)a=-a;float d=dot(f,a);vec3 s=normalize(mix(f,a,.8*smoothstep(.87,.985,d)));vec3 l=normalize(vec3(-.60,.86,.52));vec3 b=normalize(vec3(.8,.1,.35));float t=.59+.52*max(dot(s,l),0.)+.18*max(dot(s,b),0.)+.08*s.y;vec3 h=normalize(l+vec3(0,0,1));float j=.18*pow(max(dot(s,h),0.),21.)+.055*pow(1.-clamp(s.z,0.,1.),3.);vec3 g=C*t+vec3(.025,.043,.055)+vec3(j);color=vec4(g,1.);}';
   const prog=gl.createProgram();
   for(const [kind,src] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
     const sh=gl.createShader(kind);gl.shaderSource(sh,src);gl.compileShader(sh);gl.attachShader(prog,sh);gl.deleteShader(sh)
   }
   gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
   gl.useProgram(prog);gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
   const uni=Object.fromEntries(['M','B','O','S','C'].map(n=>[n,gl.getUniformLocation(prog,n)]));
   let packets=[];
   function load(asset){
    for(let p of packets){gl.deleteVertexArray(p.vao);p.buffers.forEach(b=>gl.deleteBuffer(b))}
    packets=asset.parts.map(a=>{
     const p=unpack(a),vao=gl.createVertexArray(),buffers=[];gl.bindVertexArray(vao);
     for(const [i,arr] of [p.v,p.n,p.f].entries()){
      const buffer=gl.createBuffer();buffers.push(buffer);const t=i===2?gl.ELEMENT_ARRAY_BUFFER:gl.ARRAY_BUFFER;gl.bindBuffer(t,buffer);gl.bufferData(t,arr,gl.STATIC_DRAW);
      if(i<2){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,0,0)}
     }
     return {vao,buffers,T:p.T,count:p.f.length,c:p.c}
    });
   }
   function draw(asset,j,w,h,sz,B){
    gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix3fv(uni.B,false,B);gl.uniform3fv(uni.O,asset.center);gl.uniform3f(uni.S,2*sz/w,2*sz/h,-.48/scale);
    for(const p of packets){

     gl.bindVertexArray(p.vao);gl.uniformMatrix4fv(uni.M,false,p.T||I,p.T?16*j:0,16);gl.uniform3fv(uni.C,palette[p.c]);gl.drawElements(gl.TRIANGLES,p.count,gl.UNSIGNED_SHORT,0)
    }
   }
   return {load,draw,limit:2}
  }
  // Orthographic depth-buffer fallback for machines with WebGL disabled.
  function cpu(canvas){

   let packets=[],img,zbuf;
   const ctx=canvas.getContext('2d');
   function load(a){
    packets=a.parts.map(part=>{
     const p=unpack(part,false);
     return {...p,xy:new Float32Array(p.v.length)};
    });
   }
   function draw(asset,j,w,h,sz,B){
    if(!img||img.width!==w||img.height!==h){
     img=ctx.createImageData(w,h);zbuf=new Float32Array(w*h);
    }else img.data.fill(0);
    zbuf.fill(-Infinity);
    const buf=img.data,O=asset.center;
    for(const p of packets){
     const M=p.T?p.T.subarray(16*j,16*j+16):I,V=p.v,F=p.f,C=palette[p.c],xy=p.xy;
     for(let i=0;i<V.length;i+=3){
      let a=V[i],b=V[i+1],c=V[i+2],x=M[0]*a+M[4]*b+M[8]*c+M[12]-O[0],y=M[1]*a+M[5]*b+M[9]*c+M[13]-O[1],z=M[2]*a+M[6]*b+M[10]*c+M[14]-O[2];
      xy[i]=w/2+sz*(B[0]*x+B[3]*y+B[6]*z);xy[i+1]=h/2-sz*(B[1]*x+B[4]*y+B[7]*z);xy[i+2]=sz*(B[2]*x+B[5]*y+B[8]*z)
     }
     for(let i=0;i<F.length;i+=3){
      let a=3*F[i],b=3*F[i+1],c=3*F[i+2],x=xy[a],y=xy[a+1],z=xy[a+2],l=xy[b]-x,m=xy[b+1]-y,n=xy[b+2]-z,u=xy[c]-x,v=xy[c+1]-y,r=xy[c+2]-z;
      let det=l*v-m*u;if(Math.abs(det)<1e-6)continue;
      let x0=Math.max(0,Math.ceil(Math.min(x,x+l,x+u))),x1=Math.min(w-1,Math.floor(Math.max(x,x+l,x+u))),y0=Math.max(0,Math.ceil(Math.min(y,y+m,y+v))),y1=Math.min(h-1,Math.floor(Math.max(y,y+m,y+v)));
      if(x0>x1||y0>y1)continue;
      let t=0;
      for(let Y=y0;Y<=y1;Y++)for(let X=x0;X<=x1;X++){
       let aa=((X-x)*v-(Y-y)*u)/det,bb=((Y-y)*l-(X-x)*m)/det;if(aa<0||bb<0||aa+bb>1)continue;
       let pos=Y*w+X,D=z+aa*n+bb*r;if(D<=zbuf[pos])continue;zbuf[pos]=D;pos*=4;
       if(!t){
        const nx=(m*r-n*v)/det,ny=(l*r-n*u)/det,len=Math.hypot(nx,ny,1);
        t=.6+.57*Math.max(0,(-.55*nx+.82*ny+.66)/len)+.16*Math.max(0,(.85*nx+.23)/len);
       }
       buf[pos]=255*C[0]*t+6;buf[pos+1]=255*C[1]*t+10;buf[pos+2]=255*C[2]*t+14;buf[pos+3]=255
      }
     }
    }
    ctx.putImageData(img,0,0)
   }
   return {load,draw,limit:1.25}
  }


  const button = (css, text) => '<button type="button" class="ml-'+css+'">'+text+'</button>';
  root.innerHTML =
    '<div class="ml-top"><div class="ml-tabs" role="group">'+
      Object.keys(objects).map(id => '<button type="button" data-model="'+id+'">'+icon(id)+'<span></span></button>').join('')+
    '</div><div class="ml-orbit">'+icon('orbit')+'<span></span></div></div>'+
    '<div class="ml-work">'+
      '<div class="ml-grid"></div>'+
      '<div class="ml-events"></div>'+
      '<div class="ml-message" role="status"></div>'+
      '<div class="ml-control">'+button('play','')+
        '<div class="ml-step">'+button('previous',icon('previous'))+button('next',icon('next'))+'</div>'+
        '<output class="ml-progress" for="ml-time">0%</output>'+
        '<input type="range" id="ml-time" min="0" max="100" value="0" step="1">'+
        '<span class="ml-index"></span>'+button('speed','1×')+
        '<div class="ml-view">'+button('minus',icon('minus'))+button('plus',icon('plus'))+
        button('reset',icon('reset')+'<span></span>')+'</div>'+
      '</div>'+
    '</div><div class="ml-notes"><div class="ml-legend"></div><span class="ml-how"></span></div>';
  const slider=$('#ml-time'), play=$('.ml-play'), grid=$('.ml-grid'), message=$('.ml-message');
  const cache=new Map();
  let phase='loading',valuesDirty=false,measure=true;
  const progress=$('.ml-progress'),index=$('.ml-index'),previous=$('.ml-previous'),next=$('.ml-next');
  root.setAttribute('role','group');
  const panels=Object.entries(roles).map(([role,name])=>{
    const host=document.createElement('div');
    host.className='ml-panel';
    host.dataset.role=role;
    host.innerHTML=
      '<div class="ml-title"><span>'+name+'</span>'+button('detail',icon('expand'))+'</div>'+
      '<div class="ml-stage"><canvas tabindex="0" role="img"></canvas><span class="ml-mark" hidden></span></div>'+
      '<div class="ml-data"><div class="ml-values"></div><div class="ml-tracks"></div></div>'+
      '<div class="ml-absent" hidden>'+icon('missing')+'<strong></strong><span></span></div>';
    grid.append(host);
    const panel={role,name,host,canvas:host.querySelector('canvas'), mark:host.querySelector('.ml-mark'),
      values:host.querySelector('.ml-values'), tracks:host.querySelector('.ml-tracks'),
      absent:host.querySelector('.ml-absent'),renderer:null,asset:null,tests:[]};
    gestures(panel);
    panel.detail=host.querySelector('.ml-detail');
    panel.detail.onclick=()=>focusPanel(focus===panel?null:panel);
    return panel;
  });

  function focusPanel(target) {
    measure=true;focus=target;
    grid.classList.toggle('ml-solo',!!target);
    for(const p of panels){
      p.host.hidden=!!target&&p!==target;
      p.detail.hidden=!p.asset;
      p.detail.setAttribute('aria-pressed',String(p===target));
      const label=p===target?tr('Show all models','显示全部模型'):tr('Inspect this model','单独查看模型')+' · '+p.name;
      p.detail.title=label;
      p.detail.setAttribute('aria-label',label);
      p.detail.innerHTML=icon(p===target?'collapse':'expand');
    }
    $('.ml-orbit span').textContent=target?tr('Drag to rotate','拖动旋转'):tr('Drag to rotate all views','拖动模型可同步旋转');
    redraw();
  }
  function resize(){
    measure=true;redraw();
  }
  function redraw() {
    if (!drawing && active && visible && !document.hidden) drawing=requestAnimationFrame(draw);
  }
  function cameraHome(){
    yaw=objects[key][2]; pitch=objects[key][3]; zoom=1;
    redraw();
  }
  function orbit(x,y){
    yaw+=x; pitch=clamp(pitch+y,-1.56,1.56);
    redraw();
  }
  function magnify(k) {
    zoom=clamp(zoom*k,.55,2.8); redraw();
  }
  function gestures(p) {
    const c=p.canvas;
    let drag=null;
    c.addEventListener('pointerdown',e=>{
      if(!e.isPrimary || e.button!==0 || !p.asset)return;
      c.setPointerCapture(e.pointerId);
      drag={x:e.clientX,y:e.clientY,id:e.pointerId};
    });
    c.addEventListener('pointermove',e=>{
      if(!drag || e.pointerId!==drag.id)return;
      orbit((e.clientX-drag.x)*.012,(e.clientY-drag.y)*.012);
      drag.x=e.clientX;drag.y=e.clientY;
    });
    for(const evt of ['pointerup','pointercancel','lostpointercapture']){
      c.addEventListener(evt,e=>{if(drag?.id===e.pointerId)drag=null;});
    }
    c.addEventListener('dblclick',cameraHome);
    c.addEventListener('keydown',e=>{
      const vectors={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowDown:[0,.14],ArrowUp:[0,-.14]};
      if(vectors[e.key])orbit(...vectors[e.key]);
      else if(e.key==='Home')cameraHome();
      else if(['+','=','-'].includes(e.key))magnify(e.key==='-'?1/1.2:1.2);
      else return;
      e.preventDefault();
    });
    c.addEventListener('webglcontextlost',e=>{e.preventDefault();p.renderer=null;});
    c.addEventListener('webglcontextrestored',()=>{
      if(p.asset){initRenderer(p);resize();}
    });
  }
  function initRenderer(p) {
    if(!p.renderer){
      const gl=p.canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true});
      if(gl&&!gl.isContextLost()) {
        try {p.renderer=webgl(p.canvas,gl);}
        catch{
          const replacement=p.canvas.cloneNode(false);
          p.canvas.replaceWith(replacement); p.canvas=replacement;
          gestures(p);
        }
      }
      if(!p.renderer&&!gl?.isContextLost())p.renderer=cpu(p.canvas);
    }
    p.renderer?.load(p.asset);
  }
  function describe() {
    const f=tr('Finger loops','指环');
    switch(key){
      case 'scissors':return [[tr('Rotation','转角'),tr('Tip gap','刀尖距')],[tr('Blades','刀片'),f]];
      case 'drawer':return [[tr('Travel','位移'),tr('Support gap','支承间隙')],[tr('Tray / case','托盘与箱体')]];
      case 'garlic-press':return [[tr('Rotation','转角'),tr('Axis offset','轴向偏差')],[tr('Arm / far cup','上臂与远侧杯壁')]];
      case 'chair':return [[tr('Seat','座面转角'),tr('Inner frame','内支架转角')],[tr('Seat / backrest','座面与靠背')]];
    }
  }
  function showLabels(p) {
    const {asset:a,host,absent}=p;
    host.classList.toggle('ml-empty',!a);
    p.mark.hidden=true;
    absent.hidden=!!a||phase!=='ready';
    if(!a){
      absent.querySelector('strong').textContent=tr('No program returned','未返回程序');
      absent.querySelector('span').textContent=tr('Web service error. No motion or crossing data.','网页服务报错，无运动轨迹或穿插数据。');
      p.tests=[]; p.values.replaceChildren(); p.tracks.replaceChildren();
      return;
    }
    const [metrics,labels]=describe();
    p.canvas.setAttribute('aria-label',p.name+' · '+objects[key][+zh]+tr('. Arrow keys rotate all views. Home resets the view.','。方向键同步旋转，Home 键复位。'));
    p.values.innerHTML=metrics.map(label=>'<div><span>'+label+'</span><b></b></div>').join('');
    p.numbers=p.values.querySelectorAll('b');
    p.tracks.replaceChildren();
    p.tests=labels.map((label,i)=>{
      const track=i?a.loop:a;
      const row=document.createElement(track.hits?'button':'div');
      row.className='ml-track';
      const quantity=track.hits+' / '+track.cross.length;
      row.innerHTML='<span class="ml-label">'+label+'</span><span class="ml-count">'+quantity+'</span><span class="ml-band"></span>';
      const band=row.querySelector('.ml-band');
      let start=-1;
      for(let j=0;j<=track.cross.length;j++){
        if(track.cross[j] && start<0)start=j;
        if(!track.cross[j] && start>=0){
          const segment=document.createElement('i');
          segment.style.left=(100*start/track.cross.length)+'%';
          segment.style.width=(100*(j-start)/track.cross.length)+'%';
          band.append(segment); start=-1;
        }
      }
      if(track.hits) {
        row.type='button';
        const jump=tr('Go to first crossing at ','跳到首次穿插进度 ')+track.onset+'%';
        row.title=jump;
        row.setAttribute('aria-label',p.name+' · '+label+' · '+quantity+' · '+jump);
        row.addEventListener('click',()=>{pause(); seek(track.onset);});
      }
      p.tracks.append(row);
      return {track,row,label,caption:row.querySelector('.ml-label')};
    });
  }
  function showEvents() {
    const strip=$('.ml-events');
    strip.replaceChildren();
    strip.hidden=phase!=='ready';
    if(strip.hidden)return;
    const events=[];
    for(const p of panels)for(const {track,label} of p.tests) {
      if(track.hits&&track.onset!=null)events.push({p,label,onset:track.onset});
    }
    const info=document.createElement('span');
    info.textContent=events.length?tr('First crossing by model','各模型首次穿插'):tr('No tray–case crossings in the sampled poses.','所测姿态中，托盘与箱体未发现穿插。');
    strip.append(info);
    for(const {p,label,onset} of events.sort((a,b)=>a.onset-b.onset)){
      const b=document.createElement('button');
      b.type='button';
      b.innerHTML=icon('onset')+p.name+' <strong>'+onset+'%</strong>';
      b.dataset.onset=onset;
      b.title=p.name+' · '+label+' · '+tr('Jump to first crossing','跳到首次穿插')+' · '+onset+'%';
      b.setAttribute('aria-label',b.title);
      b.onclick=()=>{
        pause();
        if(focus&&focus!==p)focusPanel(null);
        seek(onset);
      };
      strip.append(b);
    }
  }
  function setPlay() {
    const text=playing?tr('Pause','暂停'):tr('Play','播放');
    play.innerHTML=icon(playing?'pause':'play')+'<span>'+text+'</span>';
    play.setAttribute('aria-label',text);
    play.title=text;
  }
  function localize() {
    root.setAttribute('aria-label',tr('Synchronized 3D motion comparison','同步三维运动对比'));
    root.dataset.object=key;
    $('.ml-tabs').setAttribute('aria-label',tr('Select an object','选择物体'));
    root.querySelectorAll('[data-model]').forEach(tab=>{
      tab.querySelector('span').textContent=objects[tab.dataset.model][+zh];
      tab.setAttribute('aria-pressed',String(tab.dataset.model===key));
    });
    const legends=[['fixed',tr('Fixed','固定件')],['moving',tr(key==='chair'?'Seat':'Moving',key==='chair'?'座面':'活动件')]];
    if(key==='chair')legends.push(['legs',tr('Inner frame','内支架')]);
    legends.push(['hit',tr('Crossing poses','穿插姿态')]);
    $('.ml-legend').innerHTML=legends.map(([id,value])=>'<span><i class="ml-'+id+'"></i>'+value+'</span>').join('');
    $('.ml-how').textContent=key==='drawer'
      ?tr('A zero support gap can indicate contact. A dash means no gap measurement.','零支承间隙可表示接触，横线表示该处无间隙测量值。')
      :tr('Counts show poses with crossings. Select an orange track to jump to the first one.','数字表示出现穿插的姿态数。点击橙色轨道跳到首次穿插。');
    slider.setAttribute('aria-label',tr('Motion progress','运动进度'));
    for(const [id,label] of [['minus',tr('Zoom out','缩小')],['plus',tr('Zoom in','放大')],['reset',tr('Reset view','视角复位')]]){
      const b=$('.ml-'+id); b.setAttribute('aria-label',label); b.title=label;
      if(id==='reset')b.querySelector('span').textContent=label;
    }
    setPlay();
    for(const [id,caption] of [['previous',tr('Previous pose','上一个姿态')],['next',tr('Next pose','下一个姿态')]]){
      const control=$('.ml-'+id);control.title=caption;control.setAttribute('aria-label',caption);
    }
    speedLabel();
    const loading=phase==='loading';
    root.setAttribute('aria-busy',String(loading));
    message.hidden=phase==='ready';
    grid.hidden=phase!=='ready';
    if(loading)message.textContent=tr('Loading models · ','正在加载模型 · ')+objects[key][+zh]+'…';
    if(phase==='error'){
      message.innerHTML='<span>'+tr('Unable to load these models.','无法加载模型。')+'</span>'+button('retry',tr('Retry','重试'));
      $('.ml-retry').onclick=()=>choose(key);
    }
    root.querySelectorAll('.ml-control button,.ml-control input').forEach(el=>el.disabled=phase!=='ready');
    panels.forEach(showLabels);
    focusPanel(focus);
    showEvents();
    updateValues();
    redraw();
  }
  function updateValues() {
    valuesDirty=false;
    const ratio=frame+'%',pose=tr('Pose ','姿态 ')+(frame+1)+' / 101';
    progress.textContent=ratio;
    index.textContent=pose;
    if(slider.valueAsNumber!==frame)slider.value=frame;
    slider.setAttribute('aria-valuetext',ratio+' · '+pose);
    slider.style.setProperty('--ml-time',ratio);
    if(!active)return;
    previous.disabled=frame===0;
    next.disabled=frame===100;
    for(const b of root.querySelectorAll('[data-onset]'))b.classList.toggle('ml-here',frame===+b.dataset.onset);
    const cursor=(100*(frame+.5)/101)+'%';
    const mm=x=>x==null?'—':Number(x).toFixed(2)+' mm';
    const deg=x=>x==null?'—':Number(x).toFixed(1)+'°';
    for(const p of panels){
      const a=p.asset;
      if(!a)continue;
      p.tracks.style.setProperty('--ml-cursor',cursor);
      p.numbers[0].textContent=key==='drawer'?mm(a.x[frame]):deg(a.x[frame]);
      p.numbers[1].textContent=key==='chair'?deg(a.leg[frame]):key==='garlic-press'?deg(a.metric[frame]):mm(a.metric[frame]);
      p.host.classList.toggle('ml-overlap',p.tests.some(({track})=>!!track.cross[frame]));
      for(const test of p.tests){
        const hit=!!test.track.cross[frame];
        if(hit===test.hit)continue;
        test.hit=hit;
        test.row.classList.toggle('ml-current',hit);
        test.caption.setAttribute('aria-label',hit?tr('Crossing at this pose','当前姿态出现穿插'):tr('No crossing at this pose','当前姿态未见穿插'));
      }
    }
  }
  function draw(){
    drawing=0;
    if(!active||!visible||document.hidden)return;
    if(measure){
      for(const p of panels){
        if(!p.asset||!p.renderer||p.host.hidden)continue;
        const density=Math.min(Math.max(window.devicePixelRatio||1,1.3),p.renderer.limit);
        p.w=Math.max(1,Math.round(p.canvas.clientWidth*density));
        p.h=Math.max(1,Math.round(p.canvas.clientHeight*density));
      }
      measure=false;
    }
    if(valuesDirty)updateValues();
    const {B:V,width,height}=camera();
    for(const p of panels){
      const {asset:a,canvas,w,h}=p;
      if(!a||!p.renderer||p.host.hidden)continue;
      if(canvas.width!==w)canvas.width=w;
      if(canvas.height!==h)canvas.height=h;
      const sz=Math.min(.92*w/width,.91*h/height)*zoom;
      p.renderer.draw(a,frame,w,h,sz,V);
      const point=a.loop?.point[frame];
      if(p.mark.hidden!==!point)p.mark.hidden=!point;
      if(point){
        const [x,y,z]=point.map((c,i)=>c-a.center[i]);
        p.mark.style.left=(50+100*sz*(V[0]*x+V[3]*y+V[6]*z)/w)+'%';
        p.mark.style.top=(50-100*sz*(V[1]*x+V[4]*y+V[7]*z)/h)+'%';
      }
    }
  }
  function seek(next) {
    const value=clamp(Math.round(next),0,100);
    if(frame===value)return;
    frame=value;valuesDirty=true;redraw();
  }
  function pause(){
    if(!playing)return;
    playing=false; cancelAnimationFrame(timer); setPlay();
  }
  function startPlayback(){
    if(playing){pause();return;}
    if(!active)return;
    if(frame===100)seek(0);
    playing=true; setPlay();
    let sample=frame, previous=performance.now();
    function step(time){
      if(!playing)return;
      sample+=speed*clamp(time-previous,0,150)/48;
      previous=time;
      if(Math.round(sample)!==frame)seek(sample);
      if(frame===100)pause();
      else timer=requestAnimationFrame(step);
    }
    timer=requestAnimationFrame(step);
  }
  play.addEventListener('click',startPlayback);
  slider.addEventListener('input',()=>{pause();seek(+slider.value);});
  function speedLabel(){
    const b=$('.ml-speed');
    b.textContent=speed+'×';
    b.title=tr('Change playback speed','切换播放速度')+' · '+b.textContent;
    b.setAttribute('aria-label',b.title);
  }
  $('.ml-speed').onclick=()=>{speed=speed===1 ? .5 : speed===.5 ? .25 : 1;speedLabel()};
  $('.ml-previous').onclick=()=>{pause();seek(frame-1)};
  $('.ml-next').onclick=()=>{pause();seek(frame+1)};
  $('.ml-reset').onclick=cameraHome;
  $('.ml-minus').onclick=()=>magnify(1/1.2);
  $('.ml-plus').onclick=()=>magnify(1.2);
  root.querySelectorAll('[data-model]').forEach(el=>{
    const id=el.dataset.model;
    el.onclick=()=>{if(key!==id||!ticket||phase==='error')choose(id)};
    for(const event of ['pointerenter','focus'])el.addEventListener(event,()=>warm(id));
  });

  // Preview the measured pose sequence once, using the very same replay and readouts.
  let inGrid=false,previewed=false,automatic=false,queuedDemo=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function maybePreview(){
    clearTimeout(queuedDemo);
    if(!inGrid||previewed||!active||playing||reduced.matches||document.hidden)return;
    queuedDemo=setTimeout(()=>{
      if(inGrid&&!previewed&&active&&!playing&&!reduced.matches&&!document.hidden){
        automatic=previewed=true;startPlayback()
      }
    },240)
  }
  function touched(){clearTimeout(queuedDemo);previewed=true;automatic=false}
  for(const ev of ['pointerdown','keydown','input','click'])root.addEventListener(ev,touched,{capture:true,passive:true});
  reduced.addEventListener('change',()=>{if(automatic&&reduced.matches)pause()});
  if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{
    inGrid=e.intersectionRatio>=.20;
    if(!inGrid&&automatic&&e.intersectionRatio===0){pause();automatic=false}
    maybePreview()
  },{threshold:[0,.01,.2]}).observe(grid);

  // Lossless pack: little-endian header length, JSON metadata and byte
  // planes for xyz triples, zigzag-delta indices and 4x4 pose matrices.
  function decodeMotion(bytes){
    const header=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength).getUint32(0,true);
    let off=4+header;
    const data=JSON.parse(new TextDecoder().decode(bytes.subarray(4,off)));
    function unpackField(size,stride){
      if(!Number.isInteger(size)||size<=0||size%stride||off+size>bytes.length)throw Error('Invalid motion stream');
      const field=new Uint8Array(size);
      for(let i=0;i<stride;i++)for(let j=i;j<size;j+=stride)field[j]=bytes[off++];
      return field.buffer;
    }
    for(const model of Object.values(data))for(const part of model.parts){
      part.v=new Float32Array(unpackField(part.v,12));
      const indices=part.i=new Uint16Array(unpackField(part.i,2));
      let prev=0;
      for(let k=0;k<indices.length;k++){
        const z=indices[k];
        indices[k]=prev=(prev+((z>>>1)^-(z&1)))&65535;
      }
      if(part.t)part.t=new Float32Array(unpackField(part.t,64));
    }
    if(off!==bytes.length)throw Error('Extra motion bytes');
    return data;
  }
  async function packedAsset(id,priority){
    const response=await fetch(new URL(id+'.bin',folder),{priority});
    if(!response.ok||!response.body)throw Error(id);
    const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
    return decodeMotion(new Uint8Array(await new Response(stream).arrayBuffer()));
  }
  // Classic script payloads also work in offline previews and older browsers.
  function scriptAsset(id){
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=new URL(id+'.js',folder).href;
      script.async=true;
      script.onload=()=>{
        const data=script.motionAsset;
        script.remove();
        if(data)resolve(data);else reject(new Error(id));
      };
      script.onerror=()=>{script.remove(); reject(new Error(id));};
      document.head.append(script);
    });
  }
  function requestAsset(id,priority='auto'){
    if(cache.has(id))return cache.get(id);
    const packed=folder.protocol!=='file:'&&'DecompressionStream' in window;
    const promise=packed?packedAsset(id,priority).catch(()=>scriptAsset(id)):scriptAsset(id);
    cache.set(id,promise);
    promise.catch(()=>cache.delete(id));
    return promise;
  }
  function warm(id){
    if(!document.hidden&&!navigator.connection?.saveData&&Object.hasOwn(objects,id)&&!cache.has(id)){
      requestAsset(id,'low');
    }
  }
  let ticket=0;
  async function choose(id){
    const latest=++ticket;
    pause();
    key=id; focus=null; active=null; frame=0; phase='loading';
    for(const p of panels)p.asset=null;
    cameraHome(); localize();
    try{
      const data=await requestAsset(id);
      if(latest!==ticket)return;
      scale=Math.max(...Object.values(data).map(a=>Math.hypot(...a.size)));
      let start=performance.now();
      for(const p of panels){
        p.asset=data[p.role]||null;
        if(p.asset){
          // Yield during context creation and large uploads, but reuse warm
          // renderers without a fixed three-frame wait on every tab change.
          if(p!==panels[0]&&(!p.renderer||performance.now()-start>5)){
            await new Promise(resolve=>requestAnimationFrame(resolve));
            start=performance.now();
          }
          if(latest!==ticket)return;
          initRenderer(p)
        }
      }
      active=data;phase='ready';
    }catch(err){
      if(latest!==ticket)return;
      cache.delete(id);
      active=null; phase='error';
      for(const p of panels)p.asset=null;
    }
    localize();maybePreview();
  }
  document.addEventListener('survey-motion',event=>{
    touched();
    const id=event.detail;
    if(!Object.hasOwn(objects,id))return;
    if(key!==id||phase!=='ready')choose(id);
    else {pause();focusPanel(null);cameraHome();seek(0);}
  });
  root.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&focus){const detail=focus.detail; focusPanel(null);detail.focus({preventScroll:true});}
  });
  document.addEventListener('survey-lang',event=>{
    const lang=typeof event.detail==='string'?event.detail:event.detail?.lang;
    zh=String(lang||document.documentElement.lang).toLowerCase().startsWith('zh');
    localize();
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else redraw()});
  window.addEventListener('resize',resize);
  if('ResizeObserver' in window)new ResizeObserver(resize).observe(grid);
  localize();
  if('IntersectionObserver' in window){
    // Only prefetch after reaching Compare, away from the intro and workshop.
    const compare=document.getElementById('compare');
    if(compare){
      const approaching=new IntersectionObserver(entries=>{
        if(entries.some(e=>e.isIntersecting)){
          approaching.disconnect();
          if(!ticket)warm('scissors');
        }
      });
      approaching.observe(compare);
      for(const event of ['pointerover','focusin'])compare.addEventListener(event,e=>{
        const link=e.target.closest('a[href="#motion"][data-route]');
        if(link)warm(link.dataset.route);
      });
    }
    for(const link of document.querySelectorAll('a[href="#motion"]:not([data-route])')){
      link.addEventListener('pointerdown',()=>warm(key),{passive:true});
    }
    let initTimer;
    new IntersectionObserver(entries=>{
      clearTimeout(initTimer);
      visible=entries.at(-1).isIntersecting;
      root.toggleAttribute('data-near',visible);
      if(!visible){pause();return}
      if(!ticket){
        warm(key);
        initTimer=setTimeout(()=>{if(visible&&!ticket)choose(key)},60);
      }
      else redraw()
    },{rootMargin:navigator.connection?.saveData?'0px':'0px 0px 850px'}).observe(root);
  }else{visible=true;root.toggleAttribute('data-near',true);choose(key)}
})();
;
/* library.js */
/* Standalone citation browser. Search and pagination run entirely in memory. */
(() => {
  'use strict';

  function start() {
    const host = document.getElementById('library-ui');
    const data = window.SURVEY_DATA;
    if (!host || !data || host.querySelector('.lib-root')) return;
    const rows = data.references;
    const size = 6;
    let zh = document.documentElement.lang === 'zh';
    let page = 1;
    let pool = rows, hits = rows, savedOnly = false;
    // Store citation keys, not row numbers, so a future renumbering preserves bookmarks.
    const storageKey = '3dgen-survey.reading.v1';
    const saved = new Set();
    let persistent = true;
    try {
      const keys = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]'));
      for (const r of rows) if (keys.has(r.bibkey)) saved.add(r.bibkey);
    } catch { persistent = false; }
    function persist() {
      try { localStorage.setItem(storageKey, JSON.stringify([...saved])); persistent = true; }
      catch { persistent = false; }
    }
    const open = new Set();
    const t = (en, cn) => zh ? cn : en;
    const sectionsCN = ['引言', '三维表示与生成范式', '数据基础与基准', '通用物体与道具',
      '角色与虚拟人', '场景与环境', '评估指标与协议', '开放挑战与未来方向', '结论'];
    const types = {
      'Conference paper': '会议论文', 'Journal article': '期刊论文', 'Preprint': '预印本',
      'Project or standard': '项目与规范', 'Technical report': '技术报告',
      'Workshop paper': '研讨会论文', 'Conference poster': '会议海报'
    };
    const kind = k => zh ? (types[k] || k) : k;
    const year = y => y === 'n.d.' ? t('Undated', '未标年') : y;
    const sections = data.sections.filter(s => rows.some(r => r.sections.includes(s.id)));
    const kinds = Object.keys(types).filter(k => rows.some(r => r.kind === k));
    const years = Array.from(new Set(rows.map(r => r.year))).sort((a, b) => (+b || 0) - (+a || 0));
    const shortTitles = ['Introduction', 'Representations', 'Data & benchmarks', 'Objects & props',
      'Characters', 'Scenes', 'Evaluation', 'Open challenges'];
    // Short labels track the numbered subsections in the accompanying manuscript.
    const topics = {
      2: [['3D representations','三维表示'],['Generative paradigms','生成范式']],
      3: [['Objects','通用物体'],['Characters','角色'],['Scenes','场景'],['Data gaps','数据缺口']],
      4: [['Geometry','几何生成'],['Topology','拓扑生成'],['Appearance','外观生成']],
      5: [['Structural priors','结构先验'],['Full body','全身建模'],['Head & face','头部与面部'],['Rigging & skinning','绑定与蒙皮']],
      6: [['Layout','布局生成'],['Asset placement','资产放置'],['Terrain & sky','地形与天空'],['World models','世界模型']],
      7: [['Fidelity','保真度'],['Asset usability','资产可用性'],['Scene & human evaluation','场景与人工评测']],
      8: [['Data & control','数据与可控性'],['Physical grounding','物理约束'],['Persistent worlds','持久世界'],['Scaling & impact','规模与影响']]
    };
    const sectionName = s => t(s.name, sectionsCN[s.id - 1]);
    const normalize = value => String(value).normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[‐‑‒–—]/g, '-').trim();
    const index = new Map(rows.map(r => [r.id, normalize([
      r.title, r.alias, r.authors, r.year, r.kind, types[r.kind], r.venue, r.loc,
      r.bibkey, r.doi, r.link, r.note,
      ...sections.filter(s => r.sections.includes(s.id)).map(s => s.name + ' ' + sectionsCN[s.id - 1])
    ].join(' '))]));

    function node(tag, cls, text) {
      const n = document.createElement(tag);
      if (cls) n.className = 'lib-' + cls;
      if (text != null) n.textContent = text;
      return n;
    }
    function icon(key) {
      const paths = {
        search: 'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Zm-2 4.6 5.5 5.4',
        bookmark: 'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z',
        download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
        clear: 'm6 6 12 12M6 18 18 6',
        down: 'm6 9 6 6 6-6', order: 'M4 6h16M4 12h11M4 18h6',
        link: 'M5 19 19 5M6 5h13v13', next: 'M4 12h16m-7-7 7 7-7 7',
        prev: 'M20 12H4m7-7-7 7 7 7', plus: 'M5 12h14M12 5v14', minus: 'M5 12h14'
      };
      const ns = 'http://www.w3.org/2000/svg';
      const s = document.createElementNS(ns, 'svg');
      s.setAttribute('viewBox', '0 0 24 24');
      s.setAttribute('aria-hidden', 'true');
      s.setAttribute('class', 'lib-icon');
      const path = document.createElementNS(ns, 'path');
      path.setAttribute('d', paths[key]);
      s.append(path);
      return s;
    }
    function button(cls, text) {
      const b = node('button', cls, text);
      b.type = 'button';
      return b;
    }
    function name(el, label) {
      el.setAttribute('aria-label', label);
      el.title = label;
    }
    function link(href, label, cls) {
      const a = node('a', cls, label);
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      return a;
    }
    function safeURL(raw) {
      try {
        const u = new URL(raw);
        if (u.protocol === 'https:' && !u.username && !u.password) return u.href;
      } catch (_) { /* Leave malformed or absent source links inactive. */ }
      return '';
    }
    function paperPage(p, text) {
      const a = link('downloads/paper.pdf#page=' + Number(p), text, 'paper');
      name(a, t('Open survey PDF, page ' + p, '打开综述 PDF 第 ' + p + ' 页'));
      a.append(icon('link'));
      return a;
    }

    const root = node('div', 'root');
    // Each bar is one year represented in the index. Its count respects the other filters.
    const panel = node('div', 'histogram');
    const caption = node('div', 'caption');
    const countLabel = node('span', 'count-label');
    const readout = node('strong', 'count');
    const context = node('span', 'context');
    caption.append(countLabel, readout, context);
    const chartScroll = node('div', 'chart-scroll');
    const chart = node('div', 'chart');
    chart.setAttribute('role', 'group');
    const dates = years.filter(y => y !== 'n.d.').reverse();
    const bins = dates.concat(years.includes('n.d.') ? ['n.d.'] : []).map((y,i) => {
      const b = button('bar');
      if (i && (y === 'n.d.' || +y !== +dates[i - 1] + 1)) b.classList.add('lib-gap');
      const value = node('span', 'bar-value');
      const fill = node('span', 'bar-fill');
      const label = node('span', 'bar-label');
      const compact = node('span', 'bar-compact');
      b.dataset.date = y;
      b.append(value, fill, label, compact);
      b.onclick = () => {
        date.select.value = date.select.value === y ? '' : y;
        applyFilters();
      };
      chart.append(b);
      return {y, b, value, fill, label, compact};
    });
    chart.style.setProperty('--years', bins.length);
    chartScroll.append(chart);
    panel.append(caption, chartScroll);
    const toolbar = node('div', 'toolbar');
    toolbar.setAttribute('role', 'search');
    const field = node('label', 'field');
    const query = node('input', 'search');
    query.type = 'search';
    query.autocomplete = 'off';
    query.spellcheck = false;
    field.append(icon('search'), query);
    function filter(cls) {
      const box = node('label', cls);
      box.classList.add('lib-filter');
      const select = node('select', 'select');
      if (cls === 'order') box.append(icon('order'));
      box.append(select, icon('down'));
      return {box, select};
    }
    const sec = filter('section');
    const type = filter('kind');
    const date = filter('year');
    const order = filter('order');
    toolbar.append(field, sec.box, type.box, date.box);
    let topic = '';
    const topicBar = node('div', 'topics');
    topicBar.setAttribute('role','group');
    function populateTopics() {
      const secId = sec.select.value;
      const entries = topics[secId];
      topicBar.hidden = !entries;
      topicBar.replaceChildren();
      if (!entries) return;
      name(topicBar,t('Subsections in §' + secId, '第 ' + secId + ' 节的小节'));
      const pick = (key, label) => {
        const b = button('topic');
        if (key) b.append(node('span','topic-id',key));
        b.append(node('span','topic-name',label));
        b.dataset.topic = key;
        b.onclick = () => {
          topic = key === topic ? '' : key;
          applyFilters();
        };
        topicBar.append(b);
      };
      pick('', t('Whole section','全节'));
      entries.forEach((labels, i) => pick('§' + secId + '.' + (i+1), t(...labels)));
    }
    const meta = node('div', 'meta');
    const status = node('span', 'status');
    status.setAttribute('aria-live', 'polite');
    status.setAttribute('aria-atomic', 'true');
    const clear = button('clear');
    const savedFilter = button('saved-filter');
    const savedLabel = node('span', 'saved-label');
    const savedCount = node('span', 'saved-count');
    savedFilter.append(icon('bookmark'), savedLabel, savedCount);
    const download = button('download');
    download.append(icon('download'), node('span', 'download-label', 'CSV'));
    const resetLabel = node('span', 'reset-label');
    clear.append(icon('clear'), resetLabel);
    meta.append(status, clear, savedFilter, download, order.box);
    const list = node('ul', 'list');
    const nav = node('nav', 'nav');
    const prev = button('turn');
    const next = button('turn');
    prev.append(icon('prev'));
    next.append(icon('next'));
    const jump = node('select', 'jump');
    const pos = node('label', 'position');
    const posText = node('span', 'position-text');
    posText.setAttribute('aria-hidden', 'true');
    pos.append(posText, icon('down'), jump);
    nav.append(prev, pos, next);
    root.append(panel, toolbar, topicBar, meta, list, nav);
    host.append(root);

    function setOptions(el, opts, label) {
      const old = el.value;
      el.replaceChildren(...opts.map(([v, txt]) => new Option(txt, v)));
      if (opts.some(([v]) => String(v) === old)) el.value = old;
      name(el, label);
    }
    function localize() {
      zh = document.documentElement.lang === 'zh';
      root.lang = zh ? 'zh' : 'en';
      name(toolbar, t('Search references', '检索文献'));
      name(query, t('Search by title, author, keyword, DOI or citation number', '按标题、作者、关键词、DOI 或引用编号检索'));
      query.placeholder = t('Title, author, keyword or [number]', '标题、作者、关键词或 [编号]');
      name(list, t('References', '参考文献'));
      countLabel.textContent = t('References', '参考文献');
      name(chart, t('References by publication year. Select a year to filter, select again to clear.',
        '按发表年份统计。点击年份筛选，再次点击取消。'));
      resetLabel.textContent = t('Reset', '重置');
      name(clear, t('Clear all filters', '清除全部筛选条件'));
      savedLabel.textContent = t('Saved', '已收藏');
      setOptions(sec.select, [['', t('All sections', '全部章节')], ...sections.map(s =>
        [s.id, '§' + s.id + '  ' + t(shortTitles[s.id - 1] || s.name, sectionName(s))])], t('Survey section', '综述章节'));
      setOptions(type.select, [['', t('All types', '全部类型')], ...kinds.map(k => [k, kind(k)])], t('Publication type', '文献类型'));
      setOptions(date.select, [['', t('All years', '全部年份')], ...years.map(y => [y, year(y)])], t('Publication year', '年份'));
      setOptions(order.select, [['', t('Citation order', '引用编号')], ['desc', t('Newest first', '最新优先')], ['asc', t('Oldest first', '最早优先')]], t('Sort by', '排序方式'));
      name(nav, t('Reference pages', '参考文献分页'));
      name(prev, t('Previous page', '上一页'));
      name(next, t('Next page', '下一页'));
      populateTopics();
      render();
    }

    function details(r) {
      const panel = node('div', 'details');
      const info = node('dl', 'info');
      function line(label, ...values) {
        const dd = node('dd', 'value');
        dd.append(...values);
        info.append(node('dt', 'key', label), dd);
      }
      line(t('Authors', '作者'), r.authors);
      if (r.bibkey) line(t('BibTeX key', '引文键'), node('code', 'bibkey', r.bibkey));
      line(t('Publication', '出处'), r.venue);
      if (r.doi && /^10\.\d{4,9}\/\S+$/.test(r.doi)) {
        const doi = link('https://doi.org/' + r.doi, r.doi, 'doi');
        doi.append(icon('link'));
        line('DOI', doi);
      }
      const loc = zh ? r.loc.replace(/Table /g, '表 ').replace(/Figure /g, '图 ').replace(/, /g, '、') : r.loc;
      const citations = node('div', 'pages');
      citations.append(node('span', 'location', loc));
      r.pages.forEach(p => citations.append(paperPage(p, t('p. ' + p, '第 ' + p + ' 页'))));
      line(t('Cited in', '正文引用'), citations);
      line(t('Bibliography', '文献表'), paperPage(r.refPage, t('p. ' + r.refPage, '第 ' + r.refPage + ' 页')));
      if (zh && r.note) line('核验要点', r.note);
      panel.append(info);
      return panel;
    }
    function item(r) {
      const li = node('li', 'entry');
      const head = node('div', 'entry-head');
      const toggle = button('toggle');
      const nr = node('span', 'number', '[' + r.id + ']');
      const main = node('span', 'main');
      const authors = r.authors.split(', ');
      const byline = authors.length > 4 ? authors.slice(0, 3).join(', ') + t(', et al.', ' 等') : r.authors;
      main.append(node('span', 'title', r.title), node('span', 'byline', byline));
      const yearType = node('span', 'year-type');
      yearType.append(node('span', 'date', year(r.year)), node('span', 'type', kind(r.kind)));
      const expand = node('span', 'expand');
      toggle.append(nr, main, yearType, expand);
      const mark = button('mark');
      mark.append(icon('bookmark'));
      function updateMark() {
        const chosen = saved.has(r.bibkey);
        mark.setAttribute('aria-pressed', String(chosen));
        name(mark, (chosen ? t('Remove bookmark', '取消收藏') : t('Save reference', '收藏文献')) + ' [' + r.id + ']');
      }
      mark.onclick = () => {
        if (saved.has(r.bibkey)) saved.delete(r.bibkey);
        else saved.add(r.bibkey);
        persist();
        if (savedOnly) {
          const slot = [...list.children].indexOf(li);
          applyFilters(true);
          const target = list.children[Math.min(slot, list.children.length - 1)]?.querySelector('.lib-mark');
          (target || savedFilter).focus({preventScroll:true});
        } else {
          updateMark();
          updateSaved();
        }
      };
      updateMark();
      head.append(toggle, mark);
      const url = safeURL(r.link);
      if (url) {
        const source = link(url, '', 'source');
        name(source, t('Open source', '打开原文') + ' [' + r.id + '] ' + r.title);
        source.append(icon('link'));
        head.append(source);
      }
      const panel = node('div', 'panel');
      panel.id = 'lib-ref-' + r.id;
      toggle.setAttribute('aria-controls', panel.id);
      function sync() {
        const shown = open.has(r.id);
        if (shown && !panel.firstChild) panel.append(details(r));
        panel.hidden = !shown;
        li.classList.toggle('lib-open', shown);
        toggle.setAttribute('aria-expanded', String(shown));
        expand.replaceChildren(icon(shown ? 'minus' : 'plus'));
      }
      toggle.addEventListener('click', () => {
        if (open.has(r.id)) open.delete(r.id);
        else open.add(r.id);
        sync();
      });
      li.addEventListener('keydown', e => {
        if (e.key === 'Escape' && open.delete(r.id)) {
          sync();
          toggle.focus();
        }
      });
      li.append(head, panel);
      sync();
      return li;
    }

    function updateSaved() {
      savedFilter.setAttribute('aria-pressed', String(savedOnly));
      savedCount.textContent = saved.size;
      name(savedFilter, (savedOnly ? t('Show all references', '显示全部文献') : t('Show saved references', '只看收藏')) +
        ' · ' + (persistent ? t('Saved in this browser', '保存在当前浏览器') : t('Saved for this visit', '本次浏览有效')));
    }
    function updateChart() {
      const key = date.select.value;
      const counts = new Map();
      for (const r of pool) counts.set(r.year, (counts.get(r.year) || 0) + 1);
      const peak = Math.max(1, ...counts.values());
      const available = dates.filter(y => counts.has(y));
      const span = available.length > 1 ? available[0] + ' – ' + available.at(-1) :
        available[0] || (pool.length ? year('n.d.') : '—');
      readout.textContent = hits.length;
      context.textContent = key ? year(key) : span;
      for (const {y, b, value, fill, label, compact} of bins) {
        const n = counts.get(y) || 0;
        b.setAttribute('aria-pressed', String(y === key));
        b.classList.toggle('lib-dim', Boolean(key && key !== y));
        b.disabled = !n && y !== key;
        value.textContent = n || '–';
        label.textContent = y === 'n.d.' ? t('n.d.', '未标年') : y;
        compact.textContent = y === 'n.d.' ? '—' : y.slice(-2);
        fill.style.height = (n / peak * 100) + '%';
        name(b, year(y) + ' · ' + t(n + (n === 1 ? ' reference' : ' references'), n + ' 条') +
          (y === key ? t(' · Clear year', ' · 取消年份') : ''));
      }
    }
    function render() {
      updateSaved();
      updateChart();
      for (const b of topicBar.children) b.setAttribute('aria-pressed',String(b.dataset.topic === topic));
      const total = hits.length;
      const count = Math.ceil(total / size);
      const from = size * (page - 1);
      const to = Math.min(total, from + size);
      const range = total ? (from + 1) + '–' + to : '0';
      status.textContent = t(range + ' of ' + total + (total === 1 ? ' reference' : ' references'),
        total ? '第 ' + range + ' 条，共 ' + total + ' 条' : '共 0 条');
      clear.hidden = !savedOnly && ![query, sec.select, type.select, date.select, order.select].some(el => el.value);
      name(download, t('Export all ' + total + ' results to CSV', '将全部 ' + total + ' 条结果导出为 CSV'));
      download.disabled = !total;
      list.replaceChildren(...hits.slice(from, to).map(item));
      if (!total) {
        const empty = node('li', 'empty');
        const blank = savedOnly && !saved.size;
        empty.append(node('strong', 'empty-title', blank ? t('No saved references yet', '还没有收藏文献') :
          t('No matching references', '未找到匹配的文献')), node('span', 'empty-copy', blank ?
          t('Choose the bookmark beside a paper to add it here.', '点击标题旁的书签，即可将文献加入收藏。') :
          t('Try a shorter search or clear the filters.', '请尝试更短的关键词或清除筛选条件。')));
        const remove = button('restore', t('Show all references', '查看全部文献'));
        remove.onclick = () => clear.click();
        empty.append(remove);
        list.append(empty);
      }
      prev.disabled = page <= 1;
      next.disabled = page >= count;
      nav.hidden = count <= 1;
      if (count > 1) {
        setOptions(jump, Array.from({length: count}, (_, i) => [i + 1, t('Page ' + (i + 1), '第 ' + (i + 1) + ' 页')]),
          t('Go to page', '跳转至'));
        jump.value = String(page);
        posText.textContent = t('Page ' + page + ' of ' + count, '第 ' + page + ' 页，共 ' + count + ' 页');
      }
    }
    function applyFilters(keepPage = false) {
      const words = normalize(query.value).split(/\s+/).filter(Boolean);
      pool = rows.filter(r => (!savedOnly || saved.has(r.bibkey)) && (!sec.select.value || r.sections.includes(+sec.select.value))
        && (!topic || r.loc.split(', ').includes(topic))
        && (!type.select.value || r.kind === type.select.value)
        && words.every(word => {
          const id = /^(?:\[(\d+)\]|#(\d+)|(\d{1,3}))$/.exec(word);
          return id ? r.id === Number(id[1] || id[2] || id[3]) : index.get(r.id).includes(word);
        }));
      hits = pool.filter(r => !date.select.value || r.year === date.select.value);
      const by = order.select.value;
      if (by) hits.sort((a, b) => {
        const x = +a.year, y = +b.year;
        if (!x || !y) return Number(!x) - Number(!y) || a.id - b.id;
        return (by === 'desc' ? y - x : x - y) || a.id - b.id;
      });
      page = keepPage === true ? Math.max(1, Math.min(page, Math.ceil(hits.length / size))) : 1;
      if (keepPage !== true) open.clear();
      render();
    }
    function turn(to) {
      if (to === page || to < 1 || to > Math.ceil(hits.length / size)) return;
      page = to;
      render();
      if (root.getBoundingClientRect().top < 0) {
        root.scrollIntoView({block: 'start', behavior: 'instant'});
      }
    }
    // Export the full filtered list in the current sort order, not just the visible page.
    download.onclick = () => {
      if (!hits.length) return;
      const header = t(['PDF ID','BibTeX key','Title','Authors','Year','Type','Venue','Cited in','PDF pages','DOI','Source'],
        ['PDF 编号','BibTeX 键','标题','作者','年份','类型','出处','综述引用处','综述引用页','DOI','原文链接']);
      const csv = [header, ...hits.map(r => [r.id, r.bibkey, r.title, r.authors, r.year, kind(r.kind), r.venue,
        r.loc, r.pages.join(', '), r.doi, safeURL(r.link)])].map(line =>
        line.map(x => '"' + String(x ?? '').replace(/^[=+@\-\t\r]/, "'$&").replace(/"/g, '""') + '"').join(',')).join('\r\n');
      const url = URL.createObjectURL(new Blob(['\ufeff', csv], {type:'text/csv;charset=utf-8'}));
      const a = document.createElement('a');
      a.href = url;
      a.download = '3DGen-' + (savedOnly ? 'saved' : 'references') + '-' + hits.length + '.csv';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    };
    savedFilter.onclick = () => { savedOnly = !savedOnly; applyFilters(); };
    window.openSurveyLibrary = ({section = '', query: text = '', year = '', type: kindFilter = '', saved = false} = {}) => {
      const id = String(section).replace(/^§/, '');
      const [chapter, sub] = id.split('.');
      sec.select.value = sections.some(s => String(s.id) === chapter) ? chapter : '';
      topic = topics[chapter]?.[+sub - 1] ? '§' + chapter + '.' + sub : '';
      if (!topic && topics[chapter] && topics[chapter].some((_, i) => text === '§' + chapter + '.' + (i + 1))) {
        topic = text;
        text = '';
      }
      populateTopics();
      query.value = text;
      order.select.value = '';
      type.select.value = kinds.includes(kindFilter) ? kindFilter : '';
      date.select.value = years.includes(String(year)) ? year : '';
      savedOnly = Boolean(saved);
      applyFilters();
      sec.select.focus({preventScroll:true});
      const library=document.getElementById('library');
      const nearby=Math.abs(library.getBoundingClientRect().top)<innerHeight*1.8;
      library.scrollIntoView({
        block: 'start', behavior: nearby&&!matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant'
      });
    };
    query.addEventListener('input', applyFilters);
    sec.select.addEventListener('change', () => {
      topic = '';
      populateTopics();
      applyFilters();
    });
    [type, date, order].forEach(f => f.select.addEventListener('change', applyFilters));
    clear.addEventListener('click', () => {
      savedOnly = false;
      topic = query.value = sec.select.value = type.select.value = date.select.value = order.select.value = '';
      populateTopics();
      applyFilters();
      query.focus();
    });
    prev.addEventListener('click', () => turn(page - 1));
    next.addEventListener('click', () => turn(page + 1));
    jump.addEventListener('change', () => turn(+jump.value));
    document.addEventListener('survey-lang', localize);
    localize();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
  else start();
})();
;
/* avatar-lab.js */
/* Three teaching views of a parametric avatar. All lengths and weights are illustrative. */
(function(g){
'use strict';
const {PI,cos,sin,abs,min,max,hypot}=Math,rad=PI/180,sky='#78d9ef',heat='#ff8a50';
const clamp=(t,l=0,r=1)=>max(l,min(t,r)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const blend=(x,y,t)=>x+(y-x)*t;
const styles=`.avdemo{container-type:inline-size;position:relative;isolation:isolate;display:flex;flex-direction:column;width:100%;height:100%;color:#ebf3fc;font:500 13px/1.25 Inter,"Microsoft YaHei",sans-serif}
.avdemo canvas{position:relative;display:block;flex:1;min-height:0;width:100%;height:1px;touch-action:pan-y;cursor:ew-resize;mask-image:linear-gradient(#000 91%,#0008 99%,#0000)}
.avdemo canvas:active{cursor:grabbing}
.avdemo .avbar{display:grid;grid-template-columns:1fr 1fr auto;gap:clamp(12px,4cqw,28px);margin:0 4%;padding:13px 0 12px;border-top:1px solid #c3e1ff26;align-items:center}
.avdemo .avbar label{display:grid;grid-template-columns:1fr auto;align-items:center;min-width:0;gap:4px;cursor:pointer;color:#cbd8e7;font-size:clamp(11px,2.22cqw,14px)}
.avdemo .avbar output{font:600 12px var(--mono,monospace);color:var(--tone)}
.avdemo input{appearance:none;display:block;width:100%;min-width:0;height:20px;grid-column:1/-1;margin:0;padding:0;cursor:ew-resize;accent-color:var(--tone);background:linear-gradient(to right,var(--tone) var(--value),#ffffff32 var(--value)) center/100% 3px no-repeat}
.avdemo input::-webkit-slider-thumb{appearance:none;background:var(--tone);width:12px;height:12px;border:1px solid #fff6;border-radius:50%;box-shadow:0 0 0 4px #ffffff0b}
.avdemo .avbar button{display:grid;place-items:center;color:#e7edf6;border:1px solid #d7e5ff38;border-radius:50%;width:34px;height:34px;cursor:pointer;padding:0;background:#10203080}
.avdemo .avbar button:hover{color:#ffac72;border-color:#ffac72}
.avdemo :focus-visible{outline:2px solid #8bdaf2;outline-offset:2px}
.avdemo .avtag{pointer-events:none;position:absolute;left:4%;top:5.2%;font:500 clamp(10px,1.85cqw,12px) var(--mono,monospace);letter-spacing:.08em;color:#b7cbe0}
.avdemo .avtag::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:8px;background:#7bddf9;box-shadow:0 0 10px #76d3ff66;vertical-align:1px}
@container(max-width:430px){.avdemo .avbar{gap:12px;padding:9px 0}.avdemo .avbar output{font-size:11px}.avdemo .avbar label{gap:3px}.avdemo .avbar button{width:30px;height:30px}.avdemo .avtag{top:4.8%;font-size:9px;letter-spacing:.04em}}`;
g.createAvatarLab=function(host){
 const root=document.createElement('div');root.className='avdemo';
 root.innerHTML='<style>'+styles+'</style><canvas role="img"></canvas><div class="avtag"></div><div class="avbar"><label style="--tone:#78d9ef"><span></span><output></output><input type="range" step="1"></label><label style="--tone:#ff8a50"><span></span><output></output><input type="range" step="1"></label><button type="button"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10a8.1 8.1 0 1 1 1.2 7M4 4v6h6"/></svg></button></div>';
 host.append(root);
 const $=sel=>root.querySelector(sel),canvas=$('canvas'),ctx=canvas.getContext('2d');
 const controls=Array.from(root.querySelectorAll('label')).map(label=>({label:label.querySelector('span'),bar:label.querySelector('input'),out:label.querySelector('output')}));
 const defaults=[{a:57,b:85,yaw:-18},{a:81,b:50,yaw:-10},{a:18,b:63,yaw:44}];
 const state=defaults.map(s=>({...s}));
 let mode=0,w=0,h=0,scale=0,viewYaw,request=0,alive=true,drag=null,zh=false;
 const t=(a,b)=>zh?b:a;
 // The page can consume a queued draw in its own animation frame. Standalone
 // controls still coalesce pointer events, and hidden views retain only state.
 let enabled=true,pending=false;
 function invalidate(){
  if(!alive)return;
  pending=true;
  if(enabled&&!request&&!(w<5||h<5))request=requestAnimationFrame(frame)
 }
 function frame(){
  request=0;
  if(!enabled||!pending||!alive)return;
  pending=false;paint()
 }
 function flushFrame(){
  if(!request)return;
  cancelAnimationFrame(request);frame()
 }
 function setVisible(on){
  if(!alive||enabled===on)return;
  enabled=on;
  if(!enabled){cancelAnimationFrame(request);request=0}
  else if(pending)invalidate()
 }
 function sync(valuesOnly=false){
  const labels=mode===2?[[t('Gait cycle','步态周期'),0,100,'%'],[t('Hem flare','裙摆张幅'),0,100,'%']]:mode?[[t('Elbow','肘关节'),0,108,'°'],[t('Forearm weight','前臂权重'),0,100,'%']]:[[t('Shoulder','肩关节'),15,73,'°'],[t('Elbow','肘关节'),0,110,'°']];
  if(!valuesOnly){
  $('.avtag').hidden=mode===2;
  $('.avtag').textContent=mode?t('SKIN WEIGHTS','蒙皮权重'):t('JOINT HIERARCHY','关节层级');
  const name=mode===2?t('Walking body with separate garment detail. Drag to turn.','步行人体与独立服装细节。水平拖动旋转。'):mode?t('Elbow cross-section with two-bone skinning. Drag to turn.','双骨骼蒙皮的肘部截面。水平拖动旋转。'):t('Shoulder, elbow and wrist hierarchy. Drag to turn.','肩、肘和腕的关节层级。水平拖动旋转。');
  canvas.setAttribute('aria-label',name);canvas.title=name;
  $('button').title=t('Reset pose and view','恢复姿态和视角');$('button').setAttribute('aria-label',$('button').title);
  }
  controls.forEach(({label,bar,out},i)=>{
   const [title,lo,hi,unit]=labels[i],v=Math.round(state[mode][i?'b':'a']);
   if(valuesOnly&&out.textContent===v+unit)return;
   if(!valuesOnly){
   if(label.textContent!==title)label.textContent=title;
   bar.min=lo;bar.max=hi;bar.setAttribute('aria-label',title);
   }
   bar.value=v;
   bar.style.setProperty('--value',(v-lo)/(hi-lo)*100+'%');out.textContent=v+unit;bar.setAttribute('aria-valuetext',v+unit);
  });invalidate()
 }
 controls.forEach(({bar},i)=>bar.oninput=()=>{
  const field=i?'b':'a',value=Number(bar.value);
  if(state[mode][field]===value)return;
  state[mode][field]=value;sync(true)
 });
 $('button').onclick=()=>{
  const p=state[mode],d=defaults[mode];
  if(p.a===d.a&&p.b===d.b&&p.yaw===d.yaw)return;
  state[mode]={...d};sync(true)
 };
 canvas.onpointerdown=e=>{if(e.button!==0||drag)return;canvas.setPointerCapture(e.pointerId);drag=[e.pointerId,e.clientX,state[mode].yaw]};
 canvas.onpointermove=e=>{if(drag&&drag[0]===e.pointerId){const yaw=clamp(drag[2]+(e.clientX-drag[1])*130/max(w,1),-58,58);if(yaw!==state[mode].yaw){state[mode].yaw=yaw;invalidate()}}};
 canvas.onpointercancel=canvas.onlostpointercapture=canvas.onpointerup=()=>drag=null;

 // Body cross sections: height, half-width, half-depth, anterior offset.
 const torso=[[-13,13,9,0],[-6,14,9.8,0],[1,15.4,10.3,0],[7,16.5,10.5,0],[12,16.1,10.1,0],[16,15,9.6,0],[21,14.5,9.3,0],[26,14.9,9.8,0],[31,16.1,10.5,0],[36,17.2,11.4,0],[40,17.7,11.8,.3],[44,18.4,12,.4],[48,19.4,11.2,0],[52,20.4,10.4,0],[55,21,9.2,0],[57,17.8,8,0],[59,11.7,7,-.4],[61,7.2,6.8,-.7],[63,6.3,6.4,-.2],[67,6.4,6.7,1],[69,5.5,6.6,1.3]];
 const head=[[63,1.4,2.5,9.4],[64,4,5.1,7.5],[66,6.2,8.1,5],[68,6.9,9.4,3.9],[70,7.3,10,3.4],[72,7.6,10.4,3],[74,7.9,10.5,2.65],[76,8.1,10.4,2.45],[78,8.15,10.6,2.08],[80,8,10.1,2],[82,7.45,9.3,2],[84,6,8,2],[85.5,4.1,5.2,2],[86.4,1.7,2.5,2],[86.6,.1,.1,2]];
 const profile=[[0,5],[2,6.5],[5,6.35],[8,5.5],[12,5.16],[15,5.27],[18,5.1],[22,4.55],[26,4.05],[30,3.64],[33,4.05],[37,4.31],[40,4.17],[44,3.69],[49,3.04],[53,2.57],[56,2.32]];
 function radius(d){
  let i=1;while(i<profile.length-1&&profile[i][0]<d)i++;
  const [x,a]=profile[i-1],[y,b]=profile[i];
  return blend(a,b,(d-x)/(y-x))
 }
 const batches=[],meshes=[],pool=[],tones=[];
 let quality='still',moving=false,fast=false,meshIndex=0,rebuild=true;
 let oldMode=-1,oldA,oldB,oldQuality,fixedPart=false,controlMode=-1;
 function setQuality(value){
  if(!alive||value===quality||!['auto','drag','still'].includes(value))return;
  quality=value;invalidate()
 }
 // One cached pose, reused as the viewer rotates. Only skinning or a
 // resolution change needs new local vertices. No per-frame geometry history.
 function sampled(rows,n,fn,emphasis,tailored){
  const id=meshIndex++;
  let m=meshes[id];
  const needsPose=!m||(rebuild&&!fixedPart);
  if(!m){
   const ids=[],points=[];
   for(let j=0;j<rows;j++){
    let keep=j===0||j===rows-1||j===emphasis;
    if(tailored)keep=keep||j===1||j===2||j===8||j===11||j===16||j===21;
    if(!keep){
     if(rows>50)keep=j%(fast?3:2)===1;
     else if(rows>=10)keep=fast?j%2===0:j%3!==1;
     else keep=!fast||j%2===0||j===rows-2;
    }
    if(!keep)continue;
    ids.push(j);
    const p=points[j]=[];
    for(let i=0;i<n;i++)p.push([0,0,0])
   }
   m=meshes[id]={ids,points,xyz:new Float64Array(ids.length*n*3)}
  }
  const c=cos(viewYaw),s=sin(viewYaw),cp=cos(viewPitch),sp=sin(viewPitch);
  const {ids,points,xyz}=m;
  let k=0;
  for(let row=0;row<ids.length;row++){
   const j=ids[row],p=points[j];
   for(let i=0;i<n;i++,k+=3){
    if(needsPose){
     const v=fn(j,i*2*PI/n);
     xyz[k]=v[0];xyz[k+1]=v[1];xyz[k+2]=v[2]
    }
    const x=xyz[k],y=xyz[k+1],z=xyz[k+2],depth=z*c-x*s,out=p[i];
    out[0]=toX+(x*c+z*s-offset)*scale;
    out[1]=toY-(y*cp-depth*sp)*scale;
    out[2]=(depth*cp+y*sp)*scale
   }
  }
  return m
 }
 function ringed(rows,segments,point,shading=()=>0,wire=true,emphasis=-1,tailored=false){
  let rings,ids;
  if(moving){
   segments=tailored?(segments===48?(fast?22:32):(fast?16:24)):
    max(4,Math.round(segments*(fast ? .48 : .69)));
   const mesh=sampled(rows,segments,point,emphasis,tailored);
   rings=mesh.points;ids=mesh.ids
  }else{
   rings=Array.from({length:rows},(_,j)=>Array.from({length:segments},(_,i)=>project(...point(j,i*2*PI/segments))));
  }
  const count=moving?ids.length:rows;
  const seamA=Math.round(segments*.17),seamB=Math.round(segments*.33);
  const center=Math.round(segments*.098),skirt=Math.round(segments*.16);
  const depthStep=mode===2?(fast?10:6):(fast?15:9);
  for(let row=1;row<count;row++){
   const j=moving?ids[row]:row,prior=moving?ids[row-1]:row-1;
   const weight=shading((j+prior)*.5);
   for(let i=0;i<segments;i++){
    const k=(i+1)%segments;
    const a=rings[prior][i],b=rings[j][i],c=rings[j][k],d=rings[prior][k];
    const x=b[0]-a[0],y=a[1]-b[1],z=b[2]-a[2],u=d[0]-a[0],v=a[1]-d[1],l=d[2]-a[2];
    const nx=z*v-y*l,ny=x*l-z*u,nz=y*u-x*v;
    if(nz<=0)continue;
    const len=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;
    const key=clamp((-.54*nx+.67*ny+.45*nz)/len);
    const edge=(1-clamp(nz/len))**2;
    const half=clamp((-.35*nx+.49*ny+.8*nz)/len);
    const h2=half*half,h4=h2*h2,h8=h4*h4,spec=h8*h8*h2;
    const f=.145+.39*key+.42*edge+.21*spec;
    let q=weight,light=f;
    // The two views use the same pattern in garment coordinates.
    let seam=0;
    if(tailored){
     const s=min(i+.5,segments-i-.5)*2/segments;
     const lane=min(i,segments-i);
     if(j===22||j===2||j===11){q=.91;light=.44+f*.83}
     if(j>=13&&j<=18&&s>.34&&s<.66){q=.23;light=f*.53}
     if(j>=13&&j<=18&&(lane===seamA||lane===seamB))seam=3;
     if(j>=9&&j<=11&&s<.055){q=.96;light=f+.38}
     if(j>=12&&j<=21&&lane===center)seam=1;
     if(j>=12&&j<=21&&lane===0)seam=2;
     if(j>=2&&j<=8&&lane===skirt)seam=3;
    }
    const depth=(a[2]+b[2]+c[2]+d[2])*.25;
    const hot=j===emphasis||(tailored&&(j===8||j===11||j===21));
    if(moving){
     const tint=Math.round(q*8),lum=Math.round((light+.15*edge+.22*spec)*(fast?10:16))*(fast?3:2);
     const code=(mode===2?576:0)+64*tint+lum;
     if(!tones[code])tones[code]=shadingColor(tint/8,lum/(fast?30:32),0,0);
     const n=batches.length,v=pool[n]||(pool[n]=[]);
     v[0]=Math.floor(depth/depthStep);v[1]=a;v[2]=b;v[3]=c;v[4]=d;v[5]=code;
     v[6]=wire?(weight<.33?0:weight>.66?2:1):-1;v[7]=hot;v[8]=seam;
     batches.push(v)
    }else{
     batches.push([depth,a,b,c,d,shadingColor(q,light,edge,spec),wire?weight:-1,hot,seam])
    }
   }
  }
  return rings
 }
 function shadingColor(q,f,rim,spec){
  if(mode===2&&q>.75)return 'rgb('+Math.round(89+f*255+rim*36)+','+Math.round(24+f*131+spec*29)+','+Math.round(13+f*54+spec*38)+')';
  if(mode===2)f=f*1.05+.1;
  return 'rgb('+Math.round(8+f*(44+q*265)+spec*61+rim*20)+','+Math.round(17+f*(147-q*36)+spec*70+rim*37)+','+Math.round(25+f*(213-q*166)+spec*67+rim*50)+')'
 }
 // During motion, group lit faces by depth band and material. One
 // path per shade and a shared wire pass replace individual canvas calls.
 function previewFill(){
  batches.sort((a,b)=>a[0]-b[0]||a[5]-b[5]);
  ctx.lineJoin='round';
  let start=0;
  while(start<batches.length){
   const depth=batches[start][0];let end=start;
   while(end<batches.length&&batches[end][0]===depth)end++;
   let j=start;
   while(j<end){
    const tint=batches[j][5];
    ctx.beginPath();
    do{
     const v=batches[j++];
     ctx.moveTo(v[1][0],v[1][1]);ctx.lineTo(v[2][0],v[2][1]);ctx.lineTo(v[3][0],v[3][1]);ctx.lineTo(v[4][0],v[4][1]);ctx.closePath()
    }while(j<end&&batches[j][5]===tint);
    ctx.fillStyle=ctx.strokeStyle=tones[tint];ctx.fill();ctx.lineWidth=.72;ctx.stroke()
   }
   for(let tone=0;tone<3;tone++){
    let active=false;
    for(let i=start;i<end;i++){
     const v=batches[i];if(v[6]!==tone)continue;
     if(!active){ctx.beginPath();active=true}
     ctx.moveTo(v[3][0],v[3][1]);ctx.lineTo(v[2][0],v[2][1]);ctx.lineTo(v[1][0],v[1][1])
    }
    if(active){
     ctx.lineWidth=mode===2 ? .56 : mode ? .77 : .62;
     ctx.strokeStyle=tone===0?'#95e6ff78':tone===1?'#f4ece584':mode===2?'#ffe0b399':'#ffcda280';ctx.stroke()
    }
   }
   for(let i=start;i<end;i++){
    const v=batches[i],seam=v[8];
    if(v[7])line([v[2],v[3]],mode===2?'#ffe7ba':'#fffce2',mode===2 ? .97 : 1.6);
    if(seam)line([v[1],v[2]],seam===1?'#ffdb9b':seam===2?'#ffe6d8d9':'#ffe7b57a',seam===1?1.35:.86)
   }
   start=end
  }
  batches.length=0
 }
 function flush(){
  if(moving){previewFill();return}
  batches.sort((a,b)=>a[0]-b[0]);
  ctx.lineJoin='round';
  for(const [,a,b,c,d,col,q,hot,seam]of batches){
   ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();
   ctx.fillStyle=col;ctx.fill();ctx.lineWidth=.72;ctx.strokeStyle=col;ctx.stroke();
   if(q>=0){
    ctx.beginPath();ctx.moveTo(c[0],c[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(a[0],a[1]);
    ctx.lineWidth=mode===2 ? .46 : mode ? .77 : .56;ctx.strokeStyle=mode===2&&q>.6?'#ffe0b399':q<.33?'#95e6ff78':q>.66?'#ffcda280':'#f4ece584';ctx.stroke();
   }
   if(hot)line([b,c],mode===2?'#ffe7ba':'#fffce2',mode===2 ? .97 : 1.6);
   if(seam)line([a,b],seam===1?'#ffdb9b':seam===2?'#ffe6d8d9':'#ffe7b57a',seam===1?1.35:.86);
  }
  batches.length=0
 }
 let toX,toY,offset,viewPitch=0;
 function project(x,y,z=0){
  const u=x*cos(viewYaw)+z*sin(viewYaw),depth=-x*sin(viewYaw)+z*cos(viewYaw);
  if(viewPitch)return [toX+(u-offset)*scale,toY-(y*cos(viewPitch)-depth*sin(viewPitch))*scale,(depth*cos(viewPitch)+y*sin(viewPitch))*scale];
  return [toX+(u-offset)*scale,toY-y*scale,depth*scale]
 }
 function body(){
  for(const shape of [torso,head])ringed(shape.length,28,(j,angle)=>{
   const [y,rx,rz,center]=shape[j],x=sin(angle)*rx;
   let z=center+cos(angle)*rz;
   if(shape===head&&cos(angle)>0){
    const blob=(cx,cy,sx,sy)=>Math.exp(-((abs(x)-cx)**2/(sx*sx)+(y-cy)**2/(sy*sy)));
    z+=2.6*blob(0,71,1.55,3.1)-.76*blob(3.6,73,2.6,1.6)+.51*blob(1.5,67.3,3,1.15);
   }
   return [x,y,z]
  });
 }
 function point(O,a,d,s=0,z=0){
  return [O[0]+cos(a)*d+sin(a)*s,O[1]+sin(a)*d-cos(a)*s,O[2]+z]
 }
 function arm(O,a,flex,amount,detail=false){
  const b=a+flex,E=point(O,a,30),W=point(E,b,26);
  const upper=(d,s,z)=>point(E,a,d-30,s,z);
  const lower=(d,s,z)=>point(E,b,d-30,s,z);
  // G_arm B_arm^-1 and G_forearm B_forearm^-1 both pivot around the same elbow.
  // Interpolate transformed bind vertices, with a selectable weight at row d=30.
  const weight=d=>d<30?smooth((d-20)/10)*amount:amount+smooth((d-30)/10)*(1-amount);
  // Both transforms share a pivot, so every vertex of a ring can
  // reuse the weighted in-plane axes, radius and longitudinal distance.
  let lastD,rx,ax,ay;
  const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b);
  function vertex(d,theta){
   if(lastD!==d){
    lastD=d;rx=radius(d);
    const k=weight(d);ax=blend(ca,cb,k);ay=blend(sa,sb,k)
   }
   const s=rx*sin(theta),l=d-30;
   return [E[0]+ax*l+ay*s,E[1]+ay*l-ax*s,E[2]+rx*cos(theta)]
  }
  const step=mode?1:2, longitudinal=mode?32:16;
  // A rounded shoulder and a cross section closing the wrist.
  const toD=j=>(j-3)*step;
  ringed(56/step+5,longitudinal,(j,angle)=>{
   if(j<3){
    const r=[.05,2.84,4.18][j];
    return upper([-3.3,-2.54,-1.41][j],r*sin(angle),r*cos(angle));
   }
   if(toD(j)>56)return lower(56.1,.01*sin(angle),.01*cos(angle));
   return vertex(toD(j),angle)
  },j=>mode?weight(toD(j)):0,true,mode?30/step+3:-1);
  if(detail){
   const palm=[[0,2.32,2.32],[3,3.15,1.85],[6,3.82,1.55],[9,3.68,1.28],[10,3.21,1.24]];
   ringed(palm.length,12,(j,t)=>point(W,b,palm[j][0],palm[j][1]*sin(t),palm[j][2]*cos(t)));
   const lens=[7.5,8.4,7.9,6.4];
   for(let i=0;i<4;i++){
    ringed(5,8,(j,t)=>{
     const r=j===4?.22:.88-j*.07;
     return point(W,b,9.6+j*lens[i]/4,r*sin(t)+(i-1.5)*(1.76+.105*j),r*cos(t)+j*j*.049)
    },()=>0,false)
   }
   ringed(5,8,(j,t)=>{
    const radius=j===4?.24:1.16-.09*j;
    return point(W,b,3.1+1.67*j,-2-1.08*j+radius*sin(t),.1+.35*j+radius*cos(t))
   },()=>0,false);
  }
  return [O,E,W].map(p=>project(...p))
 }
 function line(pts,color,thick=1){
  ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
  for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);
  ctx.strokeStyle=color;ctx.lineWidth=thick;ctx.stroke()
 }
 function circle(p,r,fill,stroke,thick=1){
  ctx.beginPath();ctx.arc(p[0],p[1],r,0,2*PI);
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=thick;ctx.stroke()}
 }
 function joint(p,color,size){
  const r=size*clamp(w/575,.76,1.15);
  ctx.save();if(!moving){ctx.shadowBlur=10;ctx.shadowColor=color}circle(p,r*.8,'#071421',color,1.65);ctx.restore();
  circle(p,r*.43,'#fff9ef');circle(p,r*1.64,null,color+'9b',.8)
 }
 function link(a,b,color,r=3){
  const x=b[0]-a[0],y=b[1]-a[1],len=hypot(x,y)||1;
  const at=(k,s)=>[a[0]+k*x+s*y/len,a[1]+k*y-s*x/len];
  const p=[a,at(.22,r),b,at(.22,-r),a];
  line(p,'#0a162888',2);ctx.fillStyle=color+'b0';ctx.fill();
  line(p,color,1.12);line([a,b],'#ffffffb0',.86)
 }
 function label(x,y,text,align='left',color='#d8eef9',bold=false){
  ctx.font=(bold?'600 ':'500 ')+clamp(w*.021,10,13.5)+'px Inter,"Microsoft YaHei",sans-serif';
  ctx.textAlign=align;ctx.textBaseline='middle';
  ctx.shadowBlur=moving?0:4;ctx.shadowColor='#07131a';ctx.fillStyle=color;ctx.fillText(text,x,y);ctx.shadowBlur=0;
 }
 function guide(joint,target,text,c,alignment){
  const dx=target[0]-joint[0],dy=target[1]-joint[1];
  const sign=Math.sign(dx)||1,exit=alignment==='right'?-1:1;
  const p=[target[0]-exit*7,target[1]];
  const via=[p[0]-sign*min(abs(dx)*.48,22),p[1]];
  line([joint,via,p],c+'91',.8);circle(p,1.8,c);
  label(target[0],target[1],text,alignment,c,true)
 }
 function grid(){
  const g=ctx.createRadialGradient(w*.5,h*.56,0,w*.5,h*.56,w*.58);
  g.addColorStop(0,'#2f72903d');g.addColorStop(.7,'#16355414');g.addColorStop(1,'#183d5600');
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  ctx.save();ctx.strokeStyle='#a6d7ed0f';ctx.lineWidth=.7;ctx.beginPath();
  const stride=clamp(w/17,22,43);
  for(let x=w*.5%stride;x<w;x+=stride){ctx.moveTo(x,0);ctx.lineTo(x,h)}
  for(let y=h*.5%stride;y<h;y+=stride){ctx.moveTo(0,y);ctx.lineTo(w,y)}
  ctx.stroke();ctx.restore()
 }
 function figure(){
  const {a,b}=state[0],shoulder=(a-90)*rad,elbow=b*rad;
  const wristY=54+30*sin(shoulder)+26*sin(shoulder+elbow);
  const tipY=wristY+18.2*sin(shoulder+elbow),loY=min(2,wristY-8);
  scale=min(h/(max(tipY,87)+10-loY),w/155);
  toX=w*.375;toY=h*.995+loY*scale;offset=0;
  fixedPart=true;
  body();
  const left=arm([-19,54,0],-1.86,-.14,.5,true);
  fixedPart=false;
  const right=arm([19,54,0],shoulder,elbow,.5,true);
  const [S,E,W]=right;
  const pivot=point([19,54,0],shoulder,30);
  const arc=Array.from({length:41},(_,i)=>project(...point(pivot,shoulder+i*rad*110/40,26)));
  ctx.setLineDash([3,5]);line(arc,'#ffac786f',1);ctx.setLineDash([]);
  flush();
  const spine=[3,13,24,36,46,54,62,73].map(y=>project(0,y,0));
  for(let i=1;i<spine.length;i++)link(spine[i-1],spine[i],sky,2.5);
  link(spine[5],left[0],sky);link(left[0],left[1],sky);link(left[1],left[2],sky);
  link(spine[5],S,sky);link(S,E,heat,4.3);link(E,W,heat,4.1);
  for(const pt of [...left,...spine])joint(pt,sky,3.8);
  for(const pt of right)joint(pt,heat,6);
  const high=W[1]<E[1];
  guide(spine[4],[w*.044,h*.37],t('Spine','脊柱'),sky,'left');
  const shift=smooth((.425-W[1]/h)/.18);
  guide(S,[w*.51,h*(.205-.115*shift)],t('Shoulder','肩'),heat,'left');
  guide(E,[min(w*.821,w-62),h*(high ? .78 : .51)],t('Elbow','肘')+'  '+Math.round(b)+'°',heat,'left');
  const [fingerX,fingerY]=project(...point(point(pivot,shoulder+elbow,26),shoulder+elbow,18));
  const wristTag=.30-.11*smooth((fingerX/w-.73)/.08)*smooth((.405-fingerY/h)/.16);
  guide(W,[w*.821,h*(high ? wristTag : .81)],t('Wrist','腕'),heat,'left');
 }
 function weights(){
  const {a,b}=state[1],flex=a*rad;
  // Reframe around the hinge so that bending and the seam remain visible together.
  const theta=-flex/2;
  const O=point([0,0,0],theta,-30);
  scale=min(h/40,w/69);offset=0;toX=w*.517;
  toY=h*.55+12.5*sin(flex/2)*scale;
  const [S,E,W]=arm(O,theta,flex,b/100);
  flush();
  link(S,E,sky,5.1);link(E,W,heat,5.1);
  joint(S,sky,6);joint(E,'#ffd8b2',7);joint(W,heat,6);
  const tagL=t('Upper arm','上臂')+'  '+(100-Math.round(b))+'%';
  const tagR=t('Forearm','前臂')+'  '+Math.round(b)+'%';
  const y=h*.89,x=w*.516;
  const x1=w*.065,x2=w*.935;
  label(x1,y,tagL,'left',sky,true);
  label(x2,y,tagR,'right',heat,true);

  const color='#e8f4ff';
  label(x,h*.225,t('Elbow ring','肘部截面'),'center',color);
  line([[x,h*.225+11],[x,E[1]-13]],'#e8f4ffab',.8);
  const ratio=(100-b)/100;
  const origin=x-.14*w,axisY=h*.895;
  line([[origin,axisY],[origin+.28*w*ratio,axisY]],sky,2.3);
  line([[origin+.28*w*ratio,axisY],[origin+.28*w,axisY]],heat,2.3);
  circle([origin+.28*w*ratio,axisY],3.2,'#fff','#0e1c2d',1)
 }
 // A separate garment surface is sampled twice, worn and enlarged.
 // Its pleats and hem respond to the stride procedurally; no cloth solver.
 function outfit(){
  const {a,b}=state[2],phase=2*PI*a/100,flair=b/100;
  const wave=sin(phase),twist=wave*.13,baseYaw=viewYaw;
  const cx=w*.276,cy=h*.908,detailX=w*.72;
  const turn=(x,y,z)=>{
   const yaw=twist*smooth(y/42),c=cos(yaw),s=sin(yaw);
   z+=max(0,y)*.057;
   return [x*c+z*s,y,z*c-x*s]
  };
  // Angular trajectories in the sagittal plane. Foot pitch follows toe-off.
  const gait=side=>{
   const t=phase+(side<0?PI:0),s=sin(t),swing=max(0,cos(t));
   const thigh=rad*(4+28*s+11*swing);
   const knee=rad*(7+48*swing*swing+11*max(0,-s));
   const foot=rad*(9*max(0,s)-35*max(0,-s)-25*swing);
   const upper=rad*(-31*s-4),lower=upper+rad*(19+5*(1-s));
   return {thigh,shin:thigh-knee,foot,upper,lower,side}
  };
  const legs=[gait(-1),gait(1)];
  const length=({thigh,shin,foot})=>42*cos(thigh)+41*cos(shin)+7*cos(foot)+max(7*sin(foot),-16*sin(foot));
  const base=max(...legs.map(length));
  scale=min(h/229,w/285);offset=0;toX=cx;toY=cy-base*scale;
  function plinth(x,y,rx,ry,color){
   ctx.save();ctx.translate(x,y);ctx.scale(1,ry/rx);
   const grad=ctx.createRadialGradient(0,0,0,0,0,rx);
   grad.addColorStop(0,color+'38');grad.addColorStop(1,color+'00');
   circle([0,0],rx,grad);ctx.restore();
   for(const k of [.74,1]){
    ctx.beginPath();ctx.ellipse(x,y,rx*k,ry*k,0,0,PI*2);
    ctx.strokeStyle=color+(k===1?'5b':'33');ctx.lineWidth=.75;ctx.stroke()
   }
   ctx.beginPath();
   for(let i=0;i<32;i++){
    const p=PI*i/16,c=cos(p),s=sin(p);
    ctx.moveTo(x+rx*c,y+ry*s);ctx.lineTo(x+(rx+3)*c,y+(ry+1.3)*s)
   }
   ctx.strokeStyle=color+'66';ctx.lineWidth=.7;ctx.stroke()
  }
  plinth(cx,cy+1,scale*55,scale*7.6,sky);
  const liteTorso=torso.slice(-5);
  for(const shape of [liteTorso,head])ringed(shape.length,18,(j,t)=>{
   const [y,r,d,c]=shape[j],x=r*sin(t);
   const nose=shape===head&&cos(t)>0?(abs(x)<1?max(0,2.8-abs(y-71)):abs(x)<4?-max(0,1.25-abs(y-74)*.55):0):0;
   return turn(x,y,c+cos(t)*d+nose)
  });
  for(const side of [-1,1]){
   ringed(5,7,(j,t)=>{
    const f=[.3,1.2,1.55,1.36,.25][j];
    return turn(side*7.46+f*sin(t),69.9+j*1.27,2+f*cos(t))
   },()=>0,false)
  }
  const legRings=[[-5,3.7],[-1,8],[6,8.95],[12,8.6],[18,8.1],[25,7.3],[33,6.1],[40,5.2],[44,5.15],[51,5.9],[56,6.1],[60,5.8],[66,5],[72,4],[79,3.35],[83,3.5]];
  const armRings=[[-4,.8],[-3,3.9],[0,5.9],[4,6.25],[9,5.35],[16,5.13],[23,4.25],[29,3.6],[33,4],[38,4.2],[43,3.7],[49,3],[56,2.4],[60,3.25],[64,3.2],[65,2.9]];
  for(const {side,thigh,shin,foot,upper,lower} of legs){
   const limb=(origin,rings,l,A,B,arm)=>{
    const [x,y,z]=origin;
    const ca=cos(A),sa=sin(A),cb=cos(B),sb=sin(B),py=y-l*ca,pz=z+l*sa;
    const pose=(d,s,r)=>[x+s+side*d*(arm ? .22 : .036),py-(d-l)*cb+r*sb,pz+(d-l)*sb+r*cb];
    ringed(rings.length,10,(j,t)=>{
     const [d,r]=rings[j],s=-r*sin(t),f=r*cos(t)*(arm&&d>56?.64:1.06);
     const v=pose(d,s,f),k=smooth((d-l+6)/12);
     v[1]=blend(py-(d-l)*ca+f*sa,v[1],k);
     v[2]=blend(pz+(d-l)*sa+f*ca,v[2],k);
     return v
    });
    if(arm){
     const digits=[6.5,7.9,7.2,5.8];
     for(let i=0;i<4;i++)ringed(4,5,(j,t)=>{
       const r=j===3?.21:.78-j*.07;
       return pose(64.5+digits[i]*j/3,(i-1.5)*(1.39+.094*j)-r*sin(t),r*cos(t)+.088*j*j)
     },()=>0,false);
     ringed(4,5,(j,t)=>pose(59+1.96*j,side*(2.34+.78*j)-sin(t),cos(t)+.52*j),()=>0,false);
    }
    return pose(rings[rings.length-1][0],0,0)
   };
   const ankle=limb([side*8.2,-1,-1],legRings,42,thigh,shin,false);
   const shoe=[[-7,4,10,4.9],[-5.7,4.9,12,5],[-3,4.95,11.7,4.8],[0,4.2,8,2.1],[3,3.51,4.8,.3],[5,3,3,0]];
   ringed(shoe.length,12,(j,t)=>{
    const [v,r,d,c]=shoe[j],z=c+d*cos(t);
    return [ankle[0]+r*sin(t),ankle[1]+v*cos(foot)+z*sin(foot),ankle[2]+z*cos(foot)-v*sin(foot)]
   },()=>0,true,1);
   limb(turn(side*19.5,54,0),armRings,30,upper,lower,true);
  }
  // Height, widths in the coronal and sagittal planes, pleat amplitude.
  const tunic=[[-26,24,20,1],[-24.6,23.6,19.8,.98],[-22,23,19.5,.94],[-16,22,18.8,.87],[-10,21,17.8,.76],[-3,20,16,.62],[4,19,14.2,.45],[10,18.1,12.7,.32],[15,16.5,11.3,.18],[19,15.7,10.95,0],[21,15.7,11,0],[23,15.9,11.2,.03],[28,16.6,11.8,.08],[34,18.2,12.7,.1],[39,19.2,13.55,.09],[44,19.8,13.8,.06],[49,19.4,13.15,0],[53,19.5,11.8,0],[56,18,10.5,0],[58,15,9.6,0],[60.5,10,8.1,0],[62,8.3,7.5,0],[64,8.15,7.35,0]];
  const ripple=.08*cos(2*phase),pleat=1.38+1.16*flair;
  let lastBand=-1,f,legRoom,bend,curve,shift;
  function fabric(j,t){
   const [height,rx,rz,k]=tunic[j];
   if(j!==lastBand){
    lastBand=j;f=k*flair;legRoom=abs(wave)*k*k;
    bend=j>=10?sin(PI*(j-10)/11-.26):0;
    const yoke=smooth((j-10)/2)*(1-smooth((j-18)/2));
    curve=.205*yoke*((j-15)/3)**2;
    shift=k*ripple
   }
   if(bend)t+=.186*sin(2*t)*bend;
   // Draw side panels inward at the shoulder and underarm.
   if(curve)t-=curve*sin(4*t);
   const u=t-.26*f*wave+shift,s=sin(t);
   const fold=k*(pleat*cos(u*10)+.94*sin(5*u+phase));
   const y=height+k*k*(2.9*flair*sin(3*u+phase)+2.1*wave*s);
   const x=(rx+13*f+fold)*s+4.4*f*wave;
   const z=(rz+10*f+fold+7.8*legRoom)*cos(t)-4.5*k*k*flair+4.5*k*k*wave*s;
   return turn(x,y,z)
  }
  const dress=n=>ringed(tunic.length,n,fabric,j=>j>8&&j<11?.14:1,true,1,true);
  dress(32);
  flush();
  const hem=project(...fabric(2,.8));
  const shoulder=project(...fabric(16,1.28));
  scale=min(h/144,w/186);
  toX=detailX;toY=h*.512+17*scale;
  viewYaw=baseYaw*.92-.36+wave*.23;
  viewPitch=.19+.076*cos(phase);
  plinth(detailX,h*.889,scale*45,scale*5,heat);
  const rings=dress(48),collar=rings[22];
  line([...collar,collar[0]],'#ffd39d',1.3);ctx.fillStyle='#391a18';ctx.fill();
  ctx.save();ctx.setLineDash([3,5]);
  for(const [source,id]of [[hem,2],[shoulder,16]]){
   const left=rings[id].reduce((p,q)=>p[0]<q[0]?p:q);
   line([source,left],'#ffba8695',.88);circle(source,2.1,'#ffb879')
  }
  ctx.restore();flush();
  label(cx,h*.077,t('Clothed avatar','着装人体'),'center',sky,true);
  label(detailX,h*.077,t('Garment layer','服装层'),'center',heat,true);
  viewPitch=0;viewYaw=baseYaw
 }
 function paint(){
  if(!alive||w<5||h<5)return;
  moving=quality!=='still';fast=quality==='drag';
  const s=state[mode];
  if(oldQuality!==quality||oldMode!==mode){
   meshes.length=pool.length=tones.length=0
  }
  rebuild=oldA!==s.a||oldB!==s.b||oldMode!==mode||oldQuality!==quality;
  meshIndex=0;oldA=s.a;oldB=s.b;oldMode=mode;oldQuality=quality;
  const d=moving?min(g.devicePixelRatio||1,fast?1:1.35):clamp(g.devicePixelRatio||1,1.6,2.2);
  const cw=Math.round(w*d),ch=Math.round(h*d);
  if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
  ctx.setTransform(cw/w,0,0,ch/h,0,0);ctx.clearRect(0,0,w,h);
  ctx.lineCap='round';grid();
  viewYaw=state[mode].yaw*rad;mode===2?outfit():mode?weights():figure();
 }
 const ro=new ResizeObserver(([entry])=>{
  if(!alive||!entry)return;
  const width=Math.round(entry.contentRect.width),height=Math.round(entry.contentRect.height);
  if(w===width&&h===height)return;
  w=width;h=height;
  if(w<5||h<5){
   if(!w&&!h){
    canvas.width=canvas.height=1;
    meshes.length=pool.length=tones.length=0;oldMode=-1
   }
   return
  }
  invalidate()
 });ro.observe(canvas);
 function lang(){
  const next=document.documentElement.lang.toLowerCase().startsWith('zh');
  if(!alive||controlMode===mode&&next===zh)return;
  zh=next;controlMode=mode;sync()
 }
 function set(i){mode=i===3?1:i===1?2:0;lang()}
 function showProgress(p){
  if(!alive||!Number.isFinite(p)||drag)return;
  p=clamp(p);
  const s=state[mode],u=smooth(p),theta=2*PI*u;
  const prevA=s.a,prevB=s.b,prevYaw=s.yaw;
  if(mode===0){
   s.a=32+36*smooth(p/.64)-15*smooth((p-.62)/.38);
   s.b=62+23*u+24*sin(theta*1.5);
   s.yaw=-31+49*u-24*sin(PI*u);
  }else if(mode===1){
   s.a=25+66*smooth(p/.5)+13*sin(theta);
   s.b=50-42*sin(theta);
   s.yaw=-33+55*u;
  }else{
   s.a=13+77*u;
   s.b=23+69*sin(PI*u*.83);
   s.yaw=31+25*u+8*sin(theta);
  }
  if(prevA!==s.a||prevB!==s.b||prevYaw!==s.yaw)sync(true)
 }
 lang();
 return {set,lang,showProgress,setQuality,setVisible,flushFrame,destroy(){alive=false;meshes.length=pool.length=tones.length=0;canvas.width=canvas.height=1;cancelAnimationFrame(request);ro.disconnect();root.remove()}}
};
})(window);
;
/* face-lab.js */
/* §5.3. Procedural expressions under a movable key light, drawn without WebGL. */
(function(g){
'use strict';
const {PI,cos,sin,abs,min,max,round}=Math,rad=PI/180,sky='#78d9ef',heat='#ff8a50';
const clamp=(t,l=0,r=1)=>max(l,min(t,r)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const blend=(x,y,t)=>x+(y-x)*t;
const styles=`.facelab{container-type:inline-size;position:relative;isolation:isolate;display:flex;flex-direction:column;width:100%;height:100%;color:#ebf3fc;font:500 13px/1.25 Inter,"Microsoft YaHei",sans-serif}
.facelab canvas{position:relative;display:block;flex:1;min-height:0;width:100%;height:1px;touch-action:pan-y;cursor:ew-resize;mask-image:linear-gradient(#000 91%,#0008 99%,#0000)}
.facelab canvas:active{cursor:grabbing}
.facelab .avbar{display:grid;grid-template-columns:1fr 1fr auto;gap:clamp(12px,4cqw,28px);margin:0 4%;padding:13px 0 12px;border-top:1px solid #c3e1ff26;align-items:center}
.facelab .avbar label{display:grid;grid-template-columns:1fr auto;align-items:center;min-width:0;gap:4px;cursor:pointer;color:#cbd8e7;font-size:clamp(11px,2.22cqw,14px)}
.facelab .avbar output{font:600 12px var(--mono,monospace);color:var(--tone)}
.facelab input{appearance:none;display:block;width:100%;min-width:0;height:20px;grid-column:1/-1;margin:0;padding:0;cursor:ew-resize;accent-color:var(--tone);background:linear-gradient(to right,var(--tone) var(--value),#ffffff32 var(--value)) center/100% 3px no-repeat}
.facelab input::-webkit-slider-thumb{appearance:none;background:var(--tone);width:12px;height:12px;border:1px solid #fff6;border-radius:50%;box-shadow:0 0 0 4px #ffffff0b}
.facelab .avbar button{display:grid;place-items:center;color:#e7edf6;border:1px solid #d7e5ff38;border-radius:50%;width:34px;height:34px;cursor:pointer;padding:0;background:#10203080}
.facelab .avbar button:hover{color:#ffac72;border-color:#ffac72}
.facelab :focus-visible{outline:2px solid #8bdaf2;outline-offset:2px}
.facelab .avtag{pointer-events:none;position:absolute;left:4%;top:5.2%;font:500 clamp(10px,1.85cqw,12px) var(--mono,monospace);letter-spacing:.08em;color:#b7cbe0}
.facelab .avtag::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:8px;background:#7bddf9;box-shadow:0 0 10px #76d3ff66;vertical-align:1px}
@container(max-width:430px){.facelab .avbar{gap:12px;padding:9px 0}.facelab .avbar output{font-size:11px}.facelab .avbar label{gap:3px}.facelab .avbar button{width:30px;height:30px}.facelab .avtag{top:4%;font-size:9px;letter-spacing:.04em}}
@container(max-width:325px){.facelab .avtag{letter-spacing:0;font-size:8px}.facelab .avtag::before{margin-right:5px}}
`;
g.createFaceLab=function(host){
 const root=document.createElement('div');root.className='facelab';
 root.innerHTML='<style>'+styles+'</style><canvas role="img"></canvas><div class="avtag"></div><div class="avbar"><label style="--tone:#ff8a50"><span></span><output></output><input type="range" step="1"></label><label style="--tone:#78d9ef"><span></span><output></output><input type="range" step="1"></label><button type="button"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10a8.1 8.1 0 1 1 1.2 7M4 4v6h6"/></svg></button></div>';
 host.append(root);
 const $=sel=>root.querySelector(sel),canvas=$('canvas'),ctx=canvas.getContext('2d');
 const controls=Array.from(root.querySelectorAll('label')).map(label=>({label:label.querySelector('span'),bar:label.querySelector('input'),out:label.querySelector('output')}));

 const reset=()=>({smile:52,light:-42,yaw:-17});
 let state=reset(),w=0,h=0,scale=0,cx,cy,cosY,sinY,request=0,alive=true,drag=null,zh=false,expr=.52;
 const t=(a,b)=>zh?b:a;
 let quality='still',step=1;
 function setQuality(mode){
  const next=mode==='auto'||mode==='drag'?mode:'still';
  if(!alive||quality===next)return;
  quality=next;step=next==='still'?1:next==='auto'?2:3;
  invalidate()
 }
 // The page can consume a queued draw in its own animation frame. Standalone
 // controls still coalesce pointer events, and hidden views retain only state.
 let enabled=true,pending=false;
 function invalidate(){
  if(!alive)return;
  pending=true;
  if(enabled&&!request&&!(w<5||h<=9))request=requestAnimationFrame(frame)
 }
 function frame(){
  request=0;
  if(!enabled||!pending||!alive)return;
  pending=false;paint()
 }
 function flushFrame(){
  if(!request)return;
  cancelAnimationFrame(request);frame()
 }
 function setVisible(on){
  if(!alive||enabled===on)return;
  if(on)prepare(false);
  enabled=on;
  if(!enabled){cancelAnimationFrame(request);request=0}
  else if(pending)invalidate()
 }
 function sync(){
  controls.forEach(({bar,out},i)=>{
   const v=i?state.light:state.smile,txt=v+(i?'°':'%');
   if(out.textContent===txt)return;
   bar.value=v;bar.style.setProperty('--value',(v-bar.min)/(bar.max-bar.min)*100+'%');
   out.textContent=txt;bar.setAttribute('aria-valuetext',txt)
  });
  invalidate()
 }
 function lang(){
  zh=document.documentElement.lang.toLowerCase().startsWith('zh');
  $('.avtag').textContent=t('FACE SYNTHESIS','人脸合成');
  const desc=t('Drag to rotate the head. Move the mouth corners and cheeks together, or change the key light.','水平拖动旋转头部。调节微笑强度，观察嘴角和面颊的联动，或改变主光方向。');
  canvas.setAttribute('aria-label',desc);canvas.title=desc;
  $('button').title=t('Reset expression, light and view','恢复表情、光照和视角');
  $('button').setAttribute('aria-label',$('button').title);
  controls.forEach(({label,bar},i)=>{
   label.textContent=i?t('Key light','主光方位'):t('Smile','微笑强度');
   bar.min=i?-90:0;bar.max=i?90:100;bar.setAttribute('aria-label',label.textContent)
  });
  sync()
 }
 controls.forEach(({bar},i)=>bar.oninput=()=>{state[i?'light':'smile']=Number(bar.value);sync()});
 $('button').onclick=()=>{state=reset();sync()};
 canvas.onpointerdown=e=>{if(e.button!==0||drag)return;canvas.setPointerCapture(e.pointerId);drag=[e.pointerId,e.clientX,state.yaw]};
 canvas.onpointermove=e=>{if(drag&&drag[0]===e.pointerId){const yaw=clamp(drag[2]+(e.clientX-drag[1])*145/w,-57,57);if(yaw!==state.yaw){state.yaw=yaw;invalidate()}}};
 canvas.onpointercancel=canvas.onlostpointercapture=canvas.onpointerup=()=>drag=null;
 function showProgress(p){
  if(!alive||drag||!Number.isFinite(p))return;
  p=smooth(p);
  const smile=round(100*p),yaw=blend(-25,23,p),light=round(blend(-64,64,p));
  if(smile===state.smile&&light===state.light&&abs(yaw-state.yaw)<.025)return;
  state.smile=smile;state.yaw=yaw;state.light=light;sync()
 }
 function line(pts,color,thick=1){
  ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
  for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);
  ctx.strokeStyle=color;ctx.lineWidth=thick;ctx.stroke()
 }
 function circle(p,r,fill,stroke,thick=1){
  ctx.beginPath();ctx.arc(p[0],p[1],r,0,2*PI);
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=thick;ctx.stroke()}
 }
 function label(x,y,text,align='left',color='#d8eef9',bold=false){
  ctx.font=(bold?'600 ':'500 ')+clamp(w*.021,10,13.5)+'px Inter,"Microsoft YaHei",sans-serif';
  ctx.textAlign=align;ctx.textBaseline='middle';
  ctx.shadowBlur=4;ctx.shadowColor='#07131a';ctx.fillStyle=color;ctx.fillText(text,x,y);ctx.shadowBlur=0;
 }
 function guide(joint,target,text,c,alignment){
  const dx=target[0]-joint[0],dy=target[1]-joint[1];
  const sign=Math.sign(dx)||1,exit=alignment==='right'?-1:1;
  const p=[target[0]-exit*7,target[1]];
  const via=[p[0]-sign*min(abs(dx)*.48,22),p[1]];
  line([joint,via,p],c+'91',.8);circle(p,1.8,c);
  label(target[0],target[1],text,alignment,c,true)
 }
 function grid(){
  const g=ctx.createRadialGradient(w*.5,h*.56,0,w*.5,h*.56,w*.58);
  g.addColorStop(0,'#2f72903d');g.addColorStop(.7,'#16355414');g.addColorStop(1,'#183d5600');
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  ctx.save();ctx.strokeStyle='#a6d7ed0f';ctx.lineWidth=.7;ctx.beginPath();
  const stride=clamp(w/17,22,43);
  for(let x=w*.5%stride;x<w;x+=stride){ctx.moveTo(x,0);ctx.lineTo(x,h)}
  for(let y=h*.5%stride;y<h;y+=stride){ctx.moveTo(0,y);ctx.lineTo(w,y)}
  ctx.stroke();ctx.restore()
 }

 // Horizontal sections [height, half-width, back, front] in model space.
 const skull=[[0,.1,-7,-6],[2,16,-28,14],[7,32,-51,32],[17,48,-67,49],[33,62,-81,65],
  [52,71,-91,74],[73,75,-98,79],[91,75,-99,81],[106,73,-98,78],[117,73,-96,78],
  [128,74,-91,80],[140,72,-84,80],[155,68,-72,79],[170,64,-54,80],[184,59,-32,80],
  [194,54,-9,78],[205,43,19,78],[213,30,42,77],[219,15,57,73],[221,.3,65,65.5]];
 const torso=[[148,44,-56,31],[187,46,-57,33],[217,43,-58,37],[234,48,-61,40],
  [249,70,-64,44],[266,124,-71,55],[284,171,-77,68],[304,195,-80,80],[342,208,-81,88]];
 function section(profile,y){
  let i=1;while(i<profile.length-1&&profile[i][0]<y)i++;
  const a=profile[i-1],b=profile[i],p=profile[max(0,i-2)],q=profile[min(profile.length-1,i+1)];
  const delta=b[0]-a[0],u=clamp((y-a[0])/delta),v=1-u;
  const at=k=>blend(a[k],b[k],smooth(u))+delta*u*v*(v*(b[k]-p[k])/(b[0]-p[0])-u*(q[k]-a[k])/(q[0]-a[0]));
  return [at(1),at(2),at(3)]
 }
 const sq=x=>x*x, bell=x=>Math.exp(-x*x);
 const eyeY=x=>114-(x-31)*.095-1.2*expr;
 const browY=x=>94-3*expr+5.4*sq((x-32)/20);
 const mouthW=()=>24+7*expr;
 const lipY=x=>177.5+1.1*expr-(.35+9.5*expr)*sq(x/mouthW())+.4*bell(x/5);
 const gap=x=>max(0,1-sq(x/mouthW()))*(.16+3.3*expr*expr);
 function sculpt(x,y){
  if(y<62||y>219)return 0;
  x=abs(x);
  const bump=(a,b,c,d)=>Math.exp(-sq((x-a)/c)-sq((y-b)/d));
  const u=(x-31)/15.5,dy=y-eyeY(x),eyelid=(1-sq(clamp(u,-1,1)));
  const f=bump(31,113,22,15);
  let z=4.2*bump(29,browY(x),25,8)-12.5*f+8*bump(31,113,14.5,9.2)
   +1.6*bump(32,eyeY(x)-6.4*eyelid,16,2)+1.15*bump(32,eyeY(x)+5*eyelid,15,2.2)
   -1.5*bump(31,eyeY(x)-6.6*eyelid-3,16,1.8)-3.8*bump(56,107,14,22)
   +(5.5+3.4*expr)*bump(41,137-7*expr,21,15)-3*bump(53,163,15,18);
  // Bridge, nasal tip, alar wings, nostrils and philtrum.
  z+=11.5*bump(0,126,9.3,25)+15.2*bump(0,145,10,9.7)+7.2*bump(12,149,5.7,5.8)
     -4.5*bump(9,153,3.6,2.4)-2.3*bump(0,157,13,3.2)+1.6*bump(4,163,2.6,6);
  const v=y-lipY(x),roll=gap(x),l=bell((x/mouthW())**2);
  z+=5.2*bump(3,171,29,21)+l*(4*bell((v+roll+3-.9*bell(x/4))/3.8)
       +5.2*bell((v-roll-3.9)/4.6)-1.8*bell(v/(1.9+roll)))
      -3.6*bump(mouthW(),lipY(mouthW()),5,5)
      -expr*2*bump(17+(y-150)*.69,164,3.6,12)-3*bump(0,193,17,5.3)+6*bump(0,205,22,10);
  return z*smooth((y-62)/16)*smooth((219-y)/8)
 }
 function front(rx,back,z,x,y){
  const t=clamp(abs(x)/rx);
  return z-(z-back)*.5*(1-Math.sqrt(1-sq(t)))*(1-.34*(1-t*t))+sculpt(x,y)*(1-smooth((t-.82)/.18))
 }
 // Reuse screen-space points. While moving, sample the already deformed
 // face grid instead of repeating the analytic sculpt for each eyelid vertex.
 const points=[];
 let used=0;
 function onFace(x,y){
  let z;
  if(step===1)z=front(...section(skull,y),x,y);
  else{
   const {d,pitch,nx,ny}=meshes[0];
   const v=clamp(y/221)*ny,j=min(ny-step,Math.floor(v/step)*step),fy=(v-j)/step;
   const row=j*(nx+1)*pitch,dy=step*(nx+1)*pitch;
   const r=-blend(d[row+8],d[row+dy+8],fy);
   const u=(.5+Math.asin(clamp(x/r,-1,1))/PI)*nx;
   const i=min(nx-step,Math.floor(u/step)*step),fx=(u-i)/step;
   const a=row+i*pitch+10,dx=step*pitch;
   z=blend(blend(d[a],d[a+dx],fx),blend(d[a+dy],d[a+dy+dx],fx),fy)
  }
  const p=points[used]||(points[used]=[0,0,0]);used++;
  p[0]=cx+(x*cosY+z*sinY)*scale;p[1]=cy+y*scale;p[2]=z*cosY-x*sinY;
  return p
 }

 // Orthographic software renderer. Interpolate vertex lighting and grid coordinates
 // across each triangle. A shared depth buffer resolves the ears, nose, chin and neck.
 const layer=document.createElement('canvas'),lc=layer.getContext('2d');
 let buffer,depth,pixels,W,H,dpr,Lx,Lz,originX,originY,rowStride,halfNorm;
 function triangle(d,a,b,c,wire){
  const ox=d[a],oy=d[a+1],bx=d[b]-ox,by=d[b+1]-oy,dx=d[c]-ox,dy=d[c+1]-oy;
  const area=bx*dy-dx*by;
  if(abs(area)<.0001)return;
  const x0=max(0,Math.ceil(min(ox,d[b],d[c]))),x1=min(W-1,Math.floor(max(ox,d[b],d[c])));
  const y0=max(0,Math.ceil(min(oy,d[b+1],d[c+1]))),y1=min(H-1,Math.floor(max(oy,d[b+1],d[c+1])));
  if(x1<x0||y1<y0)return;
  const du=dy/area,dv=-by/area;
  for(let y=y0;y<=y1;y++){
   let u=(x0-ox)*du-(y-oy)*dx/area,v=(x0-ox)*dv+(y-oy)*bx/area;
   for(let x=x0,k=y*rowStride+x;x<=x1;x++,k++,u+=du,v+=dv){
    const r=1-u-v;if(u<-.00001||v<-.00001||r<-.00001)continue;
    const z=d[a+2]*r+d[b+2]*u+d[c+2]*v;
    if(depth[k]>z)continue;
    depth[k]=z;
    const f=d[a+3]*r+d[b+3]*u+d[c+3]*v,shine=d[a+4]*r+d[b+4]*u+d[c+4]*v;
    let grid=0;
    if(wire){
     const s=d[a+5]*r+d[b+5]*u+d[c+5]*v,t=d[a+6]*r+d[b+6]*u+d[c+6]*v;
     const e=min(abs(s-Math.round(s)),abs(t-Math.round(t)));
     grid=max(0,1-11*e)*wire;
    }
    const j=k*4;
    pixels[j]=8+f*62+shine*128+92*grid;
    pixels[j+1]=18+f*172+shine*90+98*grid;
    pixels[j+2]=31+f*220+shine*60+100*grid;
    pixels[j+3]=255;
   }
  }
 }

 // Each level samples the same indexed grid. Build only the vertices needed by
 // the active level and retain them for subsequent rotations or light changes.
 const meshes=[];
 function patch(nx,ny,position,wire,flip=1,morph=false){
  const pitch=morph?18:12,d=new Float32Array((nx+1)*(ny+1)*pitch);
  function init(a,i,j){
   const saved=expr,u=i/nx,v=j/ny;
   expr=0;
   const p=position(u,v);
   d[a+5]=i/6+(p[4]||0);d[a+6]=j/6+(p[5]||0);d[a+7]=p[3]||1;
   d[a+8]=p[0];d[a+9]=p[1];d[a+10]=p[2];
   if(morph){
    d[a+12]=p[2];d[a+13]=p[5];
    expr=.5;const q=position(u,v);
    d[a+14]=q[2];d[a+15]=q[5];
    expr=1;const r=position(u,v);
    d[a+16]=r[2];d[a+17]=r[5];
    // The sculpt and all three expression targets are bilaterally symmetric.
    // The opposite half only changes the signs of x and the wire displacement.
    if(i<nx/2){
     const b=a+(nx-2*i)*pitch;
     d[b+5]=(nx-i)/6-(p[4]||0);d[b+6]=d[a+6];d[b+7]=d[a+7];
     d[b+8]=-d[a+8];d[b+9]=d[a+9];d[b+10]=d[a+10];
     for(let k=12;k<18;k++)d[b+k]=d[a+k]
    }
   }
   expr=saved
  }
  meshes.push({d,pitch,init,nx,ny,wire,flip,morph})
 }
 function drawPatch({d,pitch,init,nx,ny,wire,flip,morph}){
  const k=expr<.5?12:14,weight=expr*2-(k===12?0:1);
  const dx=step*pitch,stride=(nx+1)*pitch,dy=stride*step;
  const sx=scale*dpr,tx=(cx-originX)*dpr,ty=(cy-originY)*dpr;
  for(let j=0;j<=ny;j+=step)for(let i=0,a=j*stride;i<=nx;i+=step,a+=dx){
   if(!d[a+7])init(a,i,j);
   const x=d[a+8],z=morph?blend(d[a+k],d[a+k+2],weight):d[a+10];
   d[a]=tx+(x*cosY+z*sinY)*sx;
   d[a+1]=ty+d[a+9]*sx;
   d[a+2]=z*cosY-x*sinY;
   if(morph){d[a+10]=z;d[a+6]=j/6+blend(d[a+k+1],d[a+k+3],weight)}
  }
  for(let j=0;j<=ny;j+=step)for(let i=0,a=j*stride;i<=nx;i+=step,a+=dx){
   const l=i?a-dx:a,r=i<nx?a+dx:a,t=j?a-dy:a,b=j<ny?a+dy:a;
   const x=d[r]-d[l],y=d[r+1]-d[l+1],z=(d[r+2]-d[l+2])*sx;
   const u=d[b]-d[t],v=d[b+1]-d[t+1],q=(d[b+2]-d[t+2])*sx;
   const X=y*q-z*v,Y=z*u-x*q,Z=x*v-y*u;
   const norm=flip/(Math.sqrt(X*X+Y*Y+Z*Z)||1);
   const nx0=X*norm,ny0=Y*norm,nz0=Z*norm;
   d[a+11]=nz0;
   const light=clamp(nx0*Lx-.53*ny0+nz0*Lz),rim=sq(1-clamp(nz0));
   const s=clamp((light+nz0)*halfNorm),s2=s*s,s4=s2*s2,s8=s4*s4,spec=s8*s8*s8*s2;
   d[a+3]=d[a+7]*(.13+.62*light+.14*clamp(-nx0*Lx-ny0*.4)+.48*rim);
   d[a+4]=d[a+7]*(.78*spec+.41*rim);
   if(i&&j){
    const c=t-dx;
    if(max(nz0,d[t+11],d[l+11],d[c+11])>0){
     triangle(d,c,t,a,wire);triangle(d,c,a,l,wire)
    }
   }
  }
 }
 function makeMeshes(){
  const profile=Array.from({length:145},(_,i)=>section(skull,221*i/144));
  patch(144,144,(u,v)=>{
   const [r,back,z]=profile[Math.round(v*144)],x=r*sin((u-.5)*PI),y=221*v;
   // Bend wire contours around orbital ridges and cheeks, following the smile.
   const a=abs(x),e=bell((a-31)/21),v1=(y-113)/14;
   const v2=(y-lipY(x))/14,m=bell(sq(a/32)),temple=bell((a-44)/17);
   const dv=.58*e*bell(v1)*v1+.66*m*bell(v2)*v2
       +(.38+.32*expr)*temple*bell((y-131)/23)
       +(.1+expr*.51)*bell((a-mouthW())/13)*bell(v2)-.62*bell((y-148)/19)*bell(x/13)
       +.73*sq(cos(u*PI))*sin(v*2*PI);
   const du=Math.sign(x)*(.42*e*bell(v1)*(a-31)/17-.46*temple*bell((y-156)/28));
   return [x,y,front(r,back,z,x,y),1,du,dv]
  },.71,1,true);
  patch(48,144,(u,v)=>{
   const [r,back,z]=profile[Math.round(v*144)],x=r*cos(u*PI);
   return [x,221*v,(back+z)/2-(z-back)*.5*sin(u*PI),1,0,.73*sin(v*2*PI)]
  },.56);
  const body=Array.from({length:61},(_,i)=>section(torso,148+194*(i/60)));
  patch(120,60,(u,v)=>{
   const y=148+194*v,[r,back,front]=body[round(v*60)],a=(u-.5)*2*PI,x=r*sin(a);
   const z=(back+front)/2+(front-back)*.5*cos(a)+3*bell((abs(x)-(250-y)*.5-9)/5);
   return [x,y,z,.45+.53*smooth((y-203)/68)]
  },.65);
  for(const sign of [-1,1]){
   patch(30,36,(u,v)=>{
    const a=u*2*PI,b=(v-.5)*PI;
    const x=sign*(73-5*sin(b)+10*cos(a)*cos(b)),y=131+24*sin(b);
    const z=5+5*sin(b)+sin(a)*cos(b)*14-8*bell((abs(x)-75)/4)*bell((y-128)/13)+3.7*bell((abs(x)-79)/2)*bell((y-126)/13);
    return [x,y,z]
   },.45,-sign)
  }
 }

 // The preceding chapter can prepare the rotating mesh while idle. Do not
 // allocate a canvas backing store, shade pixels or touch layout in this pass.
 const idle=typeof g.requestIdleCallback==='function'&&typeof g.cancelIdleCallback==='function';
 let warmJob=null,warmMesh=0,warmRow=0,warmed=false;
 function prepare(on=true){
  if(!on||!alive||enabled||document.hidden||warmed){
   if(warmJob!==null){
    if(idle)g.cancelIdleCallback(warmJob);else clearTimeout(warmJob);
    warmJob=null
   }
   return
  }
  if(warmJob===null)warmJob=idle?g.requestIdleCallback(warmSlice):setTimeout(warmSlice,36)
 }
 function warmSlice(deadline){
  warmJob=null;
  if(!alive||enabled||document.hidden||warmed)return;
  const end=performance.now()+(deadline?2:1);
  if(!meshes.length)makeMeshes();
  while(warmMesh<meshes.length&&performance.now()<end&&(!deadline||deadline.timeRemaining()>1)){
   const {d,nx,ny,pitch,init}=meshes[warmMesh];
   for(let i=0,a=warmRow*(nx+1)*pitch;i<=nx;i+=2,a+=pitch*2){
    if(!d[a+7])init(a,i,warmRow)
   }
   warmRow+=2;
   if(warmRow>ny){warmMesh++;warmRow=0}
  }
  warmed=warmMesh===meshes.length;
  if(!warmed)prepare()
 }
 function visible(p){
  const k=round((p[1]-originY)*dpr)*rowStride+round((p[0]-originX)*dpr);
  return p[2]>=depth[k]-3.6
 }
 function curve(n,fn,color,width,fill){
  if(!visible(fn(.5)))return;
  if(step!==1)n/=2;
  ctx.beginPath();
  for(let i=0;i<=n;i++){
   const p=fn(i/n);ctx.lineTo(p[0],p[1])
  }
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
  if(fill){ctx.fillStyle=fill;ctx.fill()}
 }
 function oval(x,y,rx,ry,color,stroke,width=1){
  const p=onFace(x,y);if(!visible(p))return;
  ctx.beginPath();
  for(let i=0;i<=32;i+=step===1?1:2){
   const a=i*PI/16,q=onFace(x+rx*cos(a),y+ry*sin(a));ctx.lineTo(q[0],q[1])
  }
  ctx.closePath();
  if(color){ctx.fillStyle=color;ctx.fill()}
  if(stroke){ctx.lineWidth=width;ctx.strokeStyle=stroke;ctx.stroke()}
 }
 function features(){
  // All curves and landmarks follow the same rotating and deforming surface.
  const s=clamp(scale,.65,1.48);
  for(const side of [-1,1]){
   const point=(x,y)=>onFace(side*x,y);
   const eye=(u,k)=>{
    const x=31+15.5*u;
    return point(x,eyeY(x)+k*(1-u*u))
   };
   const upper=-5.8+1.4*expr,lower=4.45-1.3*expr;
   if(visible(eye(0,0))&&state.yaw*side<48){
    ctx.save();
    ctx.beginPath();
    for(let i=0;i<=48;i+=step===1?1:2){
     const p=i<=24?eye((i-12)/12,upper):eye(3-i/12,lower);
     ctx.lineTo(p[0],p[1])
    }
    ctx.closePath();
    const top=eye(0,upper),base=eye(0,lower);
    const glass=ctx.createLinearGradient(top[0],top[1],base[0],base[1]);
    glass.addColorStop(0,'#244458');glass.addColorStop(.6,'#bde9fb');glass.addColorStop(1,'#6397af');
    ctx.fillStyle=glass;ctx.fill();ctx.clip();
    const ix=31*side-1.2*sinY,iy=eyeY(abs(ix))-.4;
    oval(ix,iy,6.6,6.6,'#326685','#0d2b46',1*s);
    oval(ix,iy,3.9,4.3,'#041722','#61a6bb',.55*s);
    circle(onFace(ix+2*Lx,iy-2.2),1.34*s,'#f6ffff');
    ctx.restore();
    curve(32,t=>eye(t*2-1,upper),'#051622',1.68*s);
    curve(32,t=>eye(t*2-1,lower),'#183748',.9*s);
    curve(32,t=>eye(t*2-1,lower+2.2),'#acebff96',1.03*s);
    curve(32,t=>{const x=18+28*t;return point(x,eyeY(x)-4+upper*(1-sq((x-31)/16)))},'#102536b3',.96*s);
   }
   curve(40,t=>{
    const u=t>.5?2-2*t:2*t,x=14+39*u;
    return point(x,browY(x)+(t>.5?1:-1)*1.95*(1-u*u))
   },'#84dcff51',.9*s,'#102f4ac9');
   oval(side*9,152.5,3.8,1.85,'#041320cc');
   curve(16,t=>point(15+2.3*sin(t*PI),145+t*9),'#13324ea1',.87*s);
  }
  const lip=(u,k)=>{
   const x=u*mouthW(),top=onFace(x,lipY(x)-gap(x)),bottom=onFace(x,lipY(x)+gap(x));
   for(let i=0;i<3;i++)top[i]=blend(top[i],bottom[i],(k+1)*.5);
   return top
  };
  curve(64,t=>t<.5?lip(t*4-1,-1):lip(3-t*4,1),'#071a2c',.9*s,'#06121e');
  if(expr>.5){
   const f=smooth((expr-.5)/.5);
   const tooth=ctx.createLinearGradient(...lip(-.85,0).slice(0,2),...lip(.85,0).slice(0,2));
   tooth.addColorStop(0,'#294454');tooth.addColorStop(.5,'#b5d8e2');tooth.addColorStop(1,'#294454');
   curve(48,t=>t<.5?lip((4*t-1)*.81,-.9):lip((3-t*4)*.81,-.9+f*1.18),tooth,.18*s,tooth)
  }
  curve(36,t=>{const x=mouthW()*(2*t-1);return onFace(x,lipY(x)-gap(x)-(5.6+1.5*bell((abs(x)-6)/3))*(1-sq(2*t-1)))},'#183751aa',.96*s);
  curve(28,t=>{const x=mouthW()*(2*t-1)*.81;return onFace(x,lipY(x)+gap(x)+4.4*(1-sq(2*t-1)))},'#bdefff8c',1.15*s);
 }
 function pin(p,main=false){
  if(!visible(p))return;
  const r=clamp(scale,.71,1.26)*(main?3:1.8);
  circle(p,r,'#ff8b4b','#391f1c',.7);circle(p,r*.43,'#fff4dc');
  if(main)circle(p,r*1.83,null,'#ffb47abf',.75)
 }
 function markers(){
  for(const side of [-1,1]){
   const point=(x,y)=>onFace(x*side,y);
   const brow=point(36,browY(36)),cheek=point(43,138-8*expr);
   const mouth=point(mouthW(),lipY(mouthW()));
   const align=side<0?'right':'left';
   const target=f=>[w*(.5+.28*side),h*f];
   if(side===-1&&visible(brow))guide(brow,target(.315),t('Brow','眉弓'),heat,align);
   if(side===1){
    const p=visible(cheek)?cheek:onFace(25,141-6*expr);
    if(visible(p)){guide(p,target(.48),t('Cheek','面颊'),heat,align);if(p!==cheek)pin(p,true)}
   }
   if(side===-1&&visible(mouth))guide(mouth,target(.77),t('Lip corner','嘴角'),heat,align);
   pin(brow,side===-1);pin(cheek,side===1);pin(mouth,side===-1);
   for(const x of [16,46])pin(point(x,eyeY(x)));
   pin(point(14,150));
   pin(point(10,lipY(10)-gap(10)-4.4))
  }
  pin(onFace(0,145));pin(onFace(0,lipY(0)+gap(0)+5));pin(onFace(0,210))
 }
 function lightPath(){
  const arc=a=>[cx+scale*135*sin(a),cy+scale*(54-60*cos(a))];
  const p=arc(state.light*rad),r=clamp(scale,.72,1.2);
  const glow=ctx.createRadialGradient(...p,0,...p,scale*93);
  glow.addColorStop(0,'#86e7ff54');glow.addColorStop(.34,'#68cdff21');glow.addColorStop(1,'#58baee00');
  ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
  const pts=Array.from({length:75},(_,i)=>arc(PI*(i/74-.5)));
  ctx.setLineDash([3,4]);line(pts,'#9bdcf94e',.9);ctx.setLineDash([]);
  for(const a of [-90,-60,-30,0,30,60,90])circle(arc(a*rad),1.45*r,'#8eccdfaf');
  line([p,[cx,cy+113*scale]],'#a4e0ff79',.88);
  ctx.save();ctx.shadowColor=sky;ctx.shadowBlur=8;
  circle(p,3.5*r,'#f0fcff',sky,1);circle(p,6.7*r,null,sky+'aa',.8);ctx.restore()
 }
 function paint(){
  if(w<5||h<=9)return;
  // The vector overlay stays sharp. Only rasterize the rectangle containing
  // the bust, with a bounded moving resolution and full detail once settled.
  const ratio=min(clamp(g.devicePixelRatio||1,w<450?2:1.65,2.2),1440/w,900/h);
  const cw=round(w*ratio),ch=round(h*ratio);
  if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
  ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);ctx.lineCap='round';grid();
  scale=min((h-9)/282,w/482);cx=w*.5;cy=h-273*scale;
  cosY=cos(state.yaw*rad);sinY=sin(state.yaw*rad);expr=state.smile/100;
  Lx=.848*sin(state.light*rad);Lz=.848*cos(state.light*rad);
  halfNorm=1/Math.sqrt(2+2*Lz);
  lightPath();
  dpr=step===1?ratio:min(ratio,(step===2?1.39:1.04)/scale);
  originX=Math.floor((cx-159*scale)*dpr)/dpr;
  originY=Math.floor((cy-2)*dpr)/dpr;
  W=Math.ceil((w-2*originX)*dpr);H=Math.ceil((h-originY)*dpr);
  // Grow storage in blocks. Switching quality reuses the existing allocation.
  if(!buffer||W>buffer.width||H>buffer.height){
   rowStride=max(buffer?.width||0,Math.ceil(W/32)*32);
   layer.width=rowStride;layer.height=max(buffer?.height||0,Math.ceil(H/32)*32);
   buffer=lc.createImageData(rowStride,layer.height);pixels=buffer.data;
   depth=new Float32Array(rowStride*layer.height)
  }
  pixels.fill(0,0,rowStride*H*4);depth.fill(-1e4,0,rowStride*H);
  if(!meshes.length)makeMeshes();
  for(const mesh of meshes)drawPatch(mesh);
  if(step<=2)warmed=true;
  lc.putImageData(buffer,0,0,0,0,W,H);
  ctx.drawImage(layer,0,0,W,H,originX,originY,W/dpr,H/dpr);
  used=0;features();markers()
 }
 const ro=new ResizeObserver(([entry])=>{
  if(!alive||!entry)return;
  const width=round(entry.contentRect.width),height=round(entry.contentRect.height);
  if(width===w&&height===h)return;
  w=width;h=height;
  if(!w&&!h){
   // A hidden tab keeps its sculpt, but releases the large pixel surfaces.
   canvas.width=canvas.height=layer.width=layer.height=1;
   buffer=depth=pixels=null
  }
  invalidate()
 });ro.observe(canvas);
 lang();
 return {lang,showProgress,setQuality,setVisible,flushFrame,prepare,destroy(){
  prepare(false);alive=false;cancelAnimationFrame(request);ro.disconnect();root.remove();
  points.length=meshes.length=0;pixels=buffer=depth=null;
  canvas.width=layer.width=canvas.height=layer.height=0
 }}
};
})(window);
;
/* scene-lab.js */
/* Scene inspection • Axonometric projection of an editable room and a procedural terrain patch.
   The chair and drawer use explicit footprints; the clearance checks are illustrative. */
(function(g){
'use strict';
g.createSceneLab=function(host){
 const $=sel=>host.querySelector(sel), langText=(en,cn)=>document.documentElement.lang==='zh'?cn:en;
 host.innerHTML=`<div class="sspace">
 <style>
 .sspace{position:relative;isolation:isolate;width:100%;height:100%;container-type:inline-size;overflow:hidden;background:radial-gradient(ellipse at 49% 43%,#172d43,transparent 67%),#07111c;color:#edf5ff;font:500 13px/1.25 Inter,"Microsoft YaHei",sans-serif}
 .sspace canvas{display:block;width:100%;height:calc(100% - 54px);touch-action:pan-y;cursor:grab;outline-offset:-4px}
 .sspace canvas:active{cursor:grabbing}
 .sspace .ss-panel{position:absolute;inset:auto 13px 11px;min-height:40px;display:flex;justify-content:center;align-items:center;gap:11px;border-top:1px solid #aac8e020;padding-top:10px}
 .sspace .ss-panel button{color:#d0dfeb;white-space:nowrap;font-size:12px;background:#162638a6;padding:7px 13px;border-radius:7px;line-height:1.15;border:1px solid #cedef434;min-height:32px;transition:.23s}
 .sspace .ss-panel [data-name=move]{min-width:8.45em}
 :lang(zh) .sspace .ss-panel [data-name=move]{min-width:6em}
 .sspace .ss-panel output{min-width:5ch;text-align:end}
 .sspace .ss-panel button:hover,.sspace .ss-panel button[aria-pressed=true]{border-color:#ff99549c;color:#ffc09b;background:#ff8a5012}
 .sspace .ss-panel label{display:flex;align-items:center;gap:10px;color:#e5edf5;font-size:12px;white-space:nowrap;flex:1;max-width:395px}
 .sspace .ss-panel input{height:25px;appearance:none;accent-color:#ff8a50;background:linear-gradient(90deg,#ff9c69 var(--p),#405469 var(--p)) center/100% 3px no-repeat;cursor:ew-resize;margin:0;min-width:38px;flex:1}
 .sspace .ss-panel input::-webkit-slider-thumb{appearance:none;width:13px;height:13px;border-radius:50%;background:#ff995f;box-shadow:0 0 0 4px #ff8a5018}
 .sspace .ss-panel output,.sspace .ss-note{font:12px var(--mono,Consolas,"Microsoft YaHei",monospace);color:#8ad9ef;white-space:nowrap}
 .sspace .ss-note{position:absolute;top:12px;left:14px;font-size:11px;line-height:1.3;display:flex;align-items:center;gap:7px;color:#8fe6f6;background:#071321bc;border-radius:4px;padding:5px 8px;pointer-events:none}
 .sspace .ss-note:before{content:'';border-radius:50%;background:currentColor;width:5px;height:5px}
 .sspace[data-risk="yes"] .ss-note{color:#ffaa79}
 .sspace .ss-recenter{position:absolute;top:10px;right:11px;width:30px;height:30px;border:1px solid #bdd5ea38;background:#081522b0;border-radius:50%;display:grid;place-items:center;color:#c3dae9}
 .sspace .ss-recenter:hover{color:#ff995f}
 @container (max-width:470px){.sspace .ss-panel{inset:auto 9px 9px;gap:6px}.sspace .ss-panel button{font-size:11px;padding:6px 8px;min-height:30px}.sspace .ss-panel label,.sspace .ss-panel output{gap:7px;font-size:11px}.sspace .ss-note{left:8px;top:7px;font-size:10px}.sspace .ss-recenter{top:6px;right:8px;width:27px;height:27px}}
 @container (max-width:320px){.sspace .ss-panel label span{display:none}.sspace .ss-panel button{padding-inline:6px}}
 </style>
 <canvas tabindex="0" role="img"></canvas><div class="ss-note" aria-live="polite"></div>
 <button class="ss-recenter" type="button"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/></svg></button>
 <div class="ss-panel"></div></div>`;
 const ui=$('.sspace'),C=$('.sspace canvas'),ctx=C.getContext('2d'),note=$('.ss-note'),bar=$('.ss-panel');
 const {sin,cos,abs,round,min,max,pow,sqrt,hypot,floor,PI}=Math,clamp=(n,a=0,b=1)=>max(a,min(b,n)),mix=(a,b,t)=>a+(b-a)*t;
 const turn=PI*2,screen=matchMedia('(prefers-reduced-motion: reduce)');
 const cold='#83e5f9',hot='#ff9253',alloy='#d2deea',carbon='#1e2d40';
 let phase=0,slide=.13,swap=false,pull=.8,parts=false,day=.18,mesh=false,view=[.34,.57,.48,.62],chair=.13,offset=0,req=0,dead=false;
 let W=0,H=0,S,sa,ca,se,ce,X,Y,quality='still';
 // Timing belongs to the page. Changing quality never changes the simulation,
 // camera transform, form controls, or the current point on the timeline.
 function setQuality(mode){
  const next=mode==='drag'||mode==='auto'?mode:'still';
  if(dead||next===quality)return;
  quality=next;invalidate()
 }
 const palette=new Map();
 function tint(hex,light=1){
  const k=hex+':'+light;if(palette.has(k))return palette.get(k);
  const out='#'+[1,3,5].map(i=>clamp(round(parseInt(hex.slice(i,i+2),16)*light),0,255).toString(16).padStart(2,'0')).join('');
  if(palette.size<900)palette.set(k,out);return out
 }
 const pt=(x,y,z=0)=>[X+S*(x*ca-y*sa),Y+S*((x*sa+y*ca)*se-z*ce)];
 function path(a,f,b,w=1,close=true,world=false){
  ctx.beginPath();
  // Project into the current path without allocating an array per vertex.
  for(let i=0;i<a.length;i++){
   const p=a[i];
   const x=world?X+S*(p[0]*ca-p[1]*sa):p[0];
   const y=world?Y+S*((p[0]*sa+p[1]*ca)*se-(p[2]||0)*ce):p[1];
   if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)
  }
  if(close)ctx.closePath();
  if(f){ctx.fillStyle=f;ctx.fill()}
  if(b&&w){ctx.lineWidth=w;ctx.strokeStyle=b;ctx.stroke()}
 }
 const poly=(a,f,b,w)=>path(a,f,b,w,true,true);
 const line=(a,b,c,w=1)=>path([a,b],null,c,w,false,true);
 function quad(x,y,z,w,h,f,b,l){poly([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]],f,b,l)}
 function glow(x,y,size,c){
  let r=ctx.createRadialGradient(x,y,0,x,y,size);r.addColorStop(0,c+'a0');r.addColorStop(.33,c+'40');r.addColorStop(1,c+'00');
  ctx.fillStyle=r;ctx.fillRect(x-size,y-size,2*size,2*size)
 }
 // Adjacent faces of a box share corners, outlines and a material. Project
 // each corner once instead of building twelve world-space vertex arrays.
 const materials=new Map();
 function box(x,y,z,w,d,h,c,edge=quality==='drag'?null:'#d7eeff44'){
  let faces=materials.get(c);
  if(!faces){
   faces=[tint(c,.76),tint(c,.53),tint(c,1.12)];materials.set(c,faces)
  }
  const u=x+w,v=y+d,base=z*ce,top=(z+h)*ce;
  const x0=X+S*(x*ca-v*sa),x1=X+S*(u*ca-v*sa),x2=X+S*(u*ca-y*sa),x3=X+S*(x*ca-y*sa);
  const a=(x*sa+v*ca)*se,b=(u*sa+v*ca)*se,p=(u*sa+y*ca)*se;
  const bottom=Y+S*(b-base),y0=Y+S*(a-top),y1=Y+S*(b-top),y2=Y+S*(p-top);
  ctx.beginPath();ctx.moveTo(x0,Y+S*(a-base));ctx.lineTo(x1,bottom);ctx.lineTo(x1,y1);ctx.lineTo(x0,y0);ctx.closePath();
  ctx.fillStyle=faces[0];ctx.fill();
  if(edge){ctx.lineWidth=.55;ctx.strokeStyle=edge;ctx.stroke()}
  ctx.beginPath();ctx.moveTo(x1,bottom);ctx.lineTo(x2,Y+S*(p-base));ctx.lineTo(x2,y2);ctx.lineTo(x1,y1);ctx.closePath();
  ctx.fillStyle=faces[1];ctx.fill();
  if(edge)ctx.stroke();
  ctx.beginPath();ctx.moveTo(x3,Y+S*((x*sa+y*ca)*se-top));ctx.lineTo(x2,y2);ctx.lineTo(x1,y1);ctx.lineTo(x0,y0);ctx.closePath();
  ctx.fillStyle=faces[2];ctx.fill();
  if(edge){ctx.lineWidth=.62;ctx.stroke()}
 }
 function shade(x,y,w,d,alpha=.66,z=.004){
  const p=pt(x,y,z),a=ctx.createRadialGradient(0,0,0,0,0,1);
  a.addColorStop(0,'rgba(0,4,14,'+alpha+')');a.addColorStop(.7,'rgba(0,5,16,'+(alpha*.47)+')');a.addColorStop(1,'rgba(0,0,0,0)');
  ctx.save();ctx.transform(ca*S*w,sa*se*S*w,-sa*S*d,ca*se*S*d,...p);ctx.fillStyle=a;ctx.fillRect(-1,-1,2,2);ctx.restore()
 }
 function fit(a,e,w,d,h,drop=0){
  sa=sin(a);ca=cos(a);se=sin(e);ce=cos(e);
  S=min((W-26)/(w*ca+d*sa),(H-21)/((w*sa+d*ca)*se+(h+drop)*ce));
  X=W*.5;Y=H*.51+S*(h-drop)*ce*.49
 }
 function circle(x,y,z,r,c,w=1,fill=null){
  const p=pt(x,y,z);ctx.beginPath();ctx.ellipse(...p,r*S,r*se*S,0,0,turn);
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(c){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
 }
 function callout(text,x,y,z,dir,color){
  const p=pt(x,y,z);ctx.save();ctx.font='500 '+(W<410?10:11)+'px Inter, "Microsoft YaHei", sans-serif';
  const m=ctx.measureText(text).width+16,edge=clamp(p[0]+dir*49,dir>0?6:6+m,dir>0?W-6-m:W-6),ey=clamp(p[1]-24,40,H-22);
  path([p,[mix(p[0],edge,.5),ey],[edge,ey]],null,color+'aa',.8,false);
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(...p,2.2,0,turn);ctx.fill();
  const left=edge-(dir<0?m:0);ctx.beginPath();ctx.roundRect(left,ey-10,m,20,4);ctx.fillStyle='#081523ee';ctx.fill();
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(text,left+m*.5,ey+.5);ctx.restore()
 }
 const chairX=()=>mix(-.63,1.53,chair);
 const inLane=()=>chairX()+.365>1.09;
 const drawMax=()=>inLane() ? .27 : 1;
 let gridPath,gridColor;
 function grid(){
  if(!gridPath){
   gridColor=ctx.createRadialGradient(W/2,H/2,0,W/2,H/2,W*.59);
   gridColor.addColorStop(0,'#88c9ff26');gridColor.addColorStop(1,'#8ec3ff00');
   gridPath=new Path2D();
   const n=min(W,H)/13;
   for(let y=0;y<H;y+=n){gridPath.moveTo(0,y);gridPath.lineTo(W,y)}
   for(let x=W/2%n;x<W;x+=n){gridPath.moveTo(x,0);gridPath.lineTo(x,H)}
  }
  ctx.lineWidth=.5;ctx.strokeStyle=gridColor;ctx.stroke(gridPath)
 }

 function backdrop(){
  const z=2.58;
  box(-3.08,-2.17,0,6.16,.14,z,'#42536a');box(-3.08,-2.06,0,.15,4.13,z,'#506478');
  box(-3.09,-2.18,z,6.18,.16,.046,alloy);box(-3.11,-2.04,z,.18,4.15,.046,alloy);
  for(let i=0;i<15;i++)box(-2.94,-1.99+i*.12,.04,.09,.038,2.50,i%2?'#b49c86':'#c8b1a0');
  for(let i=0;i<4;i++)box(-2.94,-.15+i*.58,.08,.035,.55,2.4,'#465a70');
  box(-2.92,-.19,2.31,.045,2.29,.028,cold);line([-2.875,-.18,2.31],[-2.875,2.08,2.31],'#bbfaff',1.3);
  box(-2.47,-2.01,.66,4.77,.07,1.68,'#091c30');
  const a=pt(-.31,-1.93,2.32),b=pt(-.31,-1.93,.7);
  const gradient=ctx.createLinearGradient(...a,...b);
  gradient.addColorStop(0,'#5799bf');gradient.addColorStop(.48,'#d9dbe2');gradient.addColorStop(.68,'#ffb775');gradient.addColorStop(1,'#7e9bbd');
  const pano=[[-2.38,-1.9,.73],[2.2,-1.9,.73],[2.2,-1.9,2.25],[-2.38,-1.9,2.25]];
  poly(pano,gradient);ctx.save();ctx.clip();
  const sun=pt(1.5,-1.9,1.76);glow(...sun,S*.93,'#ffc88b');ctx.beginPath();ctx.arc(...sun,.26*S,0,turn);ctx.fillStyle='#fff8dd';ctx.fill();
  for(let k=0;k<3;k++){
   let last=[[-2.44,-1.9,.7]];for(let i=0;i<=36;i++){
    let x=-2.44+i*.13;last.push([x,-1.9,1.6-.17*k+.17*cos(x*3+k)+.11*cos(x*6.2-k)+.052*sin(147*i)])
   }last.push([2.3,-1.9,.7]);poly(last,['#718ba9','#56768e','#334d68'][k])
  }
  for(let j=0;j<20;j++){
   const x=j*.232-2.36,h=.9+.14*cos(j*1.2)+.25*abs(sin(j*4.2));
   poly([[x,-1.9,.72],[x+.18,-1.9,.72],[x+.18,-1.9,h],[x,-1.9,h]],j%2?'#28435b':'#33495c');
   for(let k=.82;k<h;k+=(quality==='still' ? .097 : .194))line([x+.02,-1.9,k],[x+.09,-1.9,k],k>.92?'#ffe6b5':'#80bad9',.75)
  }
  ctx.restore();
  for(let j=0;j<5;j++)box(-2.41+j*1.15,-1.89,.71,.036,.05,1.57,'#182b42');
  box(-2.44,-1.88,.69,4.71,.16,.045,'#90abbc');
  for(let i=0;i<4;i++)box(-2.42,-1.91,2.23-i*.059,4.66,.11,.024,'#c1ced6');
  for(let i=0;i<8;i++)box(2.37+i*.08,-2.01,.06,.033,.045,2.41,'#628399');
  box(.26,-1.95,2.41,1.02,.045,.035,hot);line([.26,-1.90,2.425],[1.28,-1.90,2.425],'#fff5ca',1.4);
  // Side shelving and wall print
  box(-2.91,.2,1.03,.051,1.23,1.02,'#172734');
  poly([[-2.85,.25,1.09],[-2.85,1.38,1.09],[-2.85,1.38,1.99],[-2.85,.25,1.99]],'#c4deeb');
  poly([[-2.84,.25,1.09],[-2.84,1.38,1.09],[-2.84,.89,1.71],[-2.84,.67,1.5]],'#385973');
  poly([[-2.83,.65,1.09],[-2.83,1.38,1.09],[-2.83,1.2,1.49]],'#ec7950');
  for(let j=0;j<3;j++)box(-2.88,-1.64,.7+j*.64,.38,1.16,.05,'#ad8f79');
  for(let i=0;i<8;i++)box(-2.77,-1.58+i*.082,.75,.23,.074,.25+.2*abs(cos(i)),[alloy,hot,'#324457','#89bccc'][i%4]);
 }
 function plant(x,y,z,s){
  shade(x,y,s*.6,s*.56,.63,z+.004);box(x-s*.27,y-s*.27,z,s*.54,s*.54,s*.56,alloy);
  box(x-s*.22,y-s*.22,z+s*.56,s*.44,s*.44,.015,'#212e36');
  for(let j=0;j<16;j+=(quality==='still'?1:2)){
   const a=turn*j/16,X=s*.50*sin(a),Y=s*.50*cos(a),h=z+s*(.95+.61*abs(cos(j*6.87)));
   const p=[x,y,z+.55*s],tip=[x+X,y+Y,h];
   poly([p,[x+.6*X-.11*s,y+.7*Y,h-.32*s],tip,[x+.79*X+.09*s,y+.8*Y,h-.17*s]],['#44877d','#4eb8a1','#276159','#519a8b'][j%4]);
   if(quality!=='drag')line(p,tip,'#b9e9b5a3',.45)
  }
 }
 function furniture(){
  // Reading nook and book covers
  shade(-2.18,.89,1.02,1.37);
  for(const v of [.15,1.57])for(const x of [-2.62,-1.95])box(x,v,.01,.07,.07,.16,'#273449');
  box(-2.77,-.02,.16,1.04,1.86,.24,'#253e5d');
  box(-2.78,.04,.38,.21,1.74,.46,'#5d7d94');
  for(let v=0;v<2;v++)box(-2.52,.07+v*.84,.39,.80,.815,.138,'#96b4c0');
  for(let v of [-.03,1.68])box(-2.75,v,.34,1.03,.15,.27,'#516e87');
  box(-2.50,1.23,.52,.28,.36,.27,hot);
  plant(-2.38,-1.47,.006,.6);
  // Low bench on the room's right
  shade(2.54,-1.35,.65,.77);box(2.36,-1.81,.01,.54,.79,.63,'#55738d');
  box(2.31,-1.87,.64,.64,.91,.06,'#becfda');plant(2.67,-1.5,.705,.38)
 }
 function chairModel(x){
  shade(x,-.44,.63,.58);
  for(let i=0;i<5;i++){
   let dx=.39*cos(turn*i/5),dy=.39*sin(turn*i/5);
   line([x,-.44,.145],[x+dx,-.44+dy,.07],carbon,2.7);
   circle(x+dx,-.44+dy,.055,.057,carbon,1.2,'#122536')
  }
  box(x-.067,-.51,.10,.13,.13,.395,'#697e92');
  box(x-.366,-.82,.46,.73,.73,.111,'#233d53');box(x-.35,-.82,.565,.70,.69,.076,'#ef8656');
  for(const a of [-.37,.32]){
   box(x+a,-.49,.55,.046,.05,.20,carbon);box(x+a-.01,-.71,.74,.075,.42,.054,'#516782')
  }
  box(x-.36,-.15,.58,.72,.12,.64,'#2b4355');box(x-.325,-.024,.64,.65,.03,.51,'#e47746');
  for(let i=1;i<7;i++)line([x-.28,.01,.65+.069*i],[x+.28,.01,.65+.069*i],'#fbac7a',.75);
  box(x-.05,.025,.47,.10,.06,.59,'#375066')
 }
 function desk(extension){
  const top=.87+offset*.51;
  shade(.61,-1.57,2.08,.88,.77);
  for(let x of [-.85,1.99]){
   box(x,-1.91,0,.084,.81,.06,carbon);box(x,-1.90,.07,.09,.08,.82,'#89aaba');
   box(x,-1.25,.07,.09,.085,.82,'#89aaba');box(x,-1.92,.79,.086,.82,.09,'#677888')
  }
  box(.99,-1.96,.44,.057,.83,.44,'#42546b');box(1.96,-1.96,.44,.052,.83,.44,'#42546b');
  box(1.04,-1.96,.44,.92,.84,.04,'#35495b');
  const face=-1.06+extension*.74;
  box(1.095,face-.84,.505,.82,.802,.05,'#526178');
  for(let u of [1.092,1.857])box(u,face-.84,.55,.058,.82,.19,'#9b775a');
  box(1.138,face-.62,.557,.38,.5,.043,'#f9e8ca');
  box(1.09,face-.057,.5,.83,.06,.287,hot);
  box(1.31,face,.642,.37,.036,.034,'#172231');
  box(-.98,-2.02,top,3.15,.982,.093,'#ebca9e');
  box(-.958,-1.045,top,.38,.022,.095,'#fe9354');
  const z=top+.1, z1=z+offset*.39;
  if(!swap){
   shade(.69,-1.66,.68,.35,.38,z);box(.20,-1.86,z,.73,.36,.038,carbon);box(.51,-1.77,z,.092,.07,.33,'#51687d');
   box(-.30,-1.75,z1+.236,1.69,.072,.818,'#0b1c31');
   const screen=pt(.56,-1.66,z1+.946),bt=pt(.56,-1.66,z1+.33);
   const grad=ctx.createLinearGradient(...screen,...bt);grad.addColorStop(0,'#1d3b58');grad.addColorStop(1,'#0c192d');
   poly([[-.256,-1.67,z1+.28],[1.34,-1.67,z1+.28],[1.34,-1.67,z1+1.01],[-.256,-1.67,z1+1.01]],grad);
   for(let j=0;j<8;j+=(quality==='still'?1:2)){
    const vv=z1+.32+j*.086;
    line([-.23,-1.66,vv],[.047,-1.66,vv],j%4===3?hot:'#95c0e6',.72);
    const wave=(s)=>z1+.57+.15*sin(s*3+j*.42)+.026*j;
    for(let i=0;i<12;i++){
     let t=.17+i*.091;
     line([t,-1.66,wave(t)],[t+.091,-1.66,wave(t+.091)],j===0?hot:'#87def4b2',.72)
    }
   }
   box(.07,-1.43,z,.89,.278,.04,'#526278');
   for(let j=0;j<3;j++)line([.11,-1.38+j*.08,z+.046],[.88,-1.38+j*.08,z+.046],'#a6c9d5',1);
   box(1.12,-1.36,z,.13,.21,.06,carbon);
  }else{
   const a=(x,y)=>[x,y,z1+.04-(y+1.13)*.78];
   poly([a(-.37,-1.87),a(1.28,-1.87),a(1.28,-1.15),a(-.37,-1.15)],'#1c4f78',alloy,2);
   for(let i=0;i<6;i++)line(a(-.30+i*.18,-1.80),a(-.30+i*.18,-1.22),cold,.6);
   for(let i=0;i<4;i++)line(a(-.30,-1.80+i*.17),a(1.18,-1.80+i*.17),cold,.6);
   line(a(-.30,-1.30),a(1.14,-1.73),hot,2.7)
  }
  plant(1.88,-1.72,z,.33);
  box(-.85,-1.82,z,.20,.25,.34,carbon);
  line([-.73,-1.75,z+.28],[-.55,-1.57,z+.93],alloy,2);
  line([-.55,-1.57,z+.93],[-.38,-1.37,z+.73],alloy,2);
  box(-.47,-1.49,z+.68,.21,.22,.115,'#ed8550');glow(...pt(-.37,-1.36,z+.675),.29*S,'#ffaf63')
 }


 function room(){
  const plan=phase===0,active=phase===3;
  const z=plan?.13:2.58;
  fit(view[phase],plan?1.10:active?.644:.538,6.23,4.37,z,.29);
  // Cutaway section, recessed light strip and a dashed 50 cm planning grid.
  shade(.23,.18,4.42,3.04,.72,-.31);
  box(-3.05,-2.10,-.29,6.1,4.2,.14,'#122638','#385574');
  box(-3.03,-2.08,-.15,6.06,4.16,.031,cold,'#9fefff60');
  box(-3.08,-2.12,-.12,6.16,4.24,.12,plan?'#173653':'#576779','#adc3d788');
  for(let j=0;j<13;j++){
   const u=-3+j*.5;
   line([u,-2.05,.004],[u,2.05,.004],plan?'#86ebff36':'#d2dce52d',.7)
  }
  for(let j=0;j<10;j++){
   let v=-2+j*.445;line([-3,v,.007],[3,v,.007],plan?'#83dfff36':'#d0e1f82d',.7)
  }
  const chairPos=chairX(),blocked=inLane(),color=blocked?hot:cold;
  if(plan){
   box(-3,-2.08,.001,6,.11,.13,'#a2c9d9');box(-3,-2,.001,.1,4.08,.13,'#a2c9d9');
   box(2.91,-2,.001,.09,4.08,.13,'#a2c9d9');
   for(const [x,w] of [[-3,3.99],[2.01,.99]])box(x,1.995,.001,w,.09,.13,'#a2c9d9');
   quad(-2.77,-.03,.005,1.05,1.87,'#416983',cold,1);
   quad(-2.7,.1,.01,.19,1.55,'#11293b',cold,.54);
   for(const v of [.11,.94])quad(-2.44,v,.01,.63,.73,'#2c4b69',cold,.55);
   quad(-.98,-1.965,.01,3.15,.935,'#2b4c67',cold,1.2);
   quad(1.09,-1.88,.012,.83,.82,hot+'36',hot,.85);
   quad(.07,-1.43,.012,.89,.27,'#152b44','#b9e6ef',.64);
   quad(-.30,-1.75,.012,1.69,.084,'#4a81a1',cold,.7);
   quad(2.31,-1.87,.012,.64,.91,'#416983',cold,.8);
   for(const [x,y,r] of [[-2.28,-1.43,.36],[2.6,-1.41,.20],[1.91,-1.58,.13]])circle(x,y,.024,r,cold,1,'#346e83');
   for(let i=0;i<3;i++){
    const k=i*.135;line([1.25,1.76-k,.036],[1.5,1.59-k,.036],cold,1.2);line([1.75,1.76-k,.036],[1.5,1.59-k,.036],cold,1.2)
   }
   for(let j=0;j<=60;j++){
    let x=-3+j*.1;line([x,-2.36,.01],[x,-2.36-(j%10?.06:.16),.01],'#9acddd77',.74)
   }
   for(let j=0;j<=40;j++){
    let y=-2+j*.1;line([-3.28,y,.01],[-3.28-(j%10?.06:.16),y,.01],'#9acddd77',.74)
   }
  }else{
   backdrop();
   // Cast light through the window onto the floor.
   ctx.save();quad(-2.9,-2.015,0,5.87,4.067,'#00000000');ctx.clip();
   for(let j=0;j<4;j++){
    const x=-2.58+j*1.22;
    poly([[x,-.85,0],[x+1.01,-.85,0],[x+.24,2.2,0],[x-.77,2.2,0]],'#ffbf832a')
   }
   ctx.restore();
   quad(-1.46,-.95,.005,3.86,2.02,'#223f59','#8caabc',1);
   quad(-1.38,-.87,.007,3.70,1.86,null,'#7291a7',.8);
   if(quality!=='drag')for(let j=0;j<35;j+=(quality==='still'?1:2))line([-1.34+j*.10,-.83,.01],[-1.34+j*.10,.96,.01],'#8baabe25',.48);
   furniture();
  }
  if(plan||active){
   // A fixed approach corridor. The collision condition compares the actual horizontal spans.
   ctx.setLineDash([4,3]);quad(1.09,-1.055,.024,.83,3.08,color+'24',color,1);
   ctx.setLineDash([]);quad(1.09,-1.05,.028,.83,.74,hot+'28',hot,1.14);
   if(plan){
    line([1.5,1.32,.04],[1.5,blocked?-.03:-.65,.04],color,1.5);
    circle(1.50,blocked?-.03:-.65,.04,.12,color,1.2,color+'22')
   }else{
    for(let i=0;i<5;i++){
     const y=.3+i*.33;
     line([1.40,y,.038],[1.50,y-.08,.038],color,1.3);line([1.6,y,.038],[1.50,y-.08,.038],color,1.3)
    }
   }
  }
  if(plan){
   circle(chairPos,-.42,.04,.52,hot,1,hot+'19');quad(chairPos-.365,-.82,.055,.73,.79,'#d0653a',hot,1.3);
   quad(chairPos-.325,-.78,.06,.65,.56,'#774332','#ffbf88',.9);
   callout(langText('Chair','座椅'),chairPos,-.29,.07,-1,hot);
   callout(langText('Approach','通道'),1.5,1.17,.04,1,color);
   if(W>380)callout(langText('Desk','书桌'),-.39,-1.46,.05,-1,cold)
  }else{
   desk(active?min(drawMax(),pull):0);chairModel(chairPos);
   if(phase===1){
    if(parts){
     for(const x of [-.81,2.0])line([x,-1.08,.875],[x,-1.08,.875+offset*.51],hot,1.3);
     callout(langText('Top','桌面'),2.12,-1.31,.98+offset*.51,1,cold)
    }
    callout(swap?langText('Drafting board','制图板'):langText('Display','显示器'),1.09,-1.72,1.57+.90*offset,1,cold)
   }else{
    const handleY=-1.03+min(drawMax(),pull)*.74;
    callout(blocked&&pull>=drawMax()?langText('Contact','接触'):langText('Drawer','抽屉'),1.9,handleY,.71,1,color);
    if(blocked&&pull>=drawMax())glow(...pt(1.9,handleY,.68),S*.26,hot)
   }
  }
 }
 // Terrain sampled in world coordinates with a river corridor and a road across it.
 const river=y=>.70*sin(1.39*y+.53)+.18*cos(2.64*y-1.1)-.16;
 const bumps=(x,y)=>.49*sin(2.05*x+y*2.1)+.32*sin(4.35*x-.82*y)+.16*sin(7.7*y+x*3.6)+.099*cos(11.2*x-7.3*y)+.047*sin(x*23+y*21);
 const height=(x,y)=>{
  const d=abs(x-river(y));
  const ridge=1.3*Math.exp(-((x+1.86)**2+(y+1.15)**2)*.74)+.95*Math.exp(-((x-2.23)**2+(y+1.34)**2)*1.33)+.42*Math.exp(-((x+1.73)**2+(y-1.46)**2)*1.37);
  let h=clamp((d-.2)/.70)*(.32+ridge+.38*bumps(x,y))-.035;
  const road=clamp((abs(y-.24)-.14)/.32);
  return d<.83?h*road:mix(.41,max(.04,h),road)
 };
 const levels=new Map(),lights=[],treeLine=[];
 const rocks=['#278cb0','#91b5ae','#498483','#637980','#798591','#d0e3ea'];
 // Share one palette across detail levels and reuse static tree positions.
 function forest(){
  if(treeLine.length)return;
  for(let k=0;k<264;k++){
   const x=2.91*sin(2.19*k),y=2.016*cos(k*53.05),z=height(x,y);
   if(abs(y-.24)<.27||z<.125||z>.655||abs(x)<.5)continue;
   const h=.067+.16*abs(cos(k*2.17)),stem=[x,y,z];
   const left=[x-.042,y,z],tip=[x,y,z+h];
   treeLine.push({stem,h,dark:[left,[x+.042,y,z],tip],light:[left,stem,tip],color:k%2?'#15394a':'#103144'})
  }
 }
 // Heights and normals do not depend on the camera or hour. Build once,
 // then project each vertex just once per frame even where six faces meet.
 function terrain(nx,ny){
  const dx=6/(nx-1),dy=4.24/(ny-1),rows=[],faces=[];
  function facet(a,b,c){
   const dzdx=(b[2]-a[2])/(b[0]-a[0]),dzdy=(c[2]-a[2])/(c[1]-a[1]);
   const h=(a[2]+b[2]+c[2])/3;
   const base=h<.012?0:h<.08?1:h<.47?2:h<.75?3:h<1.12?4:5;
   const m=1/sqrt(1+dzdx*dzdx+dzdy*dzdy);
   faces.push({a,b,c,h,base,nx:-dzdx*m,ny:-dzdy*m,nz:m})
  }
  for(let j=0;j<ny;j++){
   const y=-2.12+j*dy,row=[];rows.push(row);
   for(let i=0;i<nx;i++){
    const x=-3+i*dx;
    row.push([x,y,height(x,y),0,0]);
    if(j&&i){
     const a=rows[j-1][i-1],b=rows[j-1][i],c=row[i-1],d=row[i];
     facet(a,b,c);facet(d,c,b)
    }
   }
  }
  return {nx,ny,rows,faces,dy}
 }
 function land(){
  fit(view[2],.53,6.22,4.45,1.78,.51);
  // Bound the cache to one mesh per quality and viewport class. The camera,
  // river, bridge and sample coordinates stay in world space at all levels.
  const small=W<445;
  const nx=quality==='still'?(small?43:53):quality==='auto'?(small?29:33):(small?21:25);
  const ny=quality==='still'?(small?31:37):quality==='auto'?(small?21:23):(small?15:17);
  if(!levels.has(nx))levels.set(nx,terrain(nx,ny));
  const {rows,faces,dy}=levels.get(nx);
  for(const row of rows)for(const v of row){
   v[3]=X+S*(v[0]*ca-v[1]*sa);v[4]=Y+S*((v[0]*sa+v[1]*ca)*se-v[2]*ce)
  }
  const a=(day-.5)*2.4;
  const sun=[.52*sin(a*1.8),-.88*cos(a*.72),.22+.69*cos(a*1.5)];
  const warm=abs(day-.5)*2,glint=pt(1.77*sin(a*1.5),-2.1,1.05+sun[2]*.7);
  glow(...glint,S*1.6,'#eba278');
  shade(.35,.42,4.45,2.94,.84,-.6);
  box(-3.03,-2.15,-.57,6.06,4.3,.12,'#23455e',cold+'7f');
  box(-3.015,-2.135,-.47,6.03,4.27,.05,'#82ccd9',cold);
  function cliff(a,b,col){
   const [x,y,h]=a,[x1,y1,h1]=b;
   poly([[x,y,-.42],[x1,y1,-.42],b,a],col,col,.7);
   line([x,y,h*.42-.11],[x1,y1,h1*.42-.11],'#7c94a350',.84)
  }
  for(let i=0;i<nx-1;i++)cliff(rows[ny-1][i],rows[ny-1][i+1],'#21374a');
  for(let j=0;j<ny-1;j++)cliff(rows[j][nx-1],rows[j+1][nx-1],'#172b40');
  const warmth=warm>.1?round(14*warm):0;
  let lastColor=null;
  function face(f){
   const {a,b,c,h,base}=f;
   let color;
   if(mesh)color=h<.01?'#336780':'#173453';
   else{
    const d=sun[0]*f.nx+sun[1]*f.ny+sun[2]*f.nz;
    const level=round(19*(h<.02?1.04:.74+.59*d));
    const heat=h>.02&&d>.02?warmth:0;
    const key=((base*40+level+4)*16)+heat;
    color=lights[key];
    if(!color){
     color=tint(rocks[base],level/19);
     if(heat){
      const shift=heat/14*max(0,(level/19-.74)/.59);
      color='rgb('+[1,3,5].map((i,k)=>round(parseInt(color.slice(i,i+2),16)*(1+shift*[1.58,.30,-.22][k]))).join(',')+')'
     }
     lights[key]=color
    }
   }
   ctx.beginPath();ctx.moveTo(a[3],a[4]);ctx.lineTo(b[3],b[4]);ctx.lineTo(c[3],c[4]);ctx.closePath();
   if(color!==lastColor){
    ctx.fillStyle=color;if(!mesh)ctx.strokeStyle=color;
    lastColor=color
   }
   ctx.fill();ctx.stroke();
  }
  let index=0;
  if(mesh)ctx.strokeStyle='#86def878';
  for(let j=0;j<ny-1;j++){
   const y=-2.12+j*dy;
   ctx.lineWidth=mesh?.46:.72;
   for(let i=0;i<nx-1;i++){
    face(faces[index++]);face(faces[index++])
   }
   if(mesh)continue;
   lastColor=null;
   const x=river(y),u=x+.12*sin(j*53.85),l=.037+.024*cos(j*32.7);
   line([u-l,y,-.013],[u+l,y,-.01],cold+'96',.93);
   if(j%3===0)line([x-.10,y,-.01],[x+.05,y+.025,-.01],'#efffff86',.75)
  }
  // Small conifers at deterministic positions. Keep the road and the river clear.
  if(!mesh){
   forest();
   for(let k=0;k<treeLine.length;k+=(quality==='drag'?2:1)){
    const {stem,h,dark,light,color}=treeLine[k];
    if(quality!=='drag')line(stem,[stem[0]+sun[0]*h,stem[1]-sun[1]*h,stem[2]+.01],'#06112069',1.3);
    poly(dark,color);poly(light,'#378574')
   }
  }
  for(let x of [-.25,.46,1.07])box(x,.17,-.024,.063,.15,.448,'#bad3d6');
  box(-3,.1,.42,6,.28,.053,'#3b4659');
  for(const y of [.106,.373])line([-3,y,.48],[3,y,.48],hot,1.85);
  for(let x=-2.99;x<2.95;x+=.25)line([x,.24,.48],[x+.105,.24,.48],'#e4fbff',.8);
  box(.85,.265,.484,.22,.088,.057,hot,'#ffbd8c');
  box(.891,.268,.541,.102,.078,.031,'#173f54');
  callout(langText('Bridge','桥梁'),.94,.27,.582,1,hot);
  callout(langText('Ridgeline','山脊'),-1.83,-1.13,height(-1.83,-1.13),-1,cold);
 }

 function draw(){
  if(dead)return;
  if(W<2||H<2)return;
  const ratio=quality==='still'?min(2.5,max(1.6,devicePixelRatio||1)):
   quality==='drag'?1:min(W<445?1.4:1.25,devicePixelRatio||1);
  if(C.width!==round(W*ratio)||C.height!==round(H*ratio)){
   C.width=round(W*ratio);C.height=round(H*ratio);gridPath=null
  }
  ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,W,H);
  ctx.lineJoin='round';ctx.lineCap='round';
  grid();if(phase===2)land();else room();
  const blocked=inLane(),warn=blocked&&(phase===0||phase===3);
  if(ui.dataset.risk!==(warn?'yes':'no'))ui.dataset.risk=warn?'yes':'no';
  const label=[
   blocked?langText('Approach obstructed','通道受阻'):langText('Approach clear','通道畅通'),
   swap?langText('Drafting desk','制图桌'):langText('Workstation','电脑工作台'),
   mesh?langText('Terrain mesh','地形网格'):langText('River valley','河谷地貌'),
   blocked?langText('Chair in the way','椅子挡住抽屉'):langText('Drawer path clear','抽屉前方无障碍')
  ][phase];
  if(note.textContent!==label)note.textContent=label;
  const p=bar.querySelector('output');
  if(p){
   const value=phase===3?round(100*min(pull,drawMax()))+'%':round(day*12+6)+':00';
   if(p.textContent!==value)p.textContent=value
  }
  if(guided)syncPanel()
 }
 // The page owns the timeline. A manual edit takes precedence over this
 // demonstration and persists when the reader leaves and revisits the room.
 const home=[.34,.57,.48,.62],fixedView=[false,false,false,false];
 let seatFixed=false,drawerFixed=false,partsFixed=false,dayFixed=false;
 let guided=false,lastProgress=-1;
 function resume(){
  lastProgress=-1;fixedView[phase]=false;
  if(phase===0||phase===3)seatFixed=false;
  if(phase===1)partsFixed=false;
  if(phase===2)dayFixed=false;
  if(phase===3)drawerFixed=false
 }
 function showProgress(progress){
  if(dead||!Number.isFinite(progress))return;
  const p=clamp(progress);
  if(lastProgress===p)return;
  lastProgress=p;guided=true;
  const smooth=(start,end)=>{
   const t=clamp((p-start)/(end-start));return t*t*(3-2*t)
  };
  const windowed=(a,b,c,d)=>smooth(a,b)-smooth(c,d);
  const arc=(1-cos(turn*p))*.5;
  let changed=false;
  if(!fixedView[phase]){
   const a=home[phase]+[.095,-.215,.34,-.24][phase]*arc+[.046,.085,-.18,.05][phase]*sin(turn*p);
   if(abs(a-view[phase])>.0005||p===0||p===1){view[phase]=a;changed=true}
  }
  if(phase===0&&!seatFixed){
   slide=chair=.13+.87*windowed(.025,.37,.54,.895);
   changed=true
  }
  if(phase===1&&!partsFixed){
   offset=windowed(.05,.42,.55,.945);
   parts=offset>.18;
   changed=true
  }
  if(phase===2&&!dayFixed){
   const newDay=.18+.735*arc;
   if(abs(day-newDay)>.001||!p||p===1){day=newDay;changed=true}
  }
  if(phase===3&&!drawerFixed){
   if(!seatFixed)slide=chair=.13+.87*windowed(.02,.21,.44,.62);
   // Try the handle, return it before moving the chair, then pull fully.
   const reach=seatFixed?windowed(.03,.44,.64,.97):
    .27*windowed(.2,.31,.37,.46)+windowed(.595,.775,.872,.995);
   pull=min(drawMax(),reach);changed=true
  }
  if(changed)invalidate()
 }
 function syncPanel(){
  const input=bar.querySelector('input');
  if(input){
   const n=round(100*(phase===0?chair:phase===2?day:min(pull,drawMax())));
   if(+input.value!==n){input.value=n;input.style.setProperty('--p',n+'%')}
  }
  const move=bar.querySelector('[data-name=move]');
  if(move){
   const blocked=slide>.627;
   const caption=phase===0?
    (blocked?langText('Clear route','让出通道'):langText('Block route','挡住通道')):
    (blocked?langText('Move aside','移开椅子'):langText('Block drawer','挡住抽屉'));
   if(move.textContent!==caption)move.textContent=caption
  }
  const explode=bar.querySelector('[data-name=parts]');
  if(explode&&explode.getAttribute('aria-pressed')!==String(parts))explode.setAttribute('aria-pressed',String(parts))
 }
 function manualPosition(){
  if(phase===0)seatFixed=true;
  if(phase===2)dayFixed=true;
  if(phase===3)seatFixed=drawerFixed=true
 }
 bar.onpointerdown=e=>{
  if(e.target.matches('input,[data-name="move"]'))manualPosition();
  if(e.target.matches('[data-name="parts"]'))partsFixed=true
 };
 function tick(){
  const damp=(n,target)=>screen.matches||abs(n-target)<.003?target:mix(n,target,.26);
  chair=damp(chair,slide);
  const target=phase===1?(guided&&!partsFixed?offset:parts?1:0):0;
  offset=damp(offset,target);
  draw();
  if(chair!==slide||offset!==target)invalidate()
 }
 // The page can consume a queued draw in its own animation frame. Standalone
 // controls still coalesce pointer events, and hidden views retain only state.
 let enabled=true,pending=false;
 function invalidate(){
  if(dead)return;
  pending=true;
  if(enabled&&!req&&!(W<2||H<2))req=requestAnimationFrame(frame)
 }
 function frame(){
  req=0;
  if(!enabled||!pending||dead)return;
  pending=false;tick()
 }
 function flushFrame(){
  if(!req)return;
  cancelAnimationFrame(req);frame()
 }
 function setVisible(on){
  if(dead||enabled===on)return;
  enabled=on;
  if(!enabled){cancelAnimationFrame(req);req=0}
  else if(pending)invalidate()
 }
 let drag=null;
 C.onpointerdown=e=>{
  if(e.button!==0||drag)return;
  C.setPointerCapture(e.pointerId);drag={i:e.pointerId,x:e.clientX,a:view[phase]}
 };
 C.onpointermove=e=>{
  if(drag&&drag.i===e.pointerId&&W>=2){
   fixedView[phase]=true;
   const angle=clamp(drag.a+(e.clientX-drag.x)/W*1.89,.08,1.36);
   if(angle!==view[phase]){view[phase]=angle;invalidate()}
  }
 };
 C.onpointerup=C.onpointercancel=C.onlostpointercapture=()=>{drag=null};
 C.onkeydown=e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  e.preventDefault();fixedView[phase]=true;view[phase]=clamp(view[phase]+(e.key==='ArrowLeft'?-.10:.10),.08,1.36);invalidate()
 };
 const reset=$('.ss-recenter');
 reset.onclick=()=>{
  view[phase]=home[phase];fixedView[phase]=true;
  manualPosition();if(phase===1)partsFixed=true;
  if(phase===0||phase===3){slide=.13;pull=.80}
  if(phase===1){swap=false;parts=false}
  if(phase===2){day=.18;mesh=false}controls();invalidate()
 };
 function controls(){
  reset.title=langText('Reset this view','复位当前视图');
  reset.setAttribute('aria-label',reset.title);
  C.setAttribute('aria-label',[langText('Office plan','办公室平面图'),langText('Furnished office','办公室场景'),langText('River valley','河谷地形'),langText('Desk drawer and chair','书桌抽屉和椅子')][phase]+langText('. Drag or use arrow keys to rotate.','。拖动或按方向键旋转。'));
  C.title=langText('Drag to rotate','拖动旋转');
  function btn(k,t,pressed){return '<button type="button" data-name="'+k+'"'+(pressed===undefined?'':' aria-pressed="'+pressed+'"')+'>'+t+'</button>'}
  function range(t,v,out){
   const n=round(v*100);
   return '<label><span>'+t+'</span><input type="range" aria-label="'+t+'" min="0" max="100" value="'+n+'" style="--p:'+n+'%">'+(out?'<output aria-live="off"></output>':'')+'</label>'
  }
  if(phase===0)bar.innerHTML=range(langText('Chair position','座椅位置'),slide,false)+btn('move',slide>.627?langText('Clear route','让出通道'):langText('Block route','挡住通道'));
  if(phase===1)bar.innerHTML=btn('work',langText('Workstation','工作台'),!swap)+btn('draft',langText('Drafting','制图桌'),swap)+btn('parts',langText('Explode','拆解'),parts);
  if(phase===2)bar.innerHTML=range(langText('Sunlight','日照'),day,true)+btn('mesh',langText('Wireframe','网格'),mesh);
  if(phase===3)bar.innerHTML=range(langText('Drawer','抽屉行程'),pull,true)+btn('move',slide>.627?langText('Move aside','移开椅子'):langText('Block drawer','挡住抽屉'));
 }
 bar.oninput=e=>{
  if(e.target.tagName!=='INPUT')return;
  manualPosition();let n=+e.target.value;
  if(phase===0){
   slide=chair=n/100;
   bar.querySelector('button').textContent=slide>.627?langText('Clear route','让出通道'):langText('Block route','挡住通道')
  }
  if(phase===2)day=n/100;
  if(phase===3){pull=min(n/100,drawMax());n=round(pull*100);e.target.value=n}
  e.target.style.setProperty('--p',n+'%');invalidate()
 };
 bar.onclick=e=>{
  const b=e.target.closest('[data-name]');if(!b)return;
  const k=b.dataset.name;
  if(k==='move'){
   manualPosition();
   slide=slide>.627?.08:1;
   if(phase===3&&slide>.627)pull=min(pull,.27);
  }
  if(k==='mesh')mesh=!mesh;
  if(k==='parts'){partsFixed=true;parts=!parts}
  if(k==='work'||k==='draft')swap=k==='draft';
  const hadFocus=document.activeElement===b;controls();
  if(hadFocus)bar.querySelector('[data-name="'+k+'"]').focus({preventScroll:true});
  invalidate()
 };
 function set(i,leaving=false){
  const next=clamp(round(+i||0),0,3);
  if(leaving&&phase===3)seatFixed=drawerFixed=true;
  if(next!==phase){
   drag=null;lastProgress=-1;
   if(guided&&!seatFixed)chair=slide=.13;
   if(guided&&!partsFixed)parts=false;
   if(guided&&!drawerFixed)pull=.8;
   guided=false;offset=0
  }
  phase=next;
  if(phase===3&&slide>.627)pull=min(pull,.27);
  controls();invalidate()
 }
 function lang(){controls();invalidate()}
 const resize=new ResizeObserver(entries=>{
  const r=entries[0].contentRect;
  if(W===r.width&&H===r.height)return;
  W=r.width;H=r.height;gridPath=null;invalidate()
 });resize.observe(C);
 function destroy(){dead=true;resize.disconnect();cancelAnimationFrame(req);ui.remove()}
 set(0);
 return {set,lang,destroy,showProgress,resume,setQuality,setVisible,flushFrame}
};
})(window);
;
/* chapters.js */
(() => {
'use strict';
const $=(s,n=document)=>n.querySelector(s);
const text=(en,zh)=>document.documentElement.lang==='zh'?zh:en;
const records=window.SURVEY_DATA.references;
const sources=new Map(records.map(r=>[r.id,r]));
const link=(page,label,cls='')=>'<a class="'+cls+'" target="_blank" rel="noopener" href="downloads/paper.pdf#page='+page+'">'+label+' <span aria-hidden="true">↗</span></a>';
// Bibliography numbers refer to the PDF shipped with this edition.
function cites(str){
 return str.replace(/\[(\d+)\]/g,(s,id)=>{
  const r=sources.get(+id),label=(s+' '+r.title).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
  return '<a class="refno" title="'+label+'" aria-label="'+label+'" href="downloads/paper.pdf#page='+r.refPage+'" target="_blank" rel="noopener">'+s+'</a>';
 });
}
const trees=()=>{
 const t=text;
 return [
 {id:'objects',title:t('General objects <em>&amp; props</em>','通用物体<em>与道具</em>'),pages:'8–12',
 lead:t('Can you reshape a wheel arch without breaking the mesh or stretching the paint?','修改轮拱的形状后，网格还能保持连贯吗？车漆上的条纹会不会被拉伸？'),
 data:t('Objaverse [53] covers diverse shapes. PartNet-Mobility [252] adds part boundaries and joint motion.','Objaverse [53] 覆盖多种形状。PartNet-Mobility [252] 还标注了部件边界与关节运动。'),
 check:t('Inspect the wheel opening from another view. Then turn the wheel and check for contact with the body.','换个角度看轮拱是否完整，再转动车轮，检查它会不会与车身相交。'),
 studio:t('Inspect the supercar','拆解超跑'),topics:[
 [t('Geometry','几何生成'),8,t('Geometry generation','几何生成'),
 t('A single view hides the back of a wheel and the space behind a wing. What fills in those gaps depends on how a model learns shape.','单张图像看不到车轮背面，也看不清尾翼下方的空隙。模型如何学习形状，决定它怎样补全这些遮挡区域。'),
 t('Models can generate shape directly, decode a 3D latent as in TRELLIS.2 [253], or optimize renders against a 2D prior as in DreamFusion [180].','模型可以直接生成形状，也可以像 TRELLIS.2 [253] 那样解码三维潜变量，或像 DreamFusion [180] 那样借助二维先验优化渲染结果。'),
 t('Feed-forward models favor speed. Part-aware methods separate the wheel from the chassis. From Parts to Sim [131] groups parts into links and assigns joints.','前馈模型侧重重建速度。部件感知方法能把车轮与底盘分开。From Parts to Sim [131] 将部件组合为连杆并分配关节。'),[2,9]],
 [t('Topology','拓扑生成'),10,t('Topology generation','拓扑生成'),
 t('Two meshes can share the same silhouette but respond differently to an edit. Follow the edges around the wheel arch as the grid changes.','两张网格的轮廓可以相同，编辑时的表现却可能不同。切换网格时，沿轮拱观察边线如何延伸。'),
 t('Instant Meshes [104] takes an existing surface and rebuilds its edge flow. This is a separate retopology step.','Instant Meshes [104] 从已有表面出发，重新组织边线的走向，这就是独立的重拓扑步骤。'),
 t('MeshGPT [212] generates triangle meshes as sequences. QuadGPT [139] generates quads directly. Both must keep neighboring faces connected.','MeshGPT [212] 用序列生成三角网格，QuadGPT [139] 直接生成四边面。两者都要处理相邻面的连接关系。')],
 [t('UV & materials','UV 与材质'),11,t('Appearance generation','外观生成'),
 t('Unwrapping the body puts neighboring surface points on separate UV islands. A painted stripe should meet itself at the seam, even under new lighting.','车身展开后，曲面上相邻的点可能落在不同的 UV 岛。重新打光时，车漆条纹仍应在接缝处对齐。'),
 t('DirectUV [134] uses positions on the 3D surface to relate texels separated by a cut in the atlas.','DirectUV [134] 利用三维表面位置，把贴图中被切缝分开的纹素关联起来。'),
 t('MaterialMVP [90] estimates material properties across views. Separate maps let lighting change while the base color stays fixed.','MaterialMVP [90] 从多视图估计材质属性。把基础色与粗糙度等通道分开，换光时才能保留原有底色。')]
 ]},
 {id:'avatars',title:t('Characters <em>&amp; avatars</em>','角色<em>与化身</em>'),pages:'12–16',
 lead:t('What keeps a face recognizable and a sleeve attached when the character moves?','角色动起来时，怎样保持面部身份，让衣袖跟着手臂自然弯曲？'),
 data:t('Human-Mix [35] contains 38,088 characters. Only 7,824 include auxiliary bones for details such as moving skirts.','Human-Mix [35] 的 38,088 个角色中，只有 7,824 个带辅助骨骼，这类骨骼可以控制裙摆等细节。'),
 check:t('Hold the skeleton fixed and vary the weights. Then try an unseen pose and inspect the elbow for pinching or self-intersection.','固定骨架，只调整权重。再换一个训练中未见的姿态，检查肘部是否塌陷或自交。'),
 studio:t('Inspect the astronaut','拆解宇航员'),topics:[
 [t('Body priors','结构先验'),12,t('Structural priors for animation','可动画角色的结构先验'),
 t('A rig needs to know which points belong to the same elbow across bodies and poses. A shared template gives these points a consistent identity.','角色换体型或姿态后，绑定系统仍要知道哪些点属于同一个肘部。共享模板为这些点建立稳定的对应关系。'),
 t('SMPL [147] separates body shape from pose. SMPL-X [177] adds articulated hands and expressive faces.','SMPL [147] 将体型与姿态分开建模。SMPL-X [177] 进一步加入手部关节与面部表情。'),
 t('In a moving sequence, correspondence must also hold over time. Loose fabric can move independently of the body underneath.','进入连续动作后，表面对应还要跨帧保持一致。宽松衣物有自己的运动轨迹，可能偏离下方的人体表面。')],
 [t('Full body','全身生成'),12,t('Full-body geometry and appearance','全身几何与外观合成'),
 t('Watch the legs move through a stride, then follow the hem. A template transfers the pose, while the skirt needs a separate surface to flare away from the legs.','观察迈步时双腿的姿态，再看裙摆的变化。人体模板可以传递姿态，裙摆则需要独立表面，才能在迈步时向外展开。'),
 t('TADA! [132] displaces and textures a body mesh. LHM [189] reconstructs a deformable Gaussian avatar from one image.','TADA! [132] 在人体网格上生成几何位移与纹理。LHM [189] 从单张图像重建可变形的高斯化身。'),
 t('AvatarAnyone [160] separates the body, garments and hair in video. This makes each layer available for editing.','AvatarAnyone [160] 从视频中分离身体、服装和头发，使不同层可以单独编辑。'),[3,13]],
 [t('Head & face','头部与面部'),15,t('Head and face synthesis','头部与面部合成'),
 t('Follow the landmarks around the mouth as the expression changes. Move the light across the same face to separate changes in shape from changes in shading.','改变表情，观察嘴角周围的标记点。再让光源扫过同一张脸，分辨面部几何变化与明暗变化。'),
 t('FLAME [126] separates shape, pose and expression. GaussianAvatars [184] attaches Gaussians to its triangles so they follow facial motion.','FLAME [126] 分别控制形状、姿态与表情。GaussianAvatars [184] 把高斯绑定到模板三角面，使其跟随面部运动。'),
 t('TOPOS [260] maintains a fixed topology and UV layout. HRAvatar [296] also lets the user change the lighting.','TOPOS [260] 保留固定拓扑与 UV 布局。HRAvatar [296] 还支持对头部重新打光。'),[4,14]],
 [t('Rig & skin','绑定与蒙皮'),15,t('Automatic rigging and skinning','自动骨骼绑定与蒙皮'),
 t('The skeleton defines where a limb bends. Skin weights determine how far each vertex follows the upper arm and forearm.','骨架定义手臂绕哪里弯曲。蒙皮权重决定每个顶点在多大程度上跟随上臂与前臂运动。'),
 t('A template can pass on its rig. For an unfamiliar mesh, RigNet [267] predicts the joints, their hierarchy and skin weights.','模板可以直接传递骨架。面对陌生网格，RigNet [267] 会预测关节、层级关系与蒙皮权重。'),
 t('TailorRig [35] assigns regions to bone chains before refining weights. This helps a sleeve follow the arm even when it touches the torso.','TailorRig [35] 先为区域分配骨骼链，再细化权重，让靠近躯干的衣袖仍能跟随手臂。')]
 ]},
 {id:'scenes',title:t('Scenes <em>&amp; environments</em>','场景<em>与环境</em>'),pages:'16–20',
 lead:t('Can you reach the desk, pull the drawer open and find it in the same state when you return?','能走到桌前、拉开抽屉，并在离开又返回后看到它仍然开着吗？'),
 data:t('ScanNet [50] captures real interiors. 3D-FRONT [65] records furniture arrangements. ProcTHOR [54] generates controllable spaces.','ScanNet [50] 记录真实室内环境，3D-FRONT [65] 提供家具布局，ProcTHOR [54] 生成可控空间。'),
 check:t('Trace a route to the handle, test the drawer’s swept space, then revisit the room. Each step probes a different failure.','先检查走到把手前的路径，再检查抽屉拉出时扫过的空间，最后返回房间核对状态。'),
 studio:t('Inspect the outpost','拆解前哨站'),topics:[
 [t('Layout','布局生成'),17,t('Layout as the structural foundation','场景布局与空间关系'),
 t('A room can look well furnished and still leave no path to the desk. Move the chair to see how a single placement changes the route.','一间家具齐全的房间，也可能没有通往书桌的路。移动椅子，观察一件家具怎样改变通行空间。'),
 t('ATISS [175] models furniture as a set conditioned on a floor plan. Pose2Room [169] uses human motion to infer where furniture belongs.','ATISS [175] 在平面图条件下生成家具集合。Pose2Room [169] 从人的运动反推家具应在何处。'),
 t('PhyScene [276] accounts for physical interactions, including the space a person or agent needs to reach an object.','PhyScene [276] 将物理交互纳入布局，考虑人或智能体接近物体所需的空间。'),[5,17]],
 [t('Asset placement','资产落位'),18,t('Scene population and asset grounding','场景填充与资产落位'),
 t('A layout gives the chair a footprint. Replacing that placeholder with a particular model introduces a seat height, a backrest and new contact surfaces.','布局先给椅子预留一块区域。替换成具体模型后，座高、靠背与接触面都可能改变周围的可用空间。'),
 t('Open-Universe [2] retrieves assets and fits them to spatial constraints. Change the furniture and check the clearances again.','Open-Universe [2] 检索与空间约束相符的资产。替换家具后，需要重新检查周围间距。'),
 t('SceneCraft [98] generates Blender scripts. SceneCode [236] expresses a scene as editable parts and their relationships.','SceneCraft [98] 生成 Blender 脚本。SceneCode [236] 用程序描述场景中可编辑的部件及其关系。'),[5,17]],
 [t('Terrain & sky','地形与天空'),18,t('Terrain, skyboxes and large worlds','地形、天空盒与大尺度环境'),
 t('As the camera moves, nearby ridges shift against distant peaks. The terrain needs continuous geometry, while a sky map can supply distant light.','移动视点时，近处山脊相对远峰产生视差。地形需要连续的几何，远处的照明则可以来自天空贴图。'),
 t('Infinigen [191] builds terrain procedurally. CityDreamer [257] separates foreground buildings from the larger urban background.','Infinigen [191] 以程序生成地形。CityDreamer [257] 将前景建筑与大范围城市背景分开建模。'),
 t('Text2Light [42] produces HDR environment maps. LayerPano3D [273] adds depth layers to support parallax.','Text2Light [42] 生成高动态范围环境贴图。LayerPano3D [273] 加入多层深度，支持视点移动时的视差。'),[5,17]],
 [t('Interactive worlds','交互世界'),19,t('Playable and interactive worlds','可玩与可交互的世界模型'),
 t('Pull the drawer open, leave the room and return. Did it stay open? Can you close it again? This illustration keeps the drawer position in local memory.','拉开抽屉，离开房间，再返回书桌。抽屉是否仍然开着？它还能关上吗？演示用页面内存保存抽屉位置。'),
 t('SceneSmith [178] checks collisions and stability. A scene intended for simulation needs contact geometry that behaves consistently.','SceneSmith [178] 检查碰撞与稳定性。用于仿真的场景需要行为一致的接触几何。'),
 t('Atlas [179] stores appearance in a map. EverWorld [281] links actions to object states when selecting reference views.','Atlas [179] 在地图中保存外观。EverWorld [281] 在选择参考视图时，把交互动作与物体状态关联起来。'),[5,17]]
 ]}
 ];
};
const map={
 1:[2,'A taxonomy of production-ready 3D assets','面向生产的三维资产分类框架'],
 4:[10,'Single-image geometry generation','单图几何生成对比']
};
const dialog=$('#originalFigure');
function openFig(n){
 const [p,en,zh]=map[n],title=text('Fig. ','图 ')+n+'  ·  '+text(en,zh),img=$('img',dialog);
 $('#figTitle').textContent=img.alt=title;
 img.src='assets/chapters/figure'+n+'.jpg';
 const a=$('a',dialog);
 a.href='downloads/paper.pdf#page='+p;
 a.textContent=text('PDF page '+p,'PDF 第 '+p+' 页')+' ↗';
 const zoom=$('[data-zoom]',dialog);
 function size(flag){
  dialog.classList.toggle('zoom',flag);
  zoom.textContent=flag?text('Fit to window','适应窗口'):text('Zoom in','放大查看');
  zoom.setAttribute('aria-pressed',String(flag));
  $('.fig-scroll',dialog).scrollTo(0,0);
 }
 size(false);
 zoom.onclick=img.onclick=()=>size(!dialog.classList.contains('zoom'));
 $('[data-dismiss]',dialog).setAttribute('aria-label',text('Close','关闭'));
 dialog.showModal();
}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('[data-dismiss]',dialog).onclick=()=>dialog.close();
document.addEventListener('click',e=>{const b=e.target.closest('[data-figure]');if(b)openFig(+b.dataset.figure)});
const racers=[['TRELLIS.2',253],['SF3D',13],['InstantMesh',266],['TripoSG',130],['Rodin Gen 1.5',51],['Tripo V2.5',227],['Hunyuan3D 3.1',225],['Meshy 5',157]];

// The scroll position selects a topic. Its illustration has a separate, pausable clock.
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const book=['objects','avatars','scenes'].map((key,g)=>({
 root:$('#'+key),g,i:0,saved:[],sel:0,held:new Set(),paused:false,optIn:false,away:false,
 visible:false,phase:0,last:0,played:false,mode:'tabs',demo:null
}));
const auto=s=>!s.rest&&!s.paused&&!s.held.has(s.i)&&!s.away&&(!reduced.matches||s.optIn);
// Keep each short, silent extract seekable without reopening the feature film.
// Controls and saved positions use the original film's 24 fps timeline.
const clips=[],conserve=()=>navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||'');
const clipPath=i=>'assets/chapters/'+(i===1?'mesh':'unwrap')+'.mp4';
function clip(i){
 if(clips[i])return clips[i];
 const v=clips[i]=document.createElement('video');
 v.playsInline=v.muted=v.defaultMuted=v.disablePictureInPicture=true;
 v.preload='auto';v.poster='assets/edition/parallax'+i+'.webp';
 v.src=clipPath(i);
 return v
}
function releaseClips(){
 const s=book[0];
 if(s.visible||s.near)return;
 // Drop decoder surfaces after leaving Objects. The network cache can
 // retain the short files. Saved film times and manual control survive.
 for(const [i,v] of clips.entries()){
  if(!v)continue;
  v.pause();v.removeAttribute('src');v.load();
  if(!v.isConnected)clips[i]=null
 }
}
function prime(i){
 if(i&&!document.hidden&&!conserve()&&!reduced.matches)clip(i)
}
function gallery(container,s){
 const t=text;
 container.innerHTML='<div class="plate"><div class="plate-pics"><div class="pair"><div><span>'+t('Input','输入图')+'</span><img src="assets/chapters/input.jpg" alt="'+t('Reference photograph of the race car','赛车参考图')+'"></div><div class="race-out"><span></span><img></div></div><p></p></div><div class="plate-pager"><button data-dir="-1" aria-label="'+t('Previous panel','上一幅')+'">←</button><select aria-label="'+t('Method in figure','选择图中方法')+'">'+racers.map(([title],k)=>'<option value="'+k+'">'+(k+1)+' / '+racers.length+'　'+title+'</option>').join('')+'</select><button data-dir="1" aria-label="'+t('Next panel','下一幅')+'">→</button></div></div>';
 const list=$('select',container),out=$('.race-out',container),photo=$('img',out);
 function panel(k){
  const j=s.sel=(racers.length+k)%racers.length;s.elapsed=0;
  list.value=String(j);
  const [name,id]=racers[j];
  $('span',out).textContent=photo.alt=name;
  photo.src='assets/chapters/race'+j+'.jpg';
  if(!conserve()&&auto(s)){
   const next=new Image();next.decoding='async';next.fetchPriority='low';
   next.src='assets/chapters/race'+((j+1)%racers.length)+'.jpg';
   next.decode?.().catch(()=>{})
  }
  if(!reduced.matches&&photo.animate)photo.animate([{opacity:.5},{opacity:1}],{duration:270});
  $('.plate-pics p',container).innerHTML=cites(t('Compare the wheels and rear wing','对照车轮和尾翼的形状')+' ['+id+']');
 }
 panel(s.sel);
 list.onchange=()=>panel(+list.value);
 container.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>panel(+list.value+Number(b.dataset.dir)));
 s.demo={tick(dt,delta){
  s.elapsed+=dt+delta*2400;
  out.style.setProperty('--race',clamp(s.elapsed/2500));
  if(s.elapsed>=2500){s.elapsed=0;panel(s.sel+1)}
 },pause(){out.style.setProperty('--race',0)}};
 return '<button type="button" data-figure="4">'+t('Survey Fig. 4 · View full figure','原文图 4 · 查看完整插图')+' ↗</button>';
}
function scrub(parent,s){
 const t=text,i=s.i,mesh=i===1,lo=mesh?4.46:9,hi=mesh?8.92:15.92;
 const stops=mesh?[[4.46,t('Surface','曲面')],[5.96,t('Triangles','三角网')],[7.62,t('Quads','四边网')]]:[[9.85,t('Unwrap','展开')],[11.52,t('UV islands','UV 岛')],[12.6,t('PBR maps','材质通道')],[15.82,t('Paint','涂装')]];
 const origin=mesh?107/24:9;
 parent.innerHTML='<div class="chapter-shot"><div class="shot-marks">'+stops.map(([,tag])=>'<button>'+tag+'</button>').join('')+'</div><input aria-label="'+t('Scrub film detail','逐帧查看本段镜头')+'" type="range" step="0.01" min="'+lo+'" max="'+hi+'"></div>';
 const v=clip(i),input=$('input',parent),buttons=[...parent.querySelectorAll('button')];
 v.setAttribute('aria-label',t('Supercar film excerpt','超跑影片片段'));
 parent.firstElementChild.prepend(v);
 let pending=false,blocked=false,marked=-1,requested=0,queuedSeek=true;
 function reflect(time){
  s.saved[i]=time;input.value=time;
  const nearest=stops.reduce((best,[x],k)=>Math.abs(x-time)<Math.abs(stops[best][0]-time)?k:best,0);
  if(marked!==nearest){
   marked=nearest;buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===nearest)))
  }
 }
 function handleSeek(){
  requested=0;
  if(!queuedSeek||!v.readyState||v.seeking)return;
  queuedSeek=false;
  const pos=clamp(s.saved[i]-origin,0,v.duration-1/48);
  if(Math.abs(v.currentTime-pos)>.005)v.currentTime=pos
 }
 // Coalesce fast scrubs. Finish on the exact requested frame even if a
 // previous seek is still being decoded when the pointer is released.
 function seek(time){
  reflect(time);queuedSeek=true;
  if(!requested)requested=requestAnimationFrame(handleSeek)
 }
 input.oninput=()=>seek(+input.value);
 buttons.forEach((b,k)=>b.onclick=()=>seek(stops[k][0]));
 v.onloadedmetadata=v.onseeked=()=>{if(!requested&&queuedSeek)handleSeek()};
 reflect(s.saved[i]??(auto(s)?lo:stops[1][0]));
 handleSeek();
 const ahead=()=>{if(s.visible&&mesh)prime(2)};
 v.onloadeddata=ahead;
 if(v.readyState>=2)ahead();
 function play(){
  if(!pending&&!blocked&&v.paused&&!v.ended){
   pending=true;v.play().catch(err=>{blocked=err.name==='NotAllowedError'}).finally(()=>pending=false)
  }
 }
 v.onerror=()=>{s.rest=true;indicator(s)};
 if(v.error)v.load();
 s.demo={
  waiting(){
   // Some mobile browsers ignore preload until play() is requested.
   if(v.readyState<2&&!v.error)play();
   return requested||v.seeking||v.readyState<2||(!v.paused&&v.readyState<3&&!v.ended)
  },
  tick(dt,delta){
   const time=origin+v.currentTime;
   if(v.ended||time>=hi){seek(lo);return}
   if(blocked){seek(Math.min(hi,time+dt/1000));return}
   play();
   const rate=.84+Math.min(.58,delta*38);if(Math.abs(v.playbackRate-rate)>.1)v.playbackRate=rate;
   reflect(Math.max(lo,time))
  },
  pause(){v.pause()},
  restore(){
   if(v.hasAttribute('src'))return;
   queuedSeek=true;blocked=false;v.src=clipPath(i)
  },
  resume(){if(v.error)v.load();blocked=false;play()},
  destroy(){cancelAnimationFrame(requested);v.onloadedmetadata=v.onloadeddata=v.onseeked=v.onerror=null;v.pause()}
 };
 return '<span>'+t('Original film','原创短片')+'</span>';
}
function focusDemo(s){
 const {root,g,i}=s,t=text;
 clearTimeout(s.finish);
 if(!g)s.demo?.destroy?.();
 else s.demo?.setVisible?.(false);
 s.rest=false;s.elapsedActive=0;s.travel=0;s.grab=false;
 s.demo=null;s.boost=0;s.elapsed=0;s.phase=0;s.last=0;
 const demo=$('.branch-demo',root),face=$('.branch-face',root),stills=$('.branch-stills',root);
 const isFace=g===1&&i===2;
 demo.hidden=!g||isFace;face.hidden=!isFace;stills.hidden=g!==0;
 stills.replaceChildren();
 root.querySelectorAll('.revisit,.travel-status').forEach(e=>e.remove());
 if(i!==3)s.away=false;
 let tag;
 if(g){
  if(isFace){
   if(!s.face)s.face=window.createFaceLab(face);
   s.face.lang();s.demo=s.face
  }else{
   if(!s.lab)s.lab=(g===1?window.createAvatarLab:window.createSceneLab)(demo);
   s.lab.set(i);s.demo=s.lab
  }
  const labelDemo=g===1?[t('Joint chain','关节链'),t('Body & garment','人体与服装'),t('Expression & light','表情与光照'),t('Two-bone skinning','双骨骼蒙皮')][i]:[t('Route clearance','路径通行'),t('Furniture assembly','家具装配'),t('Procedural terrain','程序化地形'),t('Drawer clearance','抽屉间隙')][i];
  tag='<span>'+t('Demo · ','演示 · ')+labelDemo+'</span>';
 }else tag=i?scrub(stills,s):gallery(stills,s);
 $('.flow-caption',root).innerHTML=tag;
 const inspect=$('[data-inspect]',root);
 inspect.textContent=(!g&&!i?t('Inspect wheel assembly','查看轮组装配'):s.ch.studio)+' →';
 inspect.onclick=()=>document.dispatchEvent(new CustomEvent('survey-inspect',{detail:[
  [[3,3],[3,1],[3,1,true]],[[1,1],[1,2],[1,2],[1,3]],[[2,0],[2,1],[2,2],[2,3]]
 ][g][i]}));
 if(g===2&&i===3){
  const swap=document.createElement('button');swap.className='revisit';
  const area=$('.branch-window',root),status=document.createElement('span');
  status.className='travel-status';status.setAttribute('role','status');
  area.append(swap,status);
  const atDesk=()=>t('Leave the room','离开房间')+' ↗';
  const travel=out=>{
   s.away=out;
   if(out){
    s.lab.set(2,true);swap.textContent='↙ '+t('Return to desk','返回书桌');
    status.textContent=t('Outside the room','房间外');
   }else{
    s.lab.set(3);swap.textContent=atDesk();
    const position=$('.ss-panel input',demo).value;
    status.textContent=t('Drawer on return · ','返回时的抽屉行程 · ')+position+'%';
   }
   status.classList.add('shown');indicator(s);
   clearTimeout(s.fade);s.fade=setTimeout(()=>status.classList.remove('shown'),2600);
  };
  swap.textContent=atDesk();swap.onclick=()=>travel(!s.away);
  if(s.away)travel(true);
 }
 indicator(s);
 visibleDemo(s);
 const active=isFace?face:g?demo:stills;
 if(!reduced.matches&&active.animate)active.animate([{opacity:.42,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'});
}
function visibleDemo(s){
 const on=s.visible&&!document.hidden&&!inBackground;
 s.demo?.setVisible?.(on);
 if(!s.g&&on)s.demo?.restore?.();
 if(!s.g&&on&&s.i===0)prime(1);
 if(!s.g&&on&&s.i===1&&clips[1]?.readyState>=2)prime(2);
 if(s.g!==1)return;
 const warm=on&&s.i<2;
 if(warm&&!s.face){
  s.face=window.createFaceLab($('.branch-face',s.root));
  s.face.setVisible(false)
 }
 s.face?.prepare?.(warm)
}
function indicator(s){
 const b=$('.flow-play',s.root),running=auto(s);
 b.dataset.playing=running;b.disabled=s.away;
 b.title=s.away?text('Return to the desk to resume','回到书桌后可继续演示'):running?text('Pause demo','暂停演示'):text('Play demo','播放演示');
 b.setAttribute('aria-label',b.title);
 if(!running)s.demo?.pause?.();
 if(s.g)s.demo?.setQuality?.(s.grab?'drag':running?'auto':'still');
 s.last=0;
 wake()
}
function hold(s){if(!s.held.has(s.i)){s.held.add(s.i);indicator(s)}}
function create(s){
 const {root,g}=s,ch=s.ch;
 root.innerHTML='<div class="wrap"><div class="branch-run"><div class="branch-focus"><div class="branch-header"><div><a class="overline" target="_blank" rel="noopener" href="downloads/paper.pdf#page='+ch.pages.split('–')[0]+'"></a><h2 id="'+ch.id+'-title"></h2></div><p></p></div><div class="branch-deck"><div class="branch-nav" role="tablist" aria-labelledby="'+ch.id+'-title"></div><div class="branch-panel" id="'+ch.id+'-panel"><div class="branch-stage"><div class="branch-window"><div class="branch-demo" hidden></div><div class="branch-face" hidden></div><div class="branch-stills" hidden></div></div><div class="branch-label"><button class="flow-play" type="button"></button><div class="flow-caption"></div><button data-inspect></button></div></div><div class="branch-notes"></div></div></div></div></div><div class="branch-foot"></div></div>';
 s.rail=$('.branch-nav',root);s.stage=$('.branch-stage',root);s.wrap=$('.branch-run',root);
 s.deck=$('.branch-deck',root);s.focus=$('.branch-focus',root);s.notes=$('.branch-notes',root);s.viewport=$('.branch-window',root);
 s.rail.onkeydown=e=>{
  const max=s.ch.topics.length;
  const to={ArrowLeft:(s.i+max-1)%max,ArrowRight:(s.i+1)%max,End:max-1,Home:0}[e.key];
  if(to===undefined)return;
  e.preventDefault();jump(s,to);s.rail.children[to].focus({preventScroll:true})
 };
 $('.flow-play',root).onclick=()=>{
  if(auto(s))s.paused=true;
  else{s.paused=false;s.rest=false;s.elapsedActive=0;s.travel=0;const edited=s.held.delete(s.i);s.optIn=true;if(edited)s.demo?.resume?.()}
  indicator(s)
 };
 const take=e=>{
  if(e.target.closest('canvas,input,button,select'))hold(s);
 };
 s.viewport.addEventListener('pointerdown',e=>{
  if(e.target.closest('input,canvas')&&e.button===0){
   clearTimeout(s.finish);
   s.grab=true;s.demo?.setQuality?.('drag')
  }
  if(e.pointerType==='touch'&&e.target.closest('canvas')){s.touch=[e.clientX,e.clientY];return}
  take(e)
 },{capture:true,passive:true});
 s.viewport.addEventListener('pointermove',e=>{
  if(!s.touch||e.pointerType!=='touch')return;
  if(Math.abs(e.clientX-s.touch[0])>Math.max(4,Math.abs(e.clientY-s.touch[1])))hold(s)
 },{passive:true});
 const endGrab=()=>{
  s.touch=null;
  if(!s.grab)return;
  s.grab=false;clearTimeout(s.finish);
  s.finish=setTimeout(()=>{if(!s.grab)s.demo?.setQuality?.(auto(s)?'auto':'still')},150);
 };
 for(const kind of ['pointerup','pointercancel','lostpointercapture','blur'])window.addEventListener(kind,endGrab,true);
 for(const kind of ['input','change','click','keydown'])s.viewport.addEventListener(kind,take,true);
}
function paint(ch,g){
 const s=book[g],{root}=s,num=g+4,t=text;s.ch=ch;
 if(!s.rail){
  create(s);
  illustrations.observe(s.wrap);
  s.rail.addEventListener('focusin',()=>mount(s));
  if(!g)for(const type of ['pointerover','focusin']){
   s.rail.addEventListener(type,e=>{
    const i=[...s.rail.children].indexOf(e.target.closest('button'));
    if(i>0)prime(i)
   },{passive:true})
  }
 }
 const header=$('.branch-header',root);
 $('.overline',header).textContent='§0'+num+'　/　'+t('Pages '+ch.pages,'第 '+ch.pages+' 页')+' ↗';
 $('h2',header).innerHTML=ch.title;$('p',header).textContent=ch.lead;
 s.rail.innerHTML=ch.topics.map(([title],k)=>'<button type="button" role="tab" aria-controls="'+ch.id+'-note-'+k+'" id="'+ch.id+'-'+(k+1)+'"><small>§'+num+'.'+(k+1)+'</small>'+title+'</button>').join('');
 [...s.rail.children].forEach((b,k)=>b.onclick=()=>jump(s,k));
 s.notes.innerHTML=ch.topics.map(([,page,title,summary,one,two,table],k)=>{
  const section=num+'.'+(k+1);
  const count=records.filter(r=>r.sections.includes(num)&&r.loc.split(', ').includes('§'+section)).length;
  return '<article data-no="§'+section+'" role="tabpanel"  aria-labelledby="'+ch.id+'-'+(k+1)+'" id="'+ch.id+'-note-'+k+'"><h3 data-no="§'+section+'">'+title+'</h3><p>'+summary+'</p><ul><li>'+cites(one)+'</li><li>'+cites(two)+'</li></ul><div class="paper-rail">'+link(page,t('Read ','阅读 ')+'§'+section)+(table?link(table[1],t('Table ','表 ')+table[0]):'')+'<button data-library="'+section+'">'+t(count+' papers',count+' 篇文献')+' →</button></div></article>'
 }).join('');
 s.articles=[...s.notes.children];
 s.notes.querySelectorAll('[data-library]').forEach(b=>b.onclick=()=>window.openSurveyLibrary({section:b.dataset.library}));
 $('.branch-foot',root).innerHTML='<div>'+link(6,'§3.'+(g+1)+'　'+t('Data','数据基础'))+'<p>'+cites(ch.data)+'</p></div><div>'+link(g===2?21:20,'§7.'+(g===2?3:2)+'　'+t('What to test','如何检验'))+'<p>'+ch.check+'</p></div>';
 s.lab?.lang();select(s,s.i,true)
}
function select(s,k,force=false){
 if(s.i===k&&!force)return;
 s.i=k;
 [...s.rail.children].forEach((b,j)=>{
  if(s.mode==='read'){
   b.removeAttribute('aria-selected');b.tabIndex=0;
   if(k===j)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')
  }else{b.setAttribute('aria-selected',String(k===j));b.tabIndex=k===j?0:-1}
  s.articles[j].classList.toggle('active',k===j);
 });
 s.demo?.pause?.();
 if(s.mounted)focusDemo(s)
}
// Keep the text and sticky geometry in the document. Defer the illustration.
function mount(s){
 if(s.mounted)return;
 s.mounted=true;focusDemo(s)
}
const illustrations=new IntersectionObserver(entries=>{
 for(const entry of entries){
  const s=book.find(item=>item.wrap===entry.target);
  clearTimeout(s.mountTimer);
  s.near=entry.isIntersecting;
  if(!s.g){
   clearTimeout(s.releaseTimer);
   if(!s.near)s.releaseTimer=setTimeout(releaseClips,4500);
   else if(!conserve())s.demo?.restore?.()
  }
  if(!s.near||(!scrollY&&(!location.hash||location.hash==='#home')))continue;
  s.mountTimer=setTimeout(()=>{
   if(!s.g)prime(s.i||1);
   if(!s.mounted)mount(s)
  },60)
 }
},{rootMargin:'0px 0px 820px'});
// On short layouts the first illustration may already be within the
// look-ahead distance at page load. Keep the opening's network budget.
function beginReading(){
 if(scrollY<32)return;
 window.removeEventListener('scroll',beginReading);
 const s=book[0];
 if(s.near&&!s.mounted&&s.wrap.getBoundingClientRect().bottom>0){
  prime(1);s.mountTimer=setTimeout(()=>{if(s.near)mount(s)},60)
 }
}
window.addEventListener('scroll',beginReading,{passive:true});

// Wide views hold the illustration and description side by side. On phones the
// descriptions stay in normal reading order and pass under the pinned model.
let ticking=0,layoutTask=0,dirty=true,prevY=scrollY;
let sleepTimer=0,inBackground=false,scrollUntil=0;
function measure(){
 layoutTask=0;
 const nav=$('#header').offsetHeight;
 const room=innerHeight-nav;
 for(const s of book){
  const {root,rail,wrap,articles}=s;
  let mode='tabs';
  s.top=nav+12;
  s.step=clamp(innerHeight*.64,365,620);
  const foot=$('.branch-foot',root);
  if(s.focus.contains(foot))s.wrap.after(foot);
  if(!reduced.matches){
   if(innerWidth>940){
    root.dataset.flow='pin';
    if(s.focus.offsetHeight<=room-26)mode='pin';
    else if(s.deck.offsetHeight<=room-26)mode='compact';
   }else{
    root.dataset.flow='read';
    if(room-s.stage.offsetHeight-rail.offsetHeight>=142)mode='read'
   }
  }
  if(mode==='pin'){
   if(s.focus.offsetHeight+foot.offsetHeight+parseFloat(getComputedStyle(foot).marginTop)<room-40)s.focus.append(foot);
   s.top=nav+clamp((room-s.focus.offsetHeight)*.4,12,56);
  }
  root.style.setProperty('--top',s.top+'px');
  s.mode=root.dataset.flow=mode;
  const amount=mode==='pin'||mode==='compact'?s.step*(articles.length-1):0;
  root.style.setProperty('--extra',amount+'px');
  root.style.setProperty('--rail-h',rail.offsetHeight+'px');
  if(mode==='read'){
   s.below=nav+rail.offsetHeight+s.stage.offsetHeight+8;
   root.style.setProperty('--read-h',Math.max(150,innerHeight-s.below)+'px')
  }
  s.rail.setAttribute('role',mode==='read'?'navigation':'tablist');
  s.articles.forEach((el,k)=>{
   const b=rail.children[k];
   if(mode==='read'){
    el.removeAttribute('role');b.removeAttribute('role');b.removeAttribute('aria-selected');b.tabIndex=0;
    if(k===s.i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')
   }else{
    el.setAttribute('role','tabpanel');b.setAttribute('role','tab');b.removeAttribute('aria-current');
    b.setAttribute('aria-selected',String(k===s.i));b.tabIndex=k===s.i?0:-1
   }
  });
 }
 dirty=true;wake()
}
function layout(){
 if(!layoutTask)layoutTask=requestAnimationFrame(measure)
}
function jump(s,k){
 const focused=s.rail.children[k];
 let offset;
 if(s.mode==='pin'||s.mode==='compact'){
  const box=s.wrap;
  offset=(s.mode==='pin'?box.getBoundingClientRect().top:$('.branch-header',s.root).getBoundingClientRect().bottom)-s.top+s.step*k;
 }else if(s.mode==='read'){
  offset=s.articles[k].getBoundingClientRect().top-s.below;
 }
 select(s,k);mount(s);
 if(offset!==undefined&&Math.abs(offset)>2){
  window.scrollTo({top:scrollY+offset,behavior:'instant'});
  prevY=scrollY
 }
 if(focused===document.activeElement)focused.focus({preventScroll:true});
 dirty=true;wake()
}
// Take one snapshot before changing any tab, sticky content or canvas.
function position(s){
 const area=s.wrap.getBoundingClientRect();
 if(area.bottom<=0||area.top>innerHeight+16){
  return null
 }
 let k=s.i;
 if(s.mode==='pin'||s.mode==='compact'){
  const top=s.mode==='pin'?area.top:$('.branch-header',s.root).getBoundingClientRect().bottom;
  k=clamp(Math.floor((s.top-top)/s.step+.5),0,s.articles.length-1)
 }else if(s.mode==='read'){
  const at=s.below+Math.min(110,(innerHeight-s.below)*.25);
  k=Math.max(0,s.articles.findLastIndex(a=>a.getBoundingClientRect().top<=at))
 }
 const rect=s.viewport.getBoundingClientRect();
 const visibleHeight=Math.min(innerHeight,rect.bottom)-Math.max(s.top,rect.top);
 const on=visibleHeight>Math.min(95,rect.height*.23);
 return {k,on}
}
function syncPosition(s,pos,delta){
 const on=pos?.on||false,was=s.visible;
 if(pos){
  if(pos.k!==s.i)select(s,pos.k);
  if(!s.mounted)mount(s)
 }
 if(on&&s.rest){
  s.travel+=Math.abs(delta);
  if(!s.visible||s.travel>=72){
   s.rest=false;s.elapsedActive=0;s.travel=0;indicator(s)
  }
 }
 if(!on&&s.visible){s.demo?.pause?.();s.last=0}
 if(on&&s.visible&&Math.abs(delta)<innerHeight*.65&&auto(s)){
  s.boost=clamp((s.boost||0)+Math.abs(delta)/s.step,0,.42)
 }
 s.visible=on;
 if(was!==on)visibleDemo(s)
}
function wake(){
 clearTimeout(sleepTimer);sleepTimer=0;
 if(!ticking&&!document.hidden&&!inBackground)ticking=requestAnimationFrame(tick)
}
function suspend(){
 cancelAnimationFrame(ticking);ticking=0;
 clearTimeout(sleepTimer);sleepTimer=0;
 book.forEach(s=>{
  s.demo?.pause?.();s.demo?.setVisible?.(false);s.face?.prepare?.(false);
  s.last=0;s.grab=false;s.visible=false
 })
}
function resume(){inBackground=false;dirty=true;wake()}
window.addEventListener('blur',()=>{inBackground=true;suspend()});
window.addEventListener('focus',resume);
window.addEventListener('pagehide',suspend);
window.addEventListener('pageshow',resume);

function tick(now){
 ticking=0;
 if(dirty){
  dirty=false;
  const delta=scrollY-prevY;prevY=scrollY;
  const positions=book.map(position);
  book.forEach((s,i)=>syncPosition(s,positions[i],delta))
 }
 if(document.hidden||inBackground||document.querySelector('dialog[open]')||document.fullscreenElement){
  suspend();return
 }
 let next=Infinity;
 for(const s of book){
  if(!s.visible||!s.demo||!auto(s))continue;
  // Outside a gesture keep one demonstration active, then let the page go idle.
  // Network time is not part of the demonstration's play-through.
  if(s.demo.waiting?.()){s.last=0;next=Math.min(next,80);continue}
  const frame=s.g?clamp((s.cost||0)*2.4,32,65):s.i===0?80:40;
  const age=now-s.last;
  if(s.last&&age<frame){next=Math.min(next,frame-age);continue}
  const dt=clamp(s.last?age:34,1,145);s.last=now;
  s.elapsedActive+=dt;
  const limit=s.g===1?[8050,8500,8900,8800][s.i]:s.g===2?[6850,7100,11000,9300][s.i]:[20000,5250,8200][s.i];
  if(s.elapsedActive>limit+140&&now>scrollUntil){
   s.rest=true;s.travel=0;indicator(s);continue
  }
  next=Math.min(frame,next);
  const delta=Math.min((s.boost||0)*.24,dt*.00096);
  s.boost=Math.max(0,(s.boost||0)-delta);
  if(!s.g)s.demo?.tick?.(dt,delta);
  else{
   const period=limit;
   s.phase=(s.phase+dt/period+delta*(s.g===1?.34:.56))%1;
   const t=(s.phase+.075)%1;
   const start=performance.now();
   s.demo.showProgress(s.g===1?1-Math.abs(1-2*t):t);
   s.demo.flushFrame?.();
   s.cost=.75*(s.cost||0)+.25*(performance.now()-start)
  }
 }
 if(!ticking&&Number.isFinite(next)){
  const remaining=next-(performance.now()-now);
  if(remaining<=34)wake();
  else sleepTimer=setTimeout(wake,remaining-15)
 }
}
function render(){trees().forEach(paint);measure()}
window.addEventListener('scroll',()=>{scrollUntil=performance.now()+135;dirty=true;wake()},{passive:true});
// Mobile address-bar animation fires many height-only resize events.
let screenWidth=innerWidth,settle=0;
window.addEventListener('resize',()=>{
 clearTimeout(settle);
 if(innerWidth!==screenWidth){screenWidth=innerWidth;layout()}
 else settle=setTimeout(layout,115)
});
document.fonts.ready.then(layout);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)suspend();
 else if(document.hasFocus())resume()
});
document.addEventListener('fullscreenchange',()=>{dirty=true;wake()});
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',()=>{dirty=true;wake()}));
reduced.addEventListener('change',()=>{book.forEach(s=>s.optIn=false);render()});
document.addEventListener('survey-lang',render);
render();
})();
