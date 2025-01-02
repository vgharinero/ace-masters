export const ICON_SIZE_THICKNESSES_MAP = {
  '16': '1.2',
  '20': '1.5',
  '24': '1.5',
  '32': '1.5',
  '48': '2',
};

export const DEFAULT_ICON_SIZE = '20' satisfies keyof typeof ICON_SIZE_THICKNESSES_MAP;

export const buildIconVariant = (strokeWidth: string = ICON_SIZE_THICKNESSES_MAP[DEFAULT_ICON_SIZE]) => ({
  chevron_down: <path d="M16 7L10 13L4 7" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />,
  chevron_left: <path d="M13 16L7 10L13 4" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />,
  chevron_right: <path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />,
  chevron_up: <path d="M4 13L10 7L16 13" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />,
  check: <path d="M4 10L8 14L16 6" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />,
  circle_check: (
    <path
      d="M6 10L9 13L14 8M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  circle_cross: (
    <path
      d="M7 7L13 13M13 7L7 13M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  circle_info: (
    <path
      d="M10 14V8M10 7V6M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  circle_warning: (
    <path
      d="M10 6V12M10 13V14M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  cross: <path d="M3 3L17 17M17 3L3 17" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />,
  eye_off: (
    <path
      d="M14.32 14.32C13.0768 15.2676 11.563 15.7926 10 15.8182C4.90909 15.8182 2 10 2 10C2.90465 8.31411 4.15937 6.84117 5.68 5.68M8.47273 4.35636C8.97333 4.23918 9.48586 4.18061 10 4.18182C15.0909 4.18182 18 10 18 10C17.5585 10.8259 17.032 11.6034 16.4291 12.32M11.5418 11.5418C11.3421 11.7562 11.1012 11.9281 10.8336 12.0474C10.5659 12.1666 10.277 12.2307 9.98407 12.2359C9.69111 12.2411 9.40012 12.1872 9.12844 12.0774C8.85677 11.9677 8.60998 11.8044 8.4028 11.5972C8.19562 11.39 8.03229 11.1432 7.92255 10.8716C7.81282 10.5999 7.75893 10.3089 7.7641 10.0159C7.76927 9.72298 7.83339 9.43407 7.95264 9.16643C8.07189 8.8988 8.24382 8.65793 8.45818 8.45818M2 2L18 18"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  eye_on: (
    <>
      <path
        d="M2 10C2 10 4.90909 4 10 4C15.0909 4 18 10 18 10C18 10 15.0909 16 10 16C4.90909 16 2 10 2 10Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 12.25C11.205 12.25 12.1818 11.2426 12.1818 10C12.1818 8.75736 11.205 7.75 10 7.75C8.79501 7.75 7.81818 8.75736 7.81818 10C7.81818 11.2426 8.79501 12.25 10 12.25Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  less: <path d="M3 10L17 10" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />,
  more: (
    <>
      <path d="M12 14C13.1046 14 14 13.1046 14 12C14 10.8954 13.1046 10 12 10C10.8954 10 10 10.8954 10 12C10 13.1046 10.8954 14 12 14Z" fill="currentColor" />
      <path d="M6 14C7.10457 14 8 13.1046 8 12C8 10.8954 7.10457 10 6 10C4.89543 10 4 10.8954 4 12C4 13.1046 4.89543 14 6 14Z" fill="currentColor" />
      <path d="M18 14C19.1046 14 20 13.1046 20 12C20 10.8954 19.1046 10 18 10C16.8954 10 16 10.8954 16 12C16 13.1046 16.8954 14 18 14Z" fill="currentColor" />
    </>
  ),
  menu: <path d="M1 10L19 10M1 4L19 4M1 16L19 16" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />,
  plus: <path d="M3 10H10M10 10H17M10 10V3M10 10V17" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />,
  search: (
    <path
      d="M18 18L13.1382 13.1401M13.1382 13.1401C14.2136 12.0652 14.8788 10.58 14.8788 8.93939C14.8788 5.65916 12.2196 3 8.93939 3C5.65916 3 3 5.65916 3 8.93939C3 12.2196 5.65916 14.8788 8.93939 14.8788C10.579 14.8788 12.0635 14.2144 13.1382 13.1401Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
});
