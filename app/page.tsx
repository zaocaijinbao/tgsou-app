"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  PlusCircle,
  ExternalLink,
  Users,
  Sparkles,
  CheckCircle2,
  Copy,
  Flame,
  ShieldCheck,
  X,
} from "lucide-react";

interface ChannelItem {
  id: string;
  name: string;
  username: string;
  category: string;
  members: string;
  description: string;
  tags: string[];
  featured?: boolean;
}

const INITIAL_CHANNELS: ChannelItem[] = [
  {
    id: "1",
    name: "Telegram 官方中文动态与技巧",
    username: "telegram",
    category: "官方与工具",
    members: "1,250,000+",
    description: "Telegram 官方更新公告、新功能解读与高阶隐藏技巧汇总。",
    tags: ["官方", "技巧", "必看"],
    featured: true,
  },
  {
    id: "2",
    name: "AI 前沿早报 & 独立开发者日报",
    username: "ai_indie_daily",
    category: "AI 与科技",
    members: "48,500",
    description: "每天精选全球最新开源 AI 模型、出海 SaaS 案例与实战增长拆解。",
    tags: ["AI", "独立开发", "出海"],
    featured: true,
  },
  {
    id: "3",
    name: "Web3 Alpha 链上情报雷达",
    username: "web3_alpha_radar",
    category: "Web3 加密",
    members: "92,000",
    description: "高信噪比空投交互、早期项目融资与链上巨鲸异动实时快讯。",
    tags: ["Web3", "Alpha", "空投"],
    featured: true,
  },
  {
    id: "4",
    name: "跨境电商与全球流量增长群",
    username: "global_growth_hub",
    category: "出海与营销",
    members: "31,200",
    description: "TikTok、X (Twitter) 与独立站自然流量获客实战交流社区。",
    tags: ["跨境", "流量", "X运营"],
  },
  {
    id: "5",
    name: "高质量电子书与开源学习库",
    username: "open_books_lib",
    category: "资源与学习",
    members: "115,000",
    description: "计算机科学、商业认知、英语原版书籍与免费公开课资源分享。",
    tags: ["电子书", "学习", "免费资源"],
  },
  {
    id: "6",
    name: "全球科技与商业突发快讯",
    username: "tech_breaking_now",
    category: "新闻资讯",
    members: "76,400",
    description: "7x24 小时过滤噪音，只推送影响行业格局的重大科技与财经新闻。",
    tags: ["快讯", "科技", "商业"],
  },
];

const CATEGORIES = [
  "全部",
  "AI 与科技",
  "Web3 加密",
  "出海与营销",
  "资源与学习",
  "新闻资讯",
  "官方与工具",
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("全部");
  const [channels, setChannels] = useState<ChannelItem[]>(INITIAL_CHANNELS);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const [formName, setFormName] = useState("");
  const [formUsername, setFormUsername] = useState("");
  const [formCategory, setFormCategory] = useState("AI 与科技");
  const [formMembers, setFormMembers] = useState("");
  const [formDesc, setFormDesc] = useState("");

  const filteredChannels = useMemo(() => {
    return channels.filter((item) => {
      const matchCategory =
        selectedCategory === "全部" || item.category === selectedCategory;
      const q = query.trim().toLowerCase();
      if (!q) return matchCategory;
      return (
        matchCategory &&
        (item.name.toLowerCase().includes(q) ||
          item.username.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q)))
      );
    });
  }, [channels, query, selectedCategory]);

  const handleSubmitChannel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formUsername.trim()) return;

    const cleanUsername = formUsername
      .replace(/^@/, "")
      .replace(/^https?:\/\/t\.me\//, "")
      .trim();
    const newItem: ChannelItem = {
      id: Date.now().toString(),
      name: formName.trim(),
      username: cleanUsername,
      category: formCategory,
      members: formMembers.trim() || "新收录",
      description:
        formDesc.trim() || "由频道主自主提交收录的优质 Telegram 社区。",
      tags: [formCategory, "新入驻"],
      featured: false,
    };

    setChannels([newItem, ...channels]);
    setSubmitSuccess(true);
  };

  const resetModal = () => {
    setIsSubmitOpen(false);
    setSubmitSuccess(false);
    setFormName("");
    setFormUsername("");
    setFormMembers("");
    setFormDesc("");
  };

  const promoText = `🔥 我们的频道已被新一代 Telegram 聚合搜索引擎收录！\n👉 直达搜索更多宝藏频道与社群：https://tgsou.app`;

  const copyPromo = () => {
    navigator.clipboard.writeText(promoText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center font-bold text-white shadow-lg shadow-sky-500/20">
              TG
            </div>
            <span className="font-bold text-lg tracking-tight text-white">
              TGSOU<span className="text-sky-400">.app</span>
            </span>
            <span className="hidden sm:inline-block text-xs px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
              极搜纯净平替版
            </span>
          </div>

          <button
            onClick={() => setIsSubmitOpen(true)}
            className="flex items-center gap-1.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm px-4 py-2 rounded-full transition shadow-lg shadow-sky-500/20"
          >
            <PlusCircle className="w-4 h-4" />
            免费收录频道/群组
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            无垃圾广告 · 人工核验活跃度 · 频道主自助增长引擎
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            发现真正高价值的{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">
              Telegram
            </span>{" "}
            频道与社群
          </h1>
          <p className="text-slate-400 text-sm sm:text-base">
            输入关键词搜资源、搜行业群；频道主可免费提交收录，一键加入互推流量池。
          </p>

          <div className="mt-8 relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-sky-500 to-indigo-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition"></div>
            <div className="relative flex items-center bg-slate-900 border border-slate-700/80 rounded-2xl px-4 py-3.5 shadow-2xl">
              <Search className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索频道名称、@用户名、AI、Web3、跨境、电子书..."
                className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none text-base"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="text-xs text-slate-400 hover:text-white px-2 py-1"
                >
                  清空
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                  selectedCategory === cat
                    ? "bg-sky-500 text-slate-950 font-semibold"
                    : "bg-slate-900/90 text-slate-400 hover:text-white border border-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mb-5 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <span>
              共找到{" "}
              <strong className="text-white">{filteredChannels.length}</strong>{" "}
              个高信噪比频道/群组
            </span>
          </div>
          <span className="text-xs text-slate-500">
            点击卡片直接唤起 Telegram 访问
          </span>
        </div>

        {filteredChannels.length === 0 ? (
          <div className="text-center py-16 bg-slate-900/40 border border-slate-800/80 rounded-2xl">
            <p className="text-slate-400 mb-4">
              暂未搜到包含 “{query}” 的已收录频道
            </p>
            <button
              onClick={() => setIsSubmitOpen(true)}
              className="inline-flex items-center gap-1.5 text-sm bg-slate-800 hover:bg-slate-700 text-sky-400 px-4 py-2 rounded-full transition"
            >
              <PlusCircle className="w-4 h-4" />
              我来推荐或提交该领域频道
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredChannels.map((item) => (
              <div
                key={item.id}
                className="group bg-slate-900/70 hover:bg-slate-900 border border-slate-800 hover:border-sky-500/40 rounded-2xl p-5 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-white text-base group-hover:text-sky-400 transition">
                          {item.name}
                        </h3>
                        {item.featured && (
                          <span className="inline-flex items-center gap-0.5 text-[11px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                            <ShieldCheck className="w-3 h-3" /> 推荐
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-sky-400/90 font-mono mt-0.5">
                        @{item.username}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-300 bg-slate-800/90 px-2.5 py-1 rounded-lg shrink-0">
                      <Users className="w-3.5 h-3.5 text-sky-400" />
                      {item.members}
                    </span>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mt-3 mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={`https://t.me/${item.username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 hover:text-sky-300 transition"
                  >
                    立即前往 <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        <p>
          © {new Date().getFullYear()} TGSOU.app — 专为 Telegram 与 X
          创作者打造的开放聚合导航
        </p>
      </footer>

      {isSubmitOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 relative shadow-2xl">
            <button
              onClick={resetModal}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitSuccess ? (
              <>
                <h2 className="text-xl font-bold text-white mb-1">
                  免费提交频道 / 群组收录
                </h2>
                <p className="text-xs text-slate-400 mb-5">
                  填写你的公开频道或群组信息，提交后立即展示在首页搜索列表中。
                </p>

                <form onSubmit={handleSubmitChannel} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      频道 / 群组名称 *
                    </label>
                    <input
                      required
                      type="text"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="例如：AI 独立开发者交流群"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        用户名 (@handle) *
                      </label>
                      <input
                        required
                        type="text"
                        value={formUsername}
                        onChange={(e) => setFormUsername(e.target.value)}
                        placeholder="@your_channel"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:border-sky-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        当前订阅/人数
                      </label>
                      <input
                        type="text"
                        value={formMembers}
                        onChange={(e) => setFormMembers(e.target.value)}
                        placeholder="例如：5,200"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:border-sky-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      所属分类
                    </label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:border-sky-500 focus:outline-none"
                    >
                      {CATEGORIES.filter((c) => c !== "全部").map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      一句话简介（便于用户搜到你）
                    </label>
                    <textarea
                      rows={2}
                      value={formDesc}
                      onChange={(e) => setFormDesc(e.target.value)}
                      placeholder="简要说明频道分享的核心价值..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold py-2.5 rounded-xl transition text-sm"
                  >
                    确认提交并立即上线
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-white mb-2">
                  收录成功！已加入搜索索引
                </h3>
                <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                  🎁 <strong className="text-amber-400">限时增长福利</strong>
                  ：将下方收录通知转发至你的频道并置顶 24
                  小时，即可免费解锁首页【黄金推荐位】曝光 3 天！
                </p>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 text-left text-xs text-slate-300 font-mono mb-4 whitespace-pre-wrap">
                  {promoText}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={copyPromo}
                    className="flex-1 flex items-center justify-center gap-1.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold py-2.5 rounded-xl text-xs transition"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    {copied ? "已复制推广文案！" : "一键复制转发文案"}
                  </button>
                  <button
                    onClick={resetModal}
                    className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs"
                  >
                    完成
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
