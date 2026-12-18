import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Columns2,
  FileText,
  List,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  Scan,
  MoveHorizontal,
  Sun,
  Moon,
  Coffee,
  PanelLeftClose,
  PanelLeftOpen,
  Loader2,
  Grid
} from "lucide-react";
import LanguageSwitcher from "../components/LanguageSwitcher";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

const THEMES = {
  dark: {
    id: "dark",
    frameBg: "bg-zinc-950 text-slate-100",
    stageBg: "bg-[#091310]",
    toolbarBg: "bg-emerald-950/90 border-white/15 text-slate-100",
    sidebarBg: "bg-zinc-900/95 border-white/10 text-slate-200",
    pageShadow: "shadow-[0_20px_60px_rgba(0,0,0,0.75)] ring-1 ring-white/10",
    mutedText: "text-emerald-200/75",
    btnHover: "hover:bg-white/10",
    activeBtn: "bg-emerald-500 text-white",
    inputBg: "bg-black/40 border-white/15 text-white"
  },
  sepia: {
    id: "sepia",
    frameBg: "bg-[#efe6d2] text-[#3d2e1e]",
    stageBg: "bg-[#e5d8bd]",
    toolbarBg: "bg-[#f6efe0]/95 border-[#cbb994] text-[#3d2e1e]",
    sidebarBg: "bg-[#f3ead6]/95 border-[#cbb994] text-[#3d2e1e]",
    pageShadow: "shadow-[0_18px_45px_rgba(61,46,30,0.22)] ring-1 ring-[#cbb994]",
    mutedText: "text-[#6d563c]",
    btnHover: "hover:bg-[#dfd1b4]",
    activeBtn: "bg-[#8b5e34] text-white",
    inputBg: "bg-white/70 border-[#cbb994] text-[#3d2e1e]"
  },
  light: {
    id: "light",
    frameBg: "bg-slate-100 text-slate-900",
    stageBg: "bg-slate-200/80",
    toolbarBg: "bg-white/95 border-slate-200 text-slate-800",
    sidebarBg: "bg-white/95 border-slate-200 text-slate-800",
    pageShadow: "shadow-[0_18px_45px_rgba(15,23,42,0.14)] ring-1 ring-slate-200",
    mutedText: "text-slate-500",
    btnHover: "hover:bg-slate-100",
    activeBtn: "bg-emerald-600 text-white",
    inputBg: "bg-slate-50 border-slate-300 text-slate-900"
  }
};

function ThumbnailItem({ pdfDoc, pageNum, isActive, onSelect, theme }) {
  const canvasRef = useRef(null);
  const itemRef = useRef(null);
  const renderedRef = useRef(false);

  useEffect(() => {
    const el = itemRef.current;
    if (!el || !pdfDoc || renderedRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !renderedRef.current) {
          renderedRef.current = true;
          observer.disconnect();
          (async () => {
            try {
              const page = await pdfDoc.getPage(pageNum);
              const viewport = page.getViewport({ scale: 0.25 });
              const canvas = canvasRef.current;
              if (!canvas) return;
              const ctx = canvas.getContext("2d");
              canvas.width = viewport.width;
              canvas.height = viewport.height;
              await page.render({ canvasContext: ctx, viewport }).promise;
            } catch {
              // Ignore cancelled thumbnail render
            }
          })();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [pdfDoc, pageNum]);

  return (
    <button
      ref={itemRef}
      type="button"
      onClick={() => onSelect(pageNum)}
      className={`w-full flex flex-col items-center gap-1.5 p-2 rounded-xl border transition cursor-pointer ${
        isActive
          ? "border-emerald-500 bg-emerald-500/15 ring-1 ring-emerald-500/40"
          : `border-transparent ${theme.btnHover}`
      }`}
    >
      <div className="w-24 aspect-[3/4] bg-white rounded-md overflow-hidden shadow-sm flex items-center justify-center">
        <canvas ref={canvasRef} className="max-w-full max-h-full object-contain" />
      </div>
      <span className="text-[11px] font-semibold opacity-80">{pageNum}</span>
    </button>
  );
}

export default function LibroPrdPage({ lang = "es", setLang, onBack }) {
  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const leftCanvasRef = useRef(null);
  const rightCanvasRef = useRef(null);
  const renderTasksRef = useRef([]);
  const touchStartXRef = useRef(null);

  const [pdfDoc, setPdfDoc] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageInput, setPageInput] = useState("1");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [rendering, setRendering] = useState(false);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 1024 : false
  );
  const [layoutMode, setLayoutMode] = useState(() =>
    typeof window !== "undefined" && window.innerWidth >= 1024 ? "spread" : "single"
  );
  const [fitMode, setFitMode] = useState("page"); // "page" | "width" | "custom"
  const [zoom, setZoom] = useState(1);
  const [themeKey, setThemeKey] = useState("dark");
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1280 : false
  );
  const [sidebarTab, setSidebarTab] = useState("outline"); // "outline" | "thumbs"
  const [outline, setOutline] = useState([]);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const theme = THEMES[themeKey] || THEMES.dark;

  const t = useMemo(
    () =>
      ({
        es: {
          back: "Volver",
          bookTitle: "La mente humana en el tablero digital",
          author: "Dr. Fran Casino",
          loading: "Cargando libro...",
          error: "No se pudo cargar el documento PDF.",
          pageOf: "de",
          prev: "Página anterior",
          next: "Página siguiente",
          singleView: "Vista de una página",
          spreadView: "Vista de libro abierto",
          fitPage: "Ajustar a página",
          fitWidth: "Ajustar al ancho",
          zoomIn: "Acercar",
          zoomOut: "Alejar",
          fullscreen: "Pantalla completa",
          exitFullscreen: "Salir de pantalla completa",
          indexTab: "Índice",
          thumbsTab: "Miniaturas",
          noOutline: "Este documento no incluye marcadores de índice.",
          themeLight: "Claro",
          themeSepia: "Sepia",
          themeDark: "Oscuro",
          toggleSidebar: "Índice y miniaturas"
        },
        ca: {
          back: "Tornar",
          bookTitle: "La mente humana en el tablero digital",
          author: "Dr. Fran Casino",
          loading: "Carregant llibre...",
          error: "No s'ha pogut carregar el document PDF.",
          pageOf: "de",
          prev: "Pàgina anterior",
          next: "Pàgina següent",
          singleView: "Vista d'una pàgina",
          spreadView: "Vista de llibre obert",
          fitPage: "Ajustar a pàgina",
          fitWidth: "Ajustar a l'amplada",
          zoomIn: "Apropar",
          zoomOut: "Allunyar",
          fullscreen: "Pantalla completa",
          exitFullscreen: "Sortir de pantalla completa",
          indexTab: "Índex",
          thumbsTab: "Miniatures",
          noOutline: "Aquest document no inclou marcadors d'índex.",
          themeLight: "Clar",
          themeSepia: "Sèpia",
          themeDark: "Fosc",
          toggleSidebar: "Índex i miniatures"
        },
        en: {
          back: "Back",
          bookTitle: "La mente humana en el tablero digital",
          author: "Dr. Fran Casino",
          loading: "Loading book...",
          error: "Could not load the PDF document.",
          pageOf: "of",
          prev: "Previous page",
          next: "Next page",
          singleView: "Single page view",
          spreadView: "Two-page book spread",
          fitPage: "Fit to page",
          fitWidth: "Fit to width",
          zoomIn: "Zoom in",
          zoomOut: "Zoom out",
          fullscreen: "Fullscreen",
          exitFullscreen: "Exit fullscreen",
          indexTab: "Contents",
          thumbsTab: "Thumbnails",
          noOutline: "No outline bookmarks found in this PDF.",
          themeLight: "Light",
          themeSepia: "Sepia",
          themeDark: "Dark",
          toggleSidebar: "Contents & thumbnails"
        }
      }[lang] || {
        back: "Volver",
        bookTitle: "La mente humana en el tablero digital",
        author: "Dr. Fran Casino",
        loading: "Cargando libro...",
        error: "No se pudo cargar el documento PDF.",
        pageOf: "de",
        prev: "Página anterior",
        next: "Página siguiente",
        singleView: "Vista de una página",
        spreadView: "Vista de libro abierto",
        fitPage: "Ajustar a página",
        fitWidth: "Ajustar al ancho",
        zoomIn: "Acercar",
        zoomOut: "Alejar",
        fullscreen: "Pantalla completa",
        exitFullscreen: "Salir de pantalla completa",
        indexTab: "Índice",
        thumbsTab: "Miniaturas",
        noOutline: "Este documento no incluye marcadores de índice.",
        themeLight: "Claro",
        themeSepia: "Sepia",
        themeDark: "Oscuro",
        toggleSidebar: "Índice y miniaturas"
      }),
    [lang]
  );

  // Relative PDF path that works under both /libro_prd and /libro_prd/
  const pdfUrl = useMemo(() => {
    if (typeof window === "undefined") return "./libro_prd.pdf";
    return window.location.pathname.endsWith("/libro_prd/")
      ? "../libro_prd.pdf"
      : "./libro_prd.pdf";
  }, []);

  // Track responsive viewport
  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) {
        setLayoutMode("single");
        setFitMode((prev) => (prev === "page" ? "width" : prev));
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Load PDF document lazily (PDF.js range/streaming on demand)
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    const loadingTask = pdfjsLib.getDocument({
      url: pdfUrl,
      disableAutoFetch: true,
      disableStream: false
    });

    loadingTask.promise
      .then(async (doc) => {
        if (cancelled) return;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoading(false);

        // Extract outline / table of contents
        try {
          const rawOutline = await doc.getOutline();
          if (rawOutline && rawOutline.length > 0) {
            const resolveItems = async (items, depth = 0) => {
              const out = [];
              for (const item of items) {
                let pageNum = null;
                try {
                  let dest = item.dest;
                  if (typeof dest === "string") {
                    dest = await doc.getDestination(dest);
                  }
                  if (Array.isArray(dest) && dest[0]) {
                    const idx = await doc.getPageIndex(dest[0]);
                    pageNum = idx + 1;
                  }
                } catch {
                  pageNum = null;
                }
                out.push({ title: item.title, pageNum, depth });
                if (item.items && item.items.length > 0) {
                  const children = await resolveItems(item.items, depth + 1);
                  out.push(...children);
                }
              }
              return out;
            };
            const flat = await resolveItems(rawOutline);
            if (!cancelled) {
              setOutline(flat);
              setSidebarTab("outline");
            }
          } else if (!cancelled) {
            setSidebarTab("thumbs");
          }
        } catch {
          if (!cancelled) setSidebarTab("thumbs");
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(t.error);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
      loadingTask.destroy();
    };
  }, [pdfUrl, t.error]);

  // Determine which pages are shown in current view
  // Spread mode: page 1 is cover (solo right), then 2-3, 4-5, ...
  const visiblePages = useMemo(() => {
    if (!numPages) return [];
    if (layoutMode === "single" || isMobile) {
      return [currentPage];
    }
    if (currentPage === 1) return [1];
    const left = currentPage % 2 === 0 ? currentPage : currentPage - 1;
    const right = left + 1 <= numPages ? left + 1 : null;
    return right ? [left, right] : [left];
  }, [currentPage, layoutMode, isMobile, numPages]);

  // Render visible pages onto canvases
  const renderPages = useCallback(async () => {
    if (!pdfDoc || visiblePages.length === 0 || !stageRef.current) return;

    // Cancel any in-flight render tasks
    renderTasksRef.current.forEach((task) => {
      try {
        task.cancel();
      } catch {
        // ignore
      }
    });
    renderTasksRef.current = [];
    setRendering(true);

    try {
      const stageRect = stageRef.current.getBoundingClientRect();
      const availWidth = Math.max(260, stageRect.width - (isMobile ? 24 : 64));
      const availHeight = Math.max(320, stageRect.height - (isMobile ? 24 : 48));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const targets = [
        { pageNum: visiblePages[0], canvas: leftCanvasRef.current },
        ...(visiblePages[1]
          ? [{ pageNum: visiblePages[1], canvas: rightCanvasRef.current }]
          : [])
      ];

      const isTwoUp = targets.length === 2;

      for (const { pageNum, canvas } of targets) {
        if (!canvas) continue;
        const page = await pdfDoc.getPage(pageNum);
        const baseViewport = page.getViewport({ scale: 1 });

        let scale = zoom;
        if (fitMode === "width") {
          const perPageW = isTwoUp ? (availWidth - 16) / 2 : availWidth;
          scale = (perPageW / baseViewport.width) * zoom;
        } else if (fitMode === "page") {
          const perPageW = isTwoUp ? (availWidth - 16) / 2 : availWidth;
          const scaleW = perPageW / baseViewport.width;
          const scaleH = availHeight / baseViewport.height;
          scale = Math.min(scaleW, scaleH) * zoom;
        }

        const cssViewport = page.getViewport({ scale });
        const renderViewport = page.getViewport({ scale: scale * dpr });

        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${Math.floor(cssViewport.width)}px`;
        canvas.style.height = `${Math.floor(cssViewport.height)}px`;

        const ctx = canvas.getContext("2d");
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const task = page.render({ canvasContext: ctx, viewport: renderViewport });
        renderTasksRef.current.push(task);
        await task.promise;
      }
    } catch (err) {
      if (err?.name !== "RenderingCancelledException") {
        // ignore cancelled renders
      }
    } finally {
      setRendering(false);
    }
  }, [pdfDoc, visiblePages, fitMode, zoom, isMobile]);

  useEffect(() => {
    renderPages();
  }, [renderPages]);

  // Re-render on window resize
  useEffect(() => {
    let timer;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => renderPages(), 120);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, [renderPages]);

  const goToPage = useCallback(
    (target) => {
      if (!numPages) return;
      const clamped = Math.max(1, Math.min(numPages, target));
      setCurrentPage(clamped);
      setPageInput(String(clamped));
      if (stageRef.current) {
        stageRef.current.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [numPages]
  );

  const handlePrev = useCallback(() => {
    if (currentPage <= 1) return;
    if (layoutMode === "spread" && !isMobile) {
      if (currentPage <= 2) goToPage(1);
      else goToPage(visiblePages[0] - 2);
    } else {
      goToPage(currentPage - 1);
    }
  }, [currentPage, layoutMode, isMobile, visiblePages, goToPage]);

  const handleNext = useCallback(() => {
    if (currentPage >= numPages) return;
    if (layoutMode === "spread" && !isMobile) {
      if (currentPage === 1) goToPage(2);
      else {
        const nextLeft = visiblePages[0] + 2;
        goToPage(Math.min(numPages, nextLeft));
      }
    } else {
      goToPage(currentPage + 1);
    }
  }, [currentPage, numPages, layoutMode, isMobile, visiblePages, goToPage]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handlePrev, handleNext]);

  // Fullscreen toggle
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // ignore if browser blocks fullscreen
    }
  };

  // Touch swipe for mobile
  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      touchStartXRef.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) > 50) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const handlePageSubmit = (e) => {
    e.preventDefault();
    const parsed = parseInt(pageInput, 10);
    if (!Number.isNaN(parsed)) {
      goToPage(parsed);
    } else {
      setPageInput(String(currentPage));
    }
  };

  return (
    <div
      ref={containerRef}
      className={`min-h-screen h-screen flex flex-col ${theme.frameBg} transition-colors duration-300 select-none overflow-hidden`}
    >
      {/* Top Reader Toolbar */}
      <header className={`border-b ${theme.toolbarBg} backdrop-blur-md px-3 sm:px-5 py-2.5 z-30 shrink-0`}>
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Left: Back + Sidebar Toggle + Title */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${theme.btnHover}`}
              title={t.back}
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{t.back}</span>
            </button>

            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label={t.toggleSidebar}
              title={t.toggleSidebar}
              className={`inline-flex items-center gap-1.5 p-2 rounded-xl border border-current/15 transition cursor-pointer ${
                sidebarOpen ? theme.activeBtn : theme.btnHover
              }`}
            >
              {sidebarOpen ? (
                <PanelLeftClose className="w-4 h-4" />
              ) : (
                <PanelLeftOpen className="w-4 h-4" />
              )}
            </button>

            <div className="min-w-0 hidden md:block">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-400 shrink-0" />
                <h1 className="font-serif font-bold text-sm sm:text-base truncate">
                  {t.bookTitle}
                </h1>
              </div>
              <p className={`text-[11px] truncate ${theme.mutedText}`}>{t.author}</p>
            </div>
          </div>

          {/* Center: Page Navigation */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentPage <= 1 || loading}
              aria-label={t.prev}
              title={t.prev}
              className={`p-2 rounded-xl transition cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${theme.btnHover}`}
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <form onSubmit={handlePageSubmit} className="flex items-center gap-1.5 text-xs sm:text-sm font-medium">
              <input
                type="text"
                inputMode="numeric"
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value)}
                onBlur={handlePageSubmit}
                aria-label="Page number"
                className={`w-12 sm:w-14 text-center py-1 px-1.5 rounded-lg border text-xs sm:text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500/50 ${theme.inputBg}`}
              />
              <span className={theme.mutedText}>
                {t.pageOf} {numPages || "—"}
              </span>
            </form>

            <button
              type="button"
              onClick={handleNext}
              disabled={currentPage >= numPages || loading}
              aria-label={t.next}
              title={t.next}
              className={`p-2 rounded-xl transition cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${theme.btnHover}`}
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Right: Comfort Controls & Language */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            {/* Zoom Controls */}
            <div className="hidden sm:flex items-center gap-0.5 border border-current/15 rounded-xl p-0.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.15).toFixed(2)))}
                title={t.zoomOut}
                aria-label={t.zoomOut}
                className={`p-1.5 rounded-lg transition cursor-pointer ${theme.btnHover}`}
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-1.5 text-[11px] font-mono font-semibold min-w-[42px] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.15).toFixed(2)))}
                title={t.zoomIn}
                aria-label={t.zoomIn}
                className={`p-1.5 rounded-lg transition cursor-pointer ${theme.btnHover}`}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Fit Toggles */}
            <div className="hidden md:flex items-center gap-0.5 border border-current/15 rounded-xl p-0.5">
              <button
                type="button"
                onClick={() => {
                  setFitMode("page");
                  setZoom(1);
                }}
                title={t.fitPage}
                aria-label={t.fitPage}
                className={`p-1.5 rounded-lg transition cursor-pointer ${
                  fitMode === "page" ? theme.activeBtn : theme.btnHover
                }`}
              >
                <Scan className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setFitMode("width");
                  setZoom(1);
                }}
                title={t.fitWidth}
                aria-label={t.fitWidth}
                className={`p-1.5 rounded-lg transition cursor-pointer ${
                  fitMode === "width" ? theme.activeBtn : theme.btnHover
                }`}
              >
                <MoveHorizontal className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Spread / Single Page Toggle (Desktop) */}
            {!isMobile && (
              <div className="flex items-center gap-0.5 border border-current/15 rounded-xl p-0.5">
                <button
                  type="button"
                  onClick={() => setLayoutMode("single")}
                  title={t.singleView}
                  aria-label={t.singleView}
                  className={`p-1.5 rounded-lg transition cursor-pointer ${
                    layoutMode === "single" ? theme.activeBtn : theme.btnHover
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLayoutMode("spread")}
                  title={t.spreadView}
                  aria-label={t.spreadView}
                  className={`p-1.5 rounded-lg transition cursor-pointer ${
                    layoutMode === "spread" ? theme.activeBtn : theme.btnHover
                  }`}
                >
                  <Columns2 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Theme Switcher */}
            <div className="flex items-center gap-0.5 border border-current/15 rounded-xl p-0.5">
              <button
                type="button"
                onClick={() => setThemeKey("light")}
                title={t.themeLight}
                aria-label={t.themeLight}
                className={`p-1.5 rounded-lg transition cursor-pointer ${
                  themeKey === "light" ? theme.activeBtn : theme.btnHover
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setThemeKey("sepia")}
                title={t.themeSepia}
                aria-label={t.themeSepia}
                className={`p-1.5 rounded-lg transition cursor-pointer ${
                  themeKey === "sepia" ? theme.activeBtn : theme.btnHover
                }`}
              >
                <Coffee className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setThemeKey("dark")}
                title={t.themeDark}
                aria-label={t.themeDark}
                className={`p-1.5 rounded-lg transition cursor-pointer ${
                  themeKey === "dark" ? theme.activeBtn : theme.btnHover
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Fullscreen */}
            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? t.exitFullscreen : t.fullscreen}
              aria-label={isFullscreen ? t.exitFullscreen : t.fullscreen}
              className={`p-2 rounded-xl border border-current/15 transition cursor-pointer ${theme.btnHover}`}
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>

            {setLang && (
              <div className="hidden xl:block ml-1">
                <LanguageSwitcher lang={lang} setLang={setLang} />
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Reader Area */}
      <div className="flex-1 flex min-h-0 relative overflow-hidden">
        {/* Collapsible Sidebar (Outline / Thumbnails) */}
        {sidebarOpen && (
          <aside
            className={`w-64 sm:w-72 shrink-0 border-r ${theme.sidebarBg} backdrop-blur-md flex flex-col min-h-0 z-20 absolute sm:relative inset-y-0 left-0 shadow-2xl sm:shadow-none`}
          >
            <div className="flex border-b border-current/10 p-2 gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setSidebarTab("outline")}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  sidebarTab === "outline" ? theme.activeBtn : theme.btnHover
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>{t.indexTab}</span>
              </button>
              <button
                type="button"
                onClick={() => setSidebarTab("thumbs")}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  sidebarTab === "thumbs" ? theme.activeBtn : theme.btnHover
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>{t.thumbsTab}</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
              {sidebarTab === "outline" ? (
                outline.length > 0 ? (
                  outline.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      disabled={!item.pageNum}
                      onClick={() => {
                        if (item.pageNum) {
                          goToPage(item.pageNum);
                          if (isMobile) setSidebarOpen(false);
                        }
                      }}
                      style={{ paddingLeft: `${8 + item.depth * 12}px` }}
                      className={`w-full text-left py-1.5 pr-2 rounded-lg text-xs leading-snug transition flex items-start justify-between gap-2 cursor-pointer ${
                        item.pageNum === currentPage
                          ? "bg-emerald-500/20 font-bold text-emerald-400"
                          : theme.btnHover
                      }`}
                    >
                      <span className="line-clamp-2">{item.title}</span>
                      {item.pageNum && (
                        <span className={`text-[10px] font-mono shrink-0 mt-0.5 ${theme.mutedText}`}>
                          {item.pageNum}
                        </span>
                      )}
                    </button>
                  ))
                ) : (
                  <p className={`text-xs p-3 text-center ${theme.mutedText}`}>
                    {t.noOutline}
                  </p>
                )
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  {Array.from({ length: numPages }, (_, i) => i + 1).map((p) => (
                    <ThumbnailItem
                      key={p}
                      pdfDoc={pdfDoc}
                      pageNum={p}
                      isActive={visiblePages.includes(p)}
                      onSelect={(pageNum) => {
                        goToPage(pageNum);
                        if (isMobile) setSidebarOpen(false);
                      }}
                      theme={theme}
                    />
                  ))}
                </div>
              )}
            </div>
          </aside>
        )}

        {/* Book Canvas Stage */}
        <main
          ref={stageRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onContextMenu={(e) => e.preventDefault()}
          className={`flex-1 overflow-auto ${theme.stageBg} flex items-center justify-center p-3 sm:p-6 relative`}
        >
          {loading && (
            <div className="flex flex-col items-center gap-3 text-center p-8">
              <Loader2 className="w-8 h-8 animate-spin text-emerald-400" />
              <p className="text-sm font-medium">{t.loading}</p>
            </div>
          )}

          {error && !loading && (
            <div className="max-w-md rounded-2xl bg-red-500/15 border border-red-500/30 p-6 text-center text-sm text-red-200">
              {error}
            </div>
          )}

          {!loading && !error && (
            <div className="relative flex items-center justify-center my-auto">
              <div
                className={`flex items-stretch ${
                  visiblePages.length === 2 ? "gap-0.5 sm:gap-1" : ""
                }`}
              >
                <div className={`relative rounded-sm overflow-hidden bg-white ${theme.pageShadow}`}>
                  <canvas ref={leftCanvasRef} className="block" />
                </div>

                {visiblePages.length === 2 && (
                  <div className={`relative rounded-sm overflow-hidden bg-white ${theme.pageShadow}`}>
                    {/* Subtle book spine shadow */}
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/15 to-transparent" />
                    <canvas ref={rightCanvasRef} className="block" />
                  </div>
                )}
              </div>

              {rendering && (
                <div className="pointer-events-none absolute top-3 right-3 rounded-full bg-black/60 text-white p-1.5 backdrop-blur-sm">
                  <Loader2 className="w-4 h-4 animate-spin" />
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Mobile Bottom Comfort Bar */}
      <div className={`sm:hidden border-t ${theme.toolbarBg} px-3 py-2 flex items-center justify-between gap-2 shrink-0`}>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.15).toFixed(2)))}
            aria-label={t.zoomOut}
            className={`p-1.5 rounded-lg ${theme.btnHover}`}
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono font-bold min-w-[38px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.15).toFixed(2)))}
            aria-label={t.zoomIn}
            className={`p-1.5 rounded-lg ${theme.btnHover}`}
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setFitMode("width");
              setZoom(1);
            }}
            className={`px-2 py-1 rounded-lg text-[11px] font-semibold ${
              fitMode === "width" ? theme.activeBtn : theme.btnHover
            }`}
          >
            {t.fitWidth}
          </button>
          <button
            type="button"
            onClick={() => {
              setFitMode("page");
              setZoom(1);
            }}
            className={`px-2 py-1 rounded-lg text-[11px] font-semibold ${
              fitMode === "page" ? theme.activeBtn : theme.btnHover
            }`}
          >
            {t.fitPage}
          </button>
        </div>
      </div>

      {/* Hide reader during browser print */}
      <style>{`@media print { body { display: none !important; } }`}</style>
    </div>
  );
}
