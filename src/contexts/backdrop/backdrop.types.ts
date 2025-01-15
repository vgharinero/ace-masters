export type BackdropContextValue = {
  showBackdrop: (isBackdropVisible: boolean, onClick?: () => void) => void;
  hideBackdrop: () => void;
};
