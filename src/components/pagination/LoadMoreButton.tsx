import { ALink, Box, Button, Span } from "@/components/ui-elements";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";
import ErrorLayout from "@/components/loading/ErrorLayout";
import { useRouter } from "next/navigation";
import { IPagination, IPaginationLink } from "@/interface/iCategory";

interface Props {
  buttonOnly?: boolean;
  pagination?: IPagination;
  isLoggedIn?: boolean;
  softRefresh?: boolean;
  currentPage?: number;
  isLoading: boolean;
  isLastPage: boolean;
  onClick: (isPaginate: boolean, pageNo: number | string) => void;
  hasError?: boolean;
  onRetryClick?: () => void;
  className?: string;
}

export default function LoadMoreButton({
  buttonOnly = false,
  pagination,
  isLoggedIn,
  softRefresh,
  currentPage = 1,
  isLoading,
  isLastPage,
  onClick,
  hasError,
  onRetryClick,
  className,
}: Props): React.JSX.Element {
  let show: boolean = true;
  if (!buttonOnly && !isLoggedIn && (!pagination || pagination.links.length == 0)) {
    show = false;
  } else if ((buttonOnly || isLoggedIn) && isLastPage) {
    show = false;
  }
  return (
    <Box
      className={`justify-center mb-10 max-sm:mb-5 ${show ? "flex" : "hidden"}`}
    >
      {!buttonOnly && pagination && !isLoggedIn ? (
        pagination.links.length > 1 && (
          <Pagination pagination={pagination} softRefresh={softRefresh} />
        )
      ) : (
        <LoadButton
          className={className}
          onRetryClick={onRetryClick}
          hasError={hasError}
          isLoading={isLoading}
          isLastPage={isLastPage}
          currentPage={currentPage}
          onClick={onClick}
        />
      )}
    </Box>
  );
}

function Pagination({
  pagination,
  softRefresh,
}: {
  pagination: IPagination;
  softRefresh?: boolean;
}) {
  const router = useRouter();
  return (
    <Box className={"pt-10 max-sm:pt-1.25"} aria-label={`Pagination`}>
      <Box
        className={
          "flex flex-row flex-nowrap justify-center list-none m-0 p-0 gap-1"
        }
      >
        {pagination.prev_url && (
          <Box
            className={`mr-2.5 flex flex-row items-center justify-center w-8.75 h-8.75 rounded-full overflow-hidden transition-all duration-100 bg-gray-300 hover:bg-gray-200`}
            style={{
              cursor: "pointer",
            }}
          >
            <ALink
              className={
                "w-full h-full flex flex-row items-center justify-center"
              }
              href={pagination.prev_url}
              scroll={false}
              aria-label="Go to previous page"
              onClick={(e): void => {
                if (softRefresh) {
                  e.stopPropagation();
                  e.preventDefault();
                  const currentPath: string = pagination.prev_url ?? "";
                  const absolutePath = currentPath.startsWith("/")
                    ? currentPath
                    : `/${currentPath}`;
                  router.push(absolutePath);
                  setTimeout(() => {
                    window.scrollTo({
                      left: 0,
                      top: 0,
                      behavior: "smooth",
                    });
                  }, 100);
                }
              }}
            >
              <Span>
                <ChevronLeft size={16} color="#1C3048" />
              </Span>
            </ALink>
          </Box>
        )}
        {pagination.links.map((value: IPaginationLink, index: number) => {
          return (
            <Box
              className={`${value.active ? "bg_linear" : "bg-transparent"} flex flex-row items-center justify-center w-8.75 h-8.75 rounded-full overflow-hidden transition-all duration-100 ${value.url && !value.active ? "hover:bg-gray-200" : ""}`}
              style={{
                cursor: value.url
                  ? "pointer"
                  : value.label == "..."
                    ? "auto"
                    : "not-allowed",
              }}
              key={index}
            >
              {value.url ? (
                <ALink
                  className={
                    "w-full h-full flex flex-row items-center justify-center"
                  }
                  href={value.url}
                  scroll={false}
                  onClick={(e): void => {
                    if (value.active) {
                      e.stopPropagation();
                      e.preventDefault();
                      return;
                    }

                    if (softRefresh) {
                      e.stopPropagation();
                      e.preventDefault();
                      const currentPath: string = value.url ?? "";
                      // Ensure absolute path to avoid relative path duplication
                      const absolutePath = currentPath.startsWith("/")
                        ? currentPath
                        : `/${currentPath}`;
                      router.push(absolutePath);
                      setTimeout(() => {
                        window.scrollTo({
                          left: 0,
                          top: 0,
                          behavior: "smooth",
                        });
                      }, 100);
                    }
                  }}
                >
                  <Span style={{ color: value.active ? "white" : "black" }}>
                    {value.label}
                  </Span>
                </ALink>
              ) : (
                <Span style={{ transform: "translateY(-15%)" }}>
                  {value.label}
                </Span>
              )}
            </Box>
          );
        })}

        {pagination.next_url && (
          <Box
            className={`ml-2.5 flex flex-row items-center justify-center w-8.75 h-8.75 rounded-full overflow-hidden transition-all duration-100 bg-gray-300 hover:bg-gray-200`}
            style={{
              cursor: "pointer",
            }}
          >
            <ALink
              className={
                "w-full h-full flex flex-row items-center justify-center"
              }
              href={pagination.next_url}
              scroll={false}
              aria-label="Go to Next page"
              onClick={(e): void => {
                if (softRefresh) {
                  e.stopPropagation();
                  e.preventDefault();
                  const currentPath: string = pagination.next_url ?? "";
                  const absolutePath = currentPath.startsWith("/")
                    ? currentPath
                    : `/${currentPath}`;
                  router.push(absolutePath);
                  setTimeout(() => {
                    window.scrollTo({
                      left: 0,
                      top: 0,
                      behavior: "smooth",
                    });
                  }, 100);
                }
              }}
            >
              <Span>
                <ChevronRight size={16} color="#1C3048" />
              </Span>
            </ALink>
          </Box>
        )}
      </Box>
    </Box>
  );
}

function LoadButton({
  isLoading,
  isLastPage,
  currentPage = 1,
  onClick,
  hasError,
  onRetryClick,
  className,
}: Props) {
  const baseBtn =
    "min-w-[240px] px-8 py-3 rounded-full border border-[#e4a6b8] text-[#c75a7a] font-semibold text-[15px] bg-white/40 backdrop-blur-sm hover:bg-[#fbe8ee] hover:text-[#b44769] transition-all duration-200 shadow-sm";

  return (
    <Box className="pt-10 max-sm:pt-1.25">
      {!isLastPage && (
        <Box
          className={`flex justify-center items-center w-full ${hasError && currentPage == 1 ? "h-full" : ""}`}
        >
          {hasError && onRetryClick ? (
            currentPage === 1 ? (
              <ErrorLayout onClick={onRetryClick} />
            ) : (
              <Button
                className={`${baseBtn} ${className || ""}`}
                onClick={onRetryClick}
              >
                Retry
              </Button>
            )
          ) : isLoading ? (
            <Button className={`${baseBtn} opacity-70 cursor-not-allowed`}>
              Loading...
            </Button>
          ) : (
            <Button
              className={`${baseBtn} ${className || ""}`}
              onClick={() => onClick(false, currentPage + 1)}
            >
              Load More
            </Button>
          )}
        </Box>
      )}
    </Box>
  );
}
