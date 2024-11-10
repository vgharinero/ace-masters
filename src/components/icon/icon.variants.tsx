export const iconVariants = (strokeWidth: string) => ({
  close: (
    <path
      d="M19 5L5 19M5 5L19 19"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  help: (
    <path
      d="M9.22223 9.22224V7.8889C9.22223 6.78433 10.1177 5.8889 11.2222 5.8889H12.7778C13.8824 5.8889 14.7778 6.78433 14.7778 7.8889V9.50492C14.7778 10.0354 14.5671 10.5441 14.192 10.9191L12.5858 12.5253C12.2107 12.9004 12 13.4091 12 13.9396V15M12 18V18.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  house: (
    <path
      d="M2.85308 7.96151C2.31842 8.33577 2 8.94735 2 9.59998V19.5587C2 20.6632 2.89543 21.5587 4 21.5587H9V14.5587C9 14.0064 9.44772 13.5587 10 13.5587H14C14.5523 13.5587 15 14.0064 15 14.5587V21.5587H20C21.1046 21.5587 22 20.6632 22 19.5587V9.59998C22 8.94735 21.6816 8.33577 21.1469 7.96151L13.1469 2.36153C12.4583 1.87949 11.5417 1.87949 10.8531 2.36153L2.85308 7.96151Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  info: (
    <path
      d="M12 17.5V10.1666M12 7V6.9M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  'rounded-check': (
    <path
      d="M7 13.5L9.5 16L16.5 9M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  user: (
    <>
      <path
        d="M16 6.75C16 8.95914 14.2091 10.75 12 10.75C9.79084 10.75 7.99998 8.95914 7.99998 6.75C7.99998 4.54086 9.79084 2.75 12 2.75C14.2091 2.75 16 4.54086 16 6.75Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 13.25C7.79607 13.25 4.26535 15.8121 3.27622 19.2754C2.97288 20.3375 3.89541 21.25 4.99998 21.25H19C20.1046 21.25 21.0271 20.3375 20.7237 19.2754C19.7346 15.8121 16.2039 13.25 12 13.25Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  warning: (
    <path
      d="M11.5 8.52918V14.1133M11.5 17.4638V17.5755M9.57473 5.10115L2.31178 17.4482C1.43588 18.9372 2.5095 20.8143 4.23705 20.8143H18.7629C20.4905 20.8143 21.5641 18.9372 20.6882 17.4482L13.4253 5.10115C12.5616 3.63295 10.4384 3.63295 9.57473 5.10115Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
});
