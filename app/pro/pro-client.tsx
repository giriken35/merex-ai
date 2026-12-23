"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ShoppingBag,
  Zap,
  Lock,
  Unlock,
  KeyRound,
  CheckCircle2,
  Copy,
  Check,
  Smartphone,
  ExternalLink,
  LifeBuoy,
  Crown,
  LogOut,
  Tag,
  Download,
  FileSpreadsheet,
  FileText,
  AlertTriangle,
  Calculator,
  MessageSquare,
  TrendingUp,
} from "lucide-react";
import { toast } from "sonner";
import { BackToTop } from "@/components/back-to-top";
import type {
  ProGenerateResult,
  ProPreset,
  ProToolkitData,
} from "@/lib/pro-content";

interface ProClientProps {
  initialAuthenticated: boolean;
  initialToolkit: ProToolkitData | null;
}

function downloadBlob(filename: string, content: string, mimeType: string) {
  const blob = new Blob(["\uFEFF" + content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function ProClient({
  initialAuthenticated,
  initialToolkit,
}: ProClientProps) {
  // 認証ステート（サーバー発行の HttpOnly Cookie ベース）
  const [isAuthenticated, setIsAuthenticated] = useState(initialAuthenticated);
  const [toolkit, setToolkit] = useState<ProToolkitData | null>(initialToolkit);
  const [passInput, setPassInput] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  // コンソールステート
  const [sourceTitle, setSourceTitle] = useState(
    initialToolkit?.presets[0]?.sourceTitle || ""
  );
  const [colorSize, setColorSize] = useState(
    initialToolkit?.presets[0]?.colorSize || ""
  );
  const [highlights, setHighlights] = useState(
    initialToolkit?.presets[0]?.highlights || ""
  );
  const [targetVibe, setTargetVibe] = useState(
    initialToolkit?.presets[0]?.tone || "万人受け・清潔感（標準）"
  );
  const [platform, setPlatform] = useState<"mercari" | "shops">("mercari");
  const [costCny, setCostCny] = useState(
    initialToolkit?.presets[0]?.costCny ?? 35
  );
  const [exchangeRate, setExchangeRate] = useState(22);
  const [shippingJpy, setShippingJpy] = useState(
    initialToolkit?.presets[0]?.shippingJpy ?? 210
  );
  const [desiredProfitRate, setDesiredProfitRate] = useState(40);
  const [includeBulkDiscount, setIncludeBulkDiscount] = useState(true);
  const [includeFastShipping, setIncludeFastShipping] = useState(true);
  const [includeFollowDiscount, setIncludeFollowDiscount] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"text" | "preview" | "profit">(
    "text"
  );
  const [selectedTitleIdx, setSelectedTitleIdx] = useState(0);
  const [generated, setGenerated] = useState<ProGenerateResult | null>(null);

  // ログイン（サーバーAPIで検証＋HttpOnly Cookie発行）
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passInput.trim()) {
      setAuthError("アクセスキーを入力してください");
      return;
    }

    setIsAuthenticating(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/pro/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessKey: passInput.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.authenticated) {
        setAuthError(data.error || "アクセスキーが一致しません");
        toast.error("アクセスキーが一致しません");
        return;
      }

      const loadedToolkit: ProToolkitData = data.toolkit;
      setToolkit(loadedToolkit);
      setIsAuthenticated(true);
      setPassInput("");
      if (loadedToolkit?.presets?.[0]) {
        const first = loadedToolkit.presets[0];
        setSourceTitle(first.sourceTitle);
        setColorSize(first.colorSize);
        setHighlights(first.highlights);
        setTargetVibe(first.tone);
        setCostCny(first.costCny);
        setShippingJpy(first.shippingJpy);
      }
      toast.success("プロ版ライセンスを認証しました！");
    } catch {
      setAuthError("通信エラーが発生しました。時間をおいて再度お試しください。");
      toast.error("認証リクエストに失敗しました");
    } finally {
      setIsAuthenticating(false);
    }
  };

  // ログアウト
  const handleLogout = async () => {
    try {
      await fetch("/api/pro/auth", { method: "DELETE" });
    } catch {
      // ignore
    }
    setIsAuthenticated(false);
    setToolkit(null);
    setGenerated(null);
    setPassInput("");
    toast.info("ログアウトしました");
  };

  // プリセット適用
  const applyPreset = (preset: ProPreset) => {
    setSourceTitle(preset.sourceTitle);
    setColorSize(preset.colorSize);
    setHighlights(preset.highlights);
    setTargetVibe(preset.tone);
    setCostCny(preset.costCny);
    setShippingJpy(preset.shippingJpy);
    toast.info(`プロ版プリセット「${preset.name.split(" ")[0]}」を適用しました`);
  };

  // プロ版サーバー生成
  const handleGenerate = async () => {
    if (!sourceTitle.trim()) {
      toast.error("商品名またはURLを入力してください");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/pro/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sourceTitle,
          colorSize,
          highlights,
          targetVibe,
          platform,
          costCny,
          exchangeRate,
          shippingJpy,
          desiredProfitRate,
          includeBulkDiscount,
          includeFastShipping,
          includeFollowDiscount,
        }),
      });
      const data = await res.json();
      if (res.status === 401) {
        setIsAuthenticated(false);
        setToolkit(null);
        toast.error("セッションが切れました。再度認証してください。");
        return;
      }
      if (!res.ok || !data.result) {
        toast.error(data.error || "生成に失敗しました");
        return;
      }

      setGenerated(data.result);
      setSelectedTitleIdx(0);
      toast.success("プロ版 最適化出品データ（3パターン＋利益計算）を生成しました！");
    } catch {
      toast.error("通信エラーが発生しました");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async (text: string, key: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopiedKey(key);
    toast.success(`${label}をコピーしました！`);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
  };

  // =================================================================
  // 🔒 画面1: 未認証時のパスワードロック画面
  // =================================================================
  if (!isAuthenticated || !toolkit) {
    return (
      <div className="ambient-bg min-h-screen text-slate-900 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md rounded-3xl border-2 border-slate-200 bg-white p-7 sm:p-10 shadow-2xl text-center relative overflow-hidden">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-rose-600 via-rose-500 to-amber-500 shadow-md shadow-rose-500/20">
            <Lock className="h-8 w-8 text-white" />
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3.5 py-1 text-xs font-bold text-rose-700 border border-rose-200 mb-4">
            <Crown className="h-4 w-4 text-rose-600" />
            <span>MerEx AI Pro Member Access</span>
          </div>

          <h1 className="text-2xl font-black text-slate-900 mb-2">
            プロ版 専用ダッシュボード
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed mb-6 font-medium">
            ご購入時に発行された「アクセスキー」を入力してください。サーバー認証（HttpOnly Cookie）で安全にアンロックされます。
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="text-left">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                アクセスキー（パスワード）
              </label>
              <div className="relative">
                <input
                  type="password"
                  name="accessKey"
                  value={passInput}
                  onChange={(e) => {
                    setPassInput(e.target.value);
                    if (authError) setAuthError(null);
                  }}
                  placeholder="アクセスキーを入力"
                  className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3.5 text-base text-slate-900 placeholder-slate-400 focus:border-rose-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-200 transition-all pr-11"
                  autoFocus
                />
                <KeyRound className="h-5 w-5 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
              {authError && (
                <p className="text-sm text-rose-600 mt-2 font-bold">
                  ⚠ {authError}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isAuthenticating}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-600 via-rose-600 to-amber-500 px-6 py-4 text-base font-bold text-white shadow-xl shadow-rose-600/25 hover:from-rose-500 hover:to-rose-600 disabled:opacity-60 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <Unlock className="h-5 w-5" />
              <span>
                {isAuthenticating ? "認証確認中..." : "プロ版をアンロックして入室"}
              </span>
            </button>
          </form>

          <div className="mt-7 border-t-2 border-slate-100 pt-5 space-y-2 text-xs text-slate-500 font-medium">
            <p>
              キーがご不明な場合は、Stripe決済完了画面または
              <a
                href="https://azorb-site.vercel.app/contact"
                target="_blank"
                rel="noopener noreferrer"
                className="text-rose-600 underline font-bold hover:text-rose-700 ml-1"
              >
                サポート窓口
              </a>
              までお問い合わせください。
            </p>
            <p>
              <Link
                href="/"
                className="text-slate-600 hover:text-rose-600 underline font-semibold"
              >
                トップページ（無料プレビュー）へ戻る
              </Link>
            </p>
          </div>
        </div>
      </div>
    );
  }

  const activeTitle =
    generated?.titles[selectedTitleIdx] || generated?.titles[0];

  // =================================================================
  // 🔓 画面2: 認証済み プロ版ダッシュボードUI
  // =================================================================
  return (
    <div className="ambient-bg min-h-screen text-slate-900 flex flex-col">
      {/* 1. プロ版専用ヘッダー */}
      <header className="sticky top-0 z-50 border-b-2 border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 min-h-16 sm:min-h-20 py-2 flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="h-9 w-9 sm:h-11 sm:w-11 rounded-2xl bg-gradient-to-tr from-rose-600 via-rose-500 to-amber-400 flex items-center justify-center shadow-md shadow-rose-500/20 shrink-0">
              <ShoppingBag className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
              <span className="font-black text-base sm:text-xl tracking-tight text-slate-900 whitespace-nowrap">
                MerEx AI
              </span>
              <span className="rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-2.5 py-0.5 text-xs font-black text-white shadow-sm inline-flex items-center gap-1 whitespace-nowrap">
                <Crown className="h-3.5 w-3.5" />
                <span>PRO</span>
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <a
              href="https://azorb-site.vercel.app/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex text-sm font-bold text-slate-600 hover:text-rose-600 transition-colors items-center gap-1.5 whitespace-nowrap"
            >
              <LifeBuoy className="h-4 w-4" />
              <span>優先サポート</span>
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 hover:border-slate-300 transition-all shadow-sm whitespace-nowrap"
              title="ログアウトしてロック状態に戻す"
            >
              <LogOut className="h-4 w-4" />
              <span>ログアウト</span>
            </button>
          </div>
        </div>
      </header>

      {/* メインエリア */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 sm:py-12 flex flex-col items-center space-y-10">
        {/* プロ版ステータスバー */}
        <div className="w-full max-w-4xl rounded-2xl border-2 border-amber-200 bg-amber-50/80 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm shadow-sm">
          <div className="flex items-center gap-2.5 text-amber-900 font-bold">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-amber-600" />
            <span>
              プロ版ライセンス有効化済み（タイトル3案・利益計算・Shops CSV出力・NGワード検査解放中）
            </span>
          </div>
          <span className="text-xs text-amber-800 font-semibold bg-amber-100/80 px-2.5 py-1 rounded-lg whitespace-nowrap">
            サーバー認証保護中
          </span>
        </div>

        {/* コア機能：プロ版ジェネレータ */}
        <section className="w-full max-w-4xl">
          <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 sm:p-8 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-slate-100 pb-4 mb-6">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-slate-900">
                  プロ版 出品文＆利益シミュレーター
                </h1>
                <p className="text-sm text-slate-500 mt-0.5">
                  A/Bテスト用タイトル3案・文体トーン最適化・利益計算・Shops用CSVを一括生成
                </p>
              </div>
              <div className="flex rounded-xl bg-slate-100 p-1 text-xs font-bold self-start">
                <button
                  type="button"
                  onClick={() => setPlatform("mercari")}
                  className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap ${
                    platform === "mercari"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  メルカリ個人出品
                </button>
                <button
                  type="button"
                  onClick={() => setPlatform("shops")}
                  className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap ${
                    platform === "shops"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  メルカリShops
                </button>
              </div>
            </div>

            {/* サンプルプリセット（6種：サーバー配信） */}
            <div className="mb-6">
              <span className="text-sm font-bold text-slate-700 flex items-center gap-1.5 mb-2.5">
                <Tag className="h-4 w-4 text-amber-600" />
                プロ版専用プリセット（売れ筋6カテゴリ）:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {toolkit.presets.map((p) => (
                  <button
                    type="button"
                    key={p.id}
                    onClick={() => applyPreset(p)}
                    className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-3 text-sm text-slate-700 hover:border-amber-400 hover:bg-white hover:text-slate-900 transition-all text-left flex items-center justify-between gap-2 shadow-sm hover:-translate-y-0.5"
                  >
                    <span className="font-bold truncate">⚡ {p.name}</span>
                    <span className="text-xs text-amber-800 font-bold shrink-0 bg-amber-100 px-2 py-0.5 rounded">
                      {p.tone.split("・")[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 入力フォーム */}
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-800 mb-1.5">
                  AliExpress商品タイトル / 英語名 / URL{" "}
                  <span className="text-amber-600">*</span>
                </label>
                <textarea
                  rows={2}
                  value={sourceTitle}
                  onChange={(e) => setSourceTitle(e.target.value)}
                  placeholder="例: 3 in 1 Fast Wireless Charger Stand Foldable Magnetic Dock Station for iPhone"
                  className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50/50 p-4 text-base text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-200 transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    カラー / サイズ / 仕様
                  </label>
                  <input
                    type="text"
                    value={colorSize}
                    onChange={(e) => setColorSize(e.target.value)}
                    placeholder="例: ブラック / Type-C付属"
                    className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3 text-base text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-200 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    特徴 / アピールポイント
                  </label>
                  <input
                    type="text"
                    value={highlights}
                    onChange={(e) => setHighlights(e.target.value)}
                    placeholder="例: 急速充電、軽量、即購入歓迎"
                    className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3 text-base text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-200 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    文体トーン・ターゲット
                  </label>
                  <select
                    value={targetVibe}
                    onChange={(e) => setTargetVibe(e.target.value)}
                    className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3 text-base text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-200 transition-all"
                  >
                    <option value="万人受け・清潔感（標準）">
                      万人受け・清潔感（標準）
                    </option>
                    <option value="レディース・大人可愛い">
                      レディース・大人可愛い
                    </option>
                    <option value="ガジェット・スペック重視">
                      ガジェット・スペック重視
                    </option>
                    <option value="即決促し・スピード重視">
                      即決促し・スピード重視
                    </option>
                  </select>
                </div>
              </div>

              {/* 原価・利益シミュレーション入力 */}
              <div className="rounded-2xl border-2 border-slate-200 bg-slate-50/70 p-4 space-y-3">
                <div className="flex items-center gap-1.5 text-sm font-bold text-slate-800">
                  <Calculator className="h-4 w-4 text-rose-600" />
                  <span>プロ版 仕入原価・推奨出品価格シミュレーター設定</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      仕入原価 (元/CNY)
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={costCny}
                      onChange={(e) => setCostCny(Number(e.target.value) || 1)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      為替レート (円/元)
                    </label>
                    <input
                      type="number"
                      min={10}
                      value={exchangeRate}
                      onChange={(e) =>
                        setExchangeRate(Number(e.target.value) || 22)
                      }
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      国内送料 (円)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={shippingJpy}
                      onChange={(e) =>
                        setShippingJpy(Number(e.target.value) || 0)
                      }
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      目標利益率 (%)
                    </label>
                    <input
                      type="number"
                      min={15}
                      max={70}
                      value={desiredProfitRate}
                      onChange={(e) =>
                        setDesiredProfitRate(Number(e.target.value) || 40)
                      }
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
                    />
                  </div>
                </div>
              </div>

              {/* プロ版限定オプション */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 rounded-2xl border-2 border-amber-200 bg-amber-50/50 p-4 text-sm font-bold">
                <span className="text-amber-800 flex items-center gap-1.5">
                  <Crown className="h-4 w-4 text-amber-600" />
                  プロ版専用オプション:
                </span>
                <label className="flex items-center gap-2 cursor-pointer text-slate-700 hover:text-slate-900">
                  <input
                    type="checkbox"
                    checked={includeBulkDiscount}
                    onChange={(e) => setIncludeBulkDiscount(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-rose-600 focus:ring-0"
                  />
                  <span>「おまとめ割」訴求を挿入</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-slate-700 hover:text-slate-900">
                  <input
                    type="checkbox"
                    checked={includeFastShipping}
                    onChange={(e) => setIncludeFastShipping(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-rose-600 focus:ring-0"
                  />
                  <span>「24h以内スピード発送」を明記</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-slate-700 hover:text-slate-900">
                  <input
                    type="checkbox"
                    checked={includeFollowDiscount}
                    onChange={(e) => setIncludeFollowDiscount(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-rose-600 focus:ring-0"
                  />
                  <span>「フォロー割50円OFF」を追加</span>
                </label>
              </div>

              {/* 生成ボタン */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={isLoading || !sourceTitle.trim()}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-rose-600 to-amber-500 px-6 py-4 text-base font-bold text-white shadow-xl shadow-amber-500/20 hover:from-amber-400 hover:to-rose-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
                >
                  {isLoading ? (
                    <>
                      <Zap className="h-5 w-5 animate-bounce" />
                      <span>プロ版SEO・利益計算エンジンで最適化生成中...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5" />
                      <span>
                        タイトル3案・最適化説明文・利益計算を一括生成
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 出力結果エリア */}
            {generated && activeTitle && (
              <div className="mt-8 border-t-2 border-slate-100 pt-6 space-y-6">
                {/* NGワード警告 */}
                {generated.ngWarnings.length > 0 && (
                  <div className="rounded-2xl border-2 border-rose-200 bg-rose-50 p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-sm font-bold text-rose-700">
                      <AlertTriangle className="h-4 w-4 shrink-0" />
                      <span>メルカリ規約・出品リスク検知</span>
                    </div>
                    {generated.ngWarnings.map((w, idx) => (
                      <p key={idx} className="text-xs text-rose-700 font-medium">
                        ・{w}
                      </p>
                    ))}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                    <span className="font-bold text-base text-slate-900">
                      プロ版 最適化出品データが完成しました
                    </span>
                  </div>

                  {/* エクスポートボタン群 */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `【商品タイトル】\n${activeTitle.text}\n\n【商品説明文】\n${generated.description}`,
                          "all",
                          "タイトルと説明文"
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-3.5 py-2 text-xs font-bold text-white hover:from-amber-400 hover:to-amber-500 shadow-sm transition-all"
                    >
                      {copiedKey === "all" ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>一括コピー</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        downloadBlob(
                          "merex-shops-listing.csv",
                          `${generated.shopsCsvHeader}\n${generated.shopsCsvRow}\n`,
                          "text/csv;charset=utf-8;"
                        );
                        toast.success("メルカリShops用CSVをダウンロードしました！");
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-emerald-500 hover:text-emerald-700 transition-all"
                    >
                      <FileSpreadsheet className="h-3.5 w-3.5" />
                      <span>CSV出力</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        downloadBlob(
                          "merex-listing-sheet.md",
                          generated.markdownSheet,
                          "text/markdown;charset=utf-8;"
                        );
                        toast.success("出品シート(MD)をダウンロードしました！");
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-rose-500 hover:text-rose-700 transition-all"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>MDダウンロード</span>
                    </button>
                  </div>
                </div>

                {/* タブ切替 */}
                <div className="flex flex-wrap rounded-xl bg-slate-100 p-1 text-xs sm:text-sm font-bold gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab("text")}
                    className={`flex-1 px-3 py-2 rounded-lg transition-all ${
                      activeTab === "text"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    タイトル3案＆説明文
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("profit")}
                    className={`flex-1 px-3 py-2 rounded-lg transition-all ${
                      activeTab === "profit"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    利益＆価格シミュレーション
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("preview")}
                    className={`flex-1 px-3 py-2 rounded-lg transition-all inline-flex items-center justify-center gap-1.5 ${
                      activeTab === "preview"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Smartphone className="h-4 w-4" />
                    <span>出品プレビュー</span>
                  </button>
                </div>

                {activeTab === "text" && (
                  <div className="space-y-4">
                    {/* タイトル3パターン比較 */}
                    <div className="rounded-2xl border-2 border-slate-200 bg-slate-950 p-5 text-white space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-rose-400 uppercase tracking-wide">
                          A/Bテスト対応 推奨タイトル 3パターン（40文字以内）
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(activeTitle.text, "title", "選択タイトル")
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-800 px-3 py-1.5 text-xs font-bold text-zinc-200 hover:bg-zinc-700 transition-colors"
                        >
                          {copiedKey === "title" ? (
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          <span>選択タイトルをコピー</span>
                        </button>
                      </div>

                      <div className="space-y-2.5">
                        {generated.titles.map((t, idx) => (
                          <button
                            type="button"
                            key={t.label}
                            onClick={() => setSelectedTitleIdx(idx)}
                            className={`w-full text-left rounded-xl border p-3.5 transition-all ${
                              selectedTitleIdx === idx
                                ? "border-amber-400 bg-zinc-900"
                                : "border-zinc-800 bg-zinc-900/50 hover:border-zinc-700"
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                              <span className="text-xs font-bold text-amber-300">
                                {t.label}
                              </span>
                              <span className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300 font-mono">
                                {t.length} / 40文字
                              </span>
                            </div>
                            <p className="font-bold text-sm sm:text-base text-zinc-100">
                              {t.text}
                            </p>
                            <p className="text-xs text-zinc-400 mt-1">
                              狙い: {t.strategy}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 説明文ボックス */}
                    <div className="rounded-2xl border-2 border-slate-200 bg-slate-950 p-5 text-white">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-bold text-amber-400 uppercase tracking-wide">
                          {platform === "shops"
                            ? "メルカリShops 最適化説明文"
                            : "メルカリ個人出品 最適化説明文"}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              generated.description,
                              "desc",
                              "説明文"
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-500 shadow-md transition-all"
                        >
                          {copiedKey === "desc" ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          <span>説明文をコピー</span>
                        </button>
                      </div>
                      <pre className="whitespace-pre-wrap font-sans text-sm text-zinc-300 leading-relaxed bg-zinc-900/80 p-4 rounded-xl border border-zinc-800 max-h-[420px] overflow-y-auto select-all">
                        {generated.description}
                      </pre>
                    </div>
                  </div>
                )}

                {activeTab === "profit" && (
                  <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/50 p-5 space-y-4">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="rounded-xl bg-white p-3.5 border border-emerald-200">
                        <div className="text-xs font-bold text-slate-500">
                          推奨初期出品価格
                        </div>
                        <div className="text-xl font-black text-rose-600 mt-1">
                          ¥{generated.pricing.recommendedPrice.toLocaleString()}
                        </div>
                      </div>
                      <div className="rounded-xl bg-white p-3.5 border border-emerald-200">
                        <div className="text-xs font-bold text-slate-500">
                          想定粗利 / 利益率
                        </div>
                        <div className="text-xl font-black text-emerald-700 mt-1">
                          ¥{generated.pricing.estimatedProfit.toLocaleString()}
                          <span className="text-xs font-bold ml-1">
                            ({generated.pricing.profitMarginPct}%)
                          </span>
                        </div>
                      </div>
                      <div className="rounded-xl bg-white p-3.5 border border-emerald-200">
                        <div className="text-xs font-bold text-slate-500">
                          値下げ交渉下限ライン
                        </div>
                        <div className="text-xl font-black text-slate-900 mt-1">
                          ¥
                          {generated.pricing.negotiationFloorPrice.toLocaleString()}
                        </div>
                      </div>
                      <div className="rounded-xl bg-white p-3.5 border border-emerald-200">
                        <div className="text-xs font-bold text-slate-500">
                          損益分岐点（赤字回避）
                        </div>
                        <div className="text-xl font-black text-slate-700 mt-1">
                          ¥{generated.pricing.breakEvenPrice.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">
                      内訳：仕入換算 ¥{generated.pricing.costJpy.toLocaleString()} ＋
                      国内送料 ¥{generated.pricing.shippingJpy.toLocaleString()} ＋
                      メルカリ販売手数料(10%) ¥
                      {generated.pricing.mercariFee.toLocaleString()}。
                      100円値下げによる検索上位再浮上を2回行っても目標利益を確保できる価格設計です。
                    </p>
                  </div>
                )}

                {activeTab === "preview" && (
                  <div className="max-w-md mx-auto rounded-3xl border-2 border-slate-300 bg-slate-950 p-5 text-white shadow-2xl">
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-3 text-xs text-zinc-400">
                      <span>メルカリ商品プレビュー</span>
                      <span className="text-emerald-400 font-semibold">
                        送料込み・匿名配送
                      </span>
                    </div>
                    <div className="aspect-video w-full rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 text-sm mb-3">
                      [商品写真をメルカリにアップロード]
                    </div>
                    <h3 className="font-bold text-base text-zinc-100 mb-2 leading-snug">
                      {activeTitle.text}
                    </h3>
                    <div className="text-xl font-black text-rose-500 mb-3">
                      ¥{generated.pricing.recommendedPrice.toLocaleString()}{" "}
                      <span className="text-xs text-zinc-400 font-normal">
                        （送料込み）
                      </span>
                    </div>
                    <div className="text-xs text-zinc-300 space-y-2 max-h-48 overflow-y-auto whitespace-pre-wrap bg-zinc-900/60 p-3 rounded-xl border border-zinc-800/60">
                      {generated.description}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* プロ版限定：購入後・値下げ交渉・クレーム対応返信テンプレート集 */}
        <section className="w-full max-w-4xl rounded-3xl border-2 border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 shrink-0">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                プロ版限定：取引メッセージ＆クレーム鎮火テンプレート集
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                値下げ交渉の即決誘導から海外品初期不良の低評価回避までワンクリックコピー
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {toolkit.replyTemplates.map((tpl, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="inline-block rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-700 mb-2">
                    {tpl.scene}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 mb-1.5">
                    {tpl.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {tpl.body}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(tpl.body, `tpl-${idx}`, tpl.scene)}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-rose-500 hover:text-rose-600 transition-colors"
                >
                  {copiedKey === `tpl-${idx}` ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>テンプレートをコピー</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* プロ版限定：メルカリ検索アルゴリズム＆アカウント停止回避チェックリスト */}
        <section className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-amber-600" />
              <h2 className="text-lg font-black text-slate-900">
                売れ行きを伸ばす出品アルゴリズム運用ガイド
              </h2>
            </div>
            <div className="space-y-3">
              {toolkit.algorithmGuide.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-4 space-y-1"
                >
                  <h3 className="text-sm font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs font-bold text-amber-800">
                    推奨タイミング：{item.timing}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-rose-600" />
              <h2 className="text-lg font-black text-slate-900">
                海外輸入セラー向け NGワード・出品停止回避表
              </h2>
            </div>
            <div className="space-y-3">
              {toolkit.ngChecklist.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5"
                >
                  <h3 className="text-sm font-bold text-slate-900">
                    {item.category}
                  </h3>
                  <p className="text-xs text-rose-700 font-semibold">
                    NG例：{item.ngWords}
                  </p>
                  <p className="text-xs text-emerald-700 font-semibold">
                    安全置換：{item.safeAlternative}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.reason}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ユーザーサポートカード */}
        <section className="w-full max-w-4xl rounded-3xl border-2 border-slate-200 bg-white p-7 text-center shadow-sm">
          <h4 className="text-base font-bold text-slate-900 mb-1">
            プロ版会員 専用サポート窓口
          </h4>
          <p className="text-sm text-slate-600 mb-5 font-medium">
            「こういうカテゴリプリセットも追加してほしい」「Shops一括登録項目を増やしてほしい」等のご要望も随時受け付けております。
          </p>
          <a
            href="https://azorb-site.vercel.app/contact"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-white hover:border-slate-300 hover:text-slate-900 transition-all shadow-sm"
          >
            <LifeBuoy className="h-4 w-4" />
            <span>お問い合わせ・機能リクエスト</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-60" />
          </a>
        </section>
      </main>

      {/* フッター */}
      <footer className="border-t-2 border-slate-200 bg-white py-10 text-center text-sm text-slate-500 font-medium">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p>© {new Date().getFullYear()} MerEx AI. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-6 text-slate-600 font-semibold">
            <a
              href="https://azorb-site.vercel.app/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-rose-600 transition-colors"
            >
              利用規約
            </a>
            <a
              href="https://azorb-site.vercel.app/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-rose-600 transition-colors"
            >
              プライバシーポリシー
            </a>
            <a
              href="https://azorb-site.vercel.app/legal"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-rose-600 transition-colors"
            >
              特定商取引法に基づく表記
            </a>
            <a
              href="https://azorb-site.vercel.app/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-rose-600 transition-colors"
            >
              お問い合わせ
            </a>
          </div>
        </div>
      </footer>

      <BackToTop />
    </div>
  );
}
