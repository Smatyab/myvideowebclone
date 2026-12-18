"use client";

import { useState, useEffect } from "react";
import { ISearchParams } from "@/interface/base";
import { Box, Button, Typography } from "@/components/ui-elements";
import { Check, Filter, Palette, X } from "lucide-react";
import CustomColorPicker from "@/components/layout/CustomColorPicker";
import { IFilterBase, IFilterData } from "@/interface/IFilter";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux";
import api from "@/services/api";
import { setFilterData } from "@/redux/reducer/actionDataReducer";

let filterDataFetchPromise: Promise<void> | null = null;

interface FilterStateProps {
  filterData: IFilterData | undefined;
  isLoading: boolean;
  hasError: boolean;
}

export default function FilterSidebar(Props: {
  searchParams: ISearchParams;
  category_id: number;
  className?: string;
  filter_link?: string;
  onClose?: () => void;
}) {
  const router = useRouter();
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState<{ show: boolean; transition: boolean }>({
    show: false,
    transition: false,
  });
  const filterData: IFilterData | undefined = useSelector(
    (state: RootState) => state.actions.catFilters,
  );
  const [filterState, setFilterState] = useState<FilterStateProps>({
    filterData: filterData,
    isLoading: !filterData,
    hasError: false,
  });

  const [selectedThemes, setSelectedThemes] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedReligions, setSelectedReligions] = useState<string[]>([]);
  const [selectedColor, setSelectedColor] = useState("");
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showMoreTheme, setShowMoreTheme] = useState(false);
  const [showMoreReligion, setShowMoreReligion] = useState(false);
  const [showMoreLanguage, setShowMoreLanguage] = useState(false);

  useEffect((): void => {
    if (!filterData && !filterDataFetchPromise && Props.category_id) {
      loadFilterData();
    }
  }, [Props.category_id]);

  useEffect(() => {
    if (filterData) {
      setFilterState({ filterData, isLoading: false, hasError: false });
    }
  }, [filterData]);

  function loadFilterData(): void {
    if (filterData || filterDataFetchPromise) return;
    setFilterState({ ...filterState, isLoading: true, hasError: false });
    filterDataFetchPromise = api
      .getFilters({ id: Props.category_id })
      .then((data: IFilterBase) => {
        dispatch(setFilterData(data.datas));
        setFilterState({
          filterData: data.datas,
          isLoading: false,
          hasError: !data.success,
        });
      })
      .catch((): void => {
        setFilterState({ ...filterState, isLoading: false, hasError: true });
      })
      .finally(() => {
        filterDataFetchPromise = null;
      });
  }

  useEffect((): void => {
    if (isOpen.show) {
      setTimeout(() => {
        setIsOpen({ show: isOpen.show, transition: true });
      }, 1);
    }
  }, [isOpen.show]);

  useEffect((): void => {
    if (!isOpen.transition) {
      setTimeout((): void => {
        setIsOpen({ show: false, transition: isOpen.transition });
      }, 100);
    }
  }, [isOpen.transition]);

  useEffect(() => {
    const arrToString = (
      param: string | number | (string | number)[] | undefined,
    ): string[] => {
      if (param === undefined || param === null) return [];
      if (Array.isArray(param)) return param.map((item) => String(item));
      return [String(param)];
    };

    setSelectedColor(
      Array.isArray(Props.searchParams.color)
        ? String(Props.searchParams.color[0] || "")
        : String(Props.searchParams.color || ""),
    );

    setSelectedThemes(arrToString(Props.searchParams.theme));
    setSelectedReligions(arrToString(Props.searchParams.religion));
    setSelectedLanguages(arrToString(Props.searchParams.language));
  }, [Props.searchParams]);

  const isAnyFilterSelected = (): boolean => {
    return (
      selectedColor.length > 0 ||
      selectedLanguages.length > 0 ||
      selectedReligions.length > 0 ||
      selectedThemes.length > 0
    );
  };

  const clearAllFilters = (): void => {
    setSelectedColor("");
    setSelectedThemes([]);
    setSelectedReligions([]);
    setSelectedLanguages([]);
  };

  function handleApply(): void {
    let queryParams = new URLSearchParams();

    Props.searchParams.query &&
      queryParams.append("query", Props.searchParams.query.toString());

    selectedColor && queryParams.append("color", selectedColor);

    selectedThemes.forEach((value) => queryParams.append("theme", value));
    selectedReligions.forEach((value) => queryParams.append("religion", value));
    selectedLanguages.forEach((value) => queryParams.append("language", value));

    const currentPath: string = Props.filter_link ?? window.location.pathname;

    router.push(
      `${currentPath}?${queryParams.toString().replace(/%20/g, "+")}`,
      { scroll: true },
    );
    setTimeout(() => {
      window.scrollTo({ left: 0, top: 0, behavior: "smooth" });
    }, 100);
    setIsOpen({ show: true, transition: false });
    Props.onClose?.();
  }

  const themes = filterState.filterData?.themes?.map((item) => item.name) ?? [];
  const religions =
    filterState.filterData?.religions?.map((item) => item.name) ?? [];
  const languages =
    filterState.filterData?.languages?.map((item) => item.name) ?? [];
  const defaultColors = [
    "#6d28d9",
    "#22c55e",
    "#000000",
    "#312eeb",
    "#ea580c",
    "#fde047",
  ];
  const apiColors = (filterState.filterData?.colors ?? [])
    .map((color: unknown) => String(color).trim())
    .filter((color: string) => color.length > 0);
  const colors = apiColors.length > 0 ? apiColors : defaultColors;
  const displayColors =
    selectedColor && !colors.includes(selectedColor)
      ? [selectedColor, ...colors]
      : colors;

  const toggle = (value: string, list: string[], setList: any) => {
    setList(
      list.includes(value) ? list.filter((i) => i !== value) : [...list, value],
    );
  };

  return (
    <Box
      className={`flex h-auto w-full flex-col overflow-hidden rounded-t-[28px] sm:border! border-gray-300 bg-white shadow-lg lg:w-75 lg:rounded-2xl ${Props.className ?? ""}`}
    >
      {filterState.filterData ? (
        <>
          <Box className="flex items-center justify-between px-3 py-3 border-b shrink-0">
            <Box className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-rose-700" />
              <Typography className="font-bold text-gray-800">
                Filters
              </Typography>
            </Box>
            {Props.onClose && (
              <Button
                onClick={Props.onClose}
                enableRipple={false}
                className="p-2 -mr-1 rounded-full text-gray-600 hover:bg-gray-100 active:bg-gray-200"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </Button>
            )}
          </Box>

          <Box className="custom_scroll flex flex-1 flex-col gap-3 overflow-y-auto px-3 py-3 pr-2 lg:pr-3 max-h-[calc(88vh-180px)]">
            <Box>
              <Typography className="font-semibold mb-2">
                Style & Theme
              </Typography>
              <Box className="flex flex-wrap gap-2">
                {(showMoreTheme ? themes : themes.slice(0, 3)).map((item) => {
                  const active = selectedThemes.includes(item);
                  return (
                    <Button
                      key={item}
                      onClick={() =>
                        toggle(item, selectedThemes, setSelectedThemes)
                      }
                      aria-label={`${active ? "Remove" : "Select"} ${item} theme`}
                      aria-pressed={active}
                      className={`px-3 py-1 rounded-full text-sm border  ${active ? "bg-rose-500 text-white" : "border-gray-300"
                        }`}
                    >
                      {item}
                    </Button>
                  );
                })}
              </Box>
              <Button
                onClick={() => setShowMoreTheme(!showMoreTheme)}
                aria-label={showMoreTheme ? "Show less themes" : "Show more themes"}
                className="text-xs text-rose-700 mt-2"
              >
                {showMoreTheme ? <>- View Less</> : <>+ View More</>}
              </Button>
            </Box>

            <Box>
              <Typography className="font-semibold mb-2">Religion</Typography>
              {(showMoreReligion ? religions : religions.slice(0, 3)).map(
                (item) => {
                  const isSelected = selectedReligions.includes(item);
                  return (
                    <label
                      key={item}
                      className="flex items-center gap-2 text-sm cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() =>
                          toggle(item, selectedReligions, setSelectedReligions)
                        }
                        className="peer sr-only"
                      />
                      <Box
                        className={`flex h-4 w-4 items-center justify-center rounded border transition-colors ${isSelected ? "border-rose-500 bg-rose-500" : "border-gray-300 bg-white"}`}
                      >
                        {isSelected && (
                          <Check
                            className="h-3 w-3 text-white"
                            strokeWidth={3}
                          />
                        )}
                      </Box>
                      <Typography className="text-slate-700">{item}</Typography>
                    </label>
                  );
                },
              )}
              <Button
                onClick={() => setShowMoreReligion(!showMoreReligion)}
                aria-label={showMoreReligion ? "Show less religions" : "Show more religions"}
                className="text-xs text-rose-700 mt-2"
              >
                {showMoreReligion ? <>- View Less</> : <>+ View More</>}
              </Button>
            </Box>

            <Box>
              <Typography className="font-semibold mb-2">Language</Typography>
              <Box className="flex flex-wrap gap-2">
                {(showMoreLanguage ? languages : languages.slice(0, 3)).map(
                  (item) => {
                    const active = selectedLanguages.includes(item);
                    return (
                      <Button
                        key={item}
                        onClick={() =>
                          toggle(item, selectedLanguages, setSelectedLanguages)
                        }
                        aria-label={`${active ? "Remove" : "Select"} ${item} language`}
                        aria-pressed={active}
                        className={`px-3 py-1 rounded-full text-sm border ${active ? "bg-rose-500 text-white" : "border-gray-300"
                          }`}
                      >
                        {item}
                      </Button>
                    );
                  },
                )}
              </Box>
              <Button
                onClick={() => setShowMoreLanguage(!showMoreLanguage)}
                aria-label={showMoreLanguage ? "Show less languages" : "Show more languages"}
                className="text-xs text-rose-700 mt-2 flex items-center gap-1"
              >
                {showMoreLanguage ? <>- View Less</> : <>+ View More</>}
              </Button>
            </Box>

            <Box>
              <Typography className="font-semibold mb-2">Color</Typography>
              <Box className="mb-2 flex flex-wrap gap-3">
                <Box className="relative shrink-0">
                  <Button
                    type="button"
                    onClick={() => setShowColorPicker((prev) => !prev)}
                    className="flex h-6 w-6 items-center justify-center rounded-full border"
                    aria-label="Open custom color picker"
                  >
                    <Palette className="h-4 w-4" />
                  </Button>
                  {showColorPicker && (
                    <Box className="absolute bottom-full left-0 z-60 mb-2 w-[min(288px,calc(100vw-48px))] max-w-[calc(100vw-32px)]">
                      <CustomColorPicker
                        value={selectedColor || "#af33f2"}
                        onApply={(color) => {
                          setSelectedColor(color);
                          setShowColorPicker(false);
                        }}
                        onClose={() => setShowColorPicker(false)}
                        className="shadow-xl"
                      />
                    </Box>
                  )}
                </Box>
                {displayColors.map((color) => (
                  <Box
                    key={color}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select color ${color}`}
                    aria-pressed={selectedColor === color}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedColor((c) => (c === color ? "" : color));
                      }
                    }}
                    onClick={() =>
                      setSelectedColor((c) => (c === color ? "" : color))
                    }
                    className={`h-6 w-6 cursor-pointer rounded-full ${selectedColor === color ? "ring-2 ring-rose-400" : ""
                      }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </Box>
            </Box>
          </Box>

          <Box
            className="mt-2 flex shrink-0 gap-2 border-t border-gray-100 bg-white px-3 pt-3 shadow-[0_-8px_16px_rgba(0,0,0,0.06)] lg:mt-0 lg:shadow-none pb-[calc(env(safe-area-inset-bottom)+10px)] lg:pb-3"
          >
            <Button
              aria-label="Clear all selected filters"
              className="flex-1 py-2 border border-rose-200 text-rose-700 rounded-xl"
              onClick={clearAllFilters}
              disabled={!isAnyFilterSelected()}
            >
              Clear All
            </Button>

            <Button
              aria-label="Apply selected filters"
              className="flex-1 py-2 text-white rounded-xl bg-linear-to-r from-pink-400 via-rose-500 to-pink-600
             shadow-md hover:shadow-xl
             hover:scale-[1.02] active:scale-[0.98]
             transition-all duration-300 ease-out
             hover:from-pink-500 hover:via-rose-600 hover:to-pink-700"
              onClick={handleApply}
            >
              Apply Filters
            </Button>
          </Box>
        </>
      ) : (
        /* ── Skeleton loader — mirrors the real sidebar layout ── */
        <Box className="flex flex-col w-full lg:min-h-[320px]" aria-hidden="true">
          <style>{`
            @keyframes skel-shimmer {
              0%   { background-position: -400px 0; }
              100% { background-position:  400px 0; }
            }
            .skel-bone {
              background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
              background-size: 800px 100%;
              animation: skel-shimmer 1.4s infinite linear;
              border-radius: 6px;
            }
          `}</style>

          {/* Header row */}
          <Box className="flex items-center gap-2 border-b border-gray-100 px-3 py-3 shrink-0">
            <Box className="skel-bone h-5 w-5 rounded-full" />
            <Box className="skel-bone h-4 w-14 rounded" />
          </Box>

          {/* Body */}
          <Box className="flex flex-1 flex-col gap-5 px-3 py-3">

            {/* Style & Theme */}
            <Box>
              <Box className="skel-bone mb-3 h-3.5 w-24 rounded" />
              <Box className="flex flex-wrap gap-2">
                {[52, 64, 44].map((w, i) => (
                  <Box key={i} className="skel-bone h-7 rounded-full" style={{ width: w }} />
                ))}
              </Box>
              <Box className="skel-bone mt-2 h-3 w-16 rounded" />
            </Box>

            {/* Religion */}
            <Box>
              <Box className="skel-bone mb-3 h-3.5 w-16 rounded" />
              <Box className="flex flex-col gap-2.5">
                {[60, 72, 56].map((w, i) => (
                  <Box key={i} className="flex items-center gap-2">
                    <Box className="skel-bone h-4 w-4 rounded" />
                    <Box className="skel-bone h-3 rounded" style={{ width: w }} />
                  </Box>
                ))}
              </Box>
              <Box className="skel-bone mt-2 h-3 w-16 rounded" />
            </Box>

            {/* Language */}
            <Box>
              <Box className="skel-bone mb-3 h-3.5 w-20 rounded" />
              <Box className="flex flex-wrap gap-2">
                {[56, 48, 68].map((w, i) => (
                  <Box key={i} className="skel-bone h-7 rounded-full" style={{ width: w }} />
                ))}
              </Box>
              <Box className="skel-bone mt-2 h-3 w-16 rounded" />
            </Box>

            {/* Color swatches */}
            <Box>
              <Box className="skel-bone mb-3 h-3.5 w-12 rounded" />
              <Box className="flex flex-wrap gap-3">
                {[...Array(7)].map((_, i) => (
                  <Box key={i} className="skel-bone h-6 w-6 rounded-full" />
                ))}
              </Box>
            </Box>
          </Box>

          {/* Action buttons */}
          <Box className="flex gap-2 border-t border-gray-100 px-3 pb-3 pt-3 shrink-0">
            <Box className="skel-bone h-9 flex-1 rounded-xl" />
            <Box className="skel-bone h-9 flex-1 rounded-xl" />
          </Box>
        </Box>
      )}
    </Box>
  );
}
