import { useState } from "react";
import { Popover, Listbox } from "@headlessui/react";
import { ReactComponent as CloseIcon } from "../../shared/assets/icons/close.svg";
import { ReactComponent as ArrowDownIcon } from "../../shared/assets/icons/arrow-down.svg";

export interface SearchTargetOption<T extends string = string> {
  value: T;
  label: string;
}

interface DetailedSearchPopupProps<T extends string = string> {
  targets: SearchTargetOption<T>[];
  onSearch: (target: T, query: string) => void;
  buttonLabel?: string;
  placeholder?: string;
}

const DetailedSearchPopup = <T extends string = string>({
  targets,
  onSearch,
  buttonLabel = "상세검색",
  placeholder = "검색어 입력",
}: DetailedSearchPopupProps<T>) => {
  const [target, setTarget] = useState<T>(targets[0]?.value);
  const [query, setQuery] = useState("");

  const handleSearch = (close: () => void) => {
    if (!query.trim()) return;
    onSearch(target, query);
    setQuery("");
    close();
  };

  return (
    <Popover className="relative">
      {({ close }) => (
        <>
          <Popover.Button className="h-[35px] border border-gray rounded-[8px] px-[10px] py-[5px] body2 text-custom-subtitle hover:bg-light-gray hover:border-primary hover:text-primary transition-all outline-none">
            {buttonLabel}
          </Popover.Button>

          <Popover.Panel className="absolute top-full left-0 mt-[8px] w-[360px] bg-white rounded-[8px] shadow-lg border border-gray p-[16px] z-20">
            {/* 닫기 버튼 */}
            <button
              type="button"
              aria-label="상세검색 닫기"
              className="absolute top-[12px] right-[12px] text-custom-subtitle hover:text-custom-primary"
              onClick={close}
            >
              <CloseIcon className="w-[20px] h-[20px]" />
            </button>

            {/* 검색 조건 */}
            <div className="flex items-center mt-[8px]">
              <Listbox value={target} onChange={setTarget}>
                <div className="relative w-[100px]">
                  <Listbox.Button className="w-full h-[36px] pl-[10px] border-b border-gray body2-bold text-custom-primary bg-white outline-none cursor-pointer text-left flex items-center justify-between">
                    <span>{targets.find((t) => t.value === target)?.label}</span>
                    <ArrowDownIcon className="w-[12px] h-[8px]" />
                  </Listbox.Button>
                  <Listbox.Options
                    className="absolute top-full left-0 mt-[4px] w-[100px] bg-white border border-gray rounded-[4px] z-30 outline-none"
                    style={{ boxShadow: "0px 0px 4px 0px #00000040" }}
                  >
                    {targets.map((item) => (
                      <Listbox.Option
                        key={item.value}
                        value={item.value}
                        className={({ active }) =>
                          `h-[30px] px-[12px] flex items-center body2 leading-[22px] text-custom-subtitle cursor-pointer ${
                            active ? "bg-light-gray" : ""
                          }`
                        }
                      >
                        {item.label}
                      </Listbox.Option>
                    ))}
                  </Listbox.Options>
                </div>
              </Listbox>

              <input
                type="text"
                placeholder={placeholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch(close)}
                aria-label="상세검색 검색어 입력"
                className="w-[208px] h-[36px] ml-[4px] pl-[10px] border-b border-gray focus:border-primary caption text-custom-primary placeholder:text-custom-subtitle outline-none"
              />
            </div>

            {/* 검색 버튼 */}
            <button
              type="button"
              className="w-[312px] h-[36px] mt-[17px] bg-primary rounded-[8px] caption text-white"
              onClick={() => handleSearch(close)}
            >
              검색하기
            </button>
          </Popover.Panel>
        </>
      )}
    </Popover>
  );
};

export default DetailedSearchPopup;
