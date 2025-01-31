import { clsx } from 'clsx';

export const LoadingFragment = ({ isVisible }: { isVisible: boolean }) => (
  <div
    className={clsx(
      'transition-all',
      'fixed',
      'inset-0',
      'z-loading',
      'backdrop-blur-sm',
      !isVisible ? 'pointer-events-none' : 'pointer-events-auto',
      isVisible ? 'opacity-100' : 'opacity-0',
    )}
  >
    <LoadingContent />
  </div>
);

export const LoadingContent = () => (
  <div className="flex justify-center items-center w-full h-full">
    <div className="relative">
      <span className="absolute w-layout-09 h-layout-02 rounded-full -bottom-layout-04 bg-background-low blur-[2px]" />
      <svg
        aria-hidden="true"
        className="inline w-layout-09 h-layout-09 animate-bounce fill-highlight-high"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g className="animate-step-rotate">
          <path
            d="M13.9478 15.3491C-5.18174 35.2515 -4.55659 66.9067 15.3458 86.0476C35.2484 105.177 66.9036 104.552 86.0444 84.6495C95.8877 74.4084 100.502 61.0643 99.9568 47.9135C95.2966 50.5391 91.0795 53.7785 87.3742 57.6089C85.2715 59.78 83.396 62.1214 81.4069 64.6107C79.4519 67.0545 77.4401 69.5665 75.1782 71.9192C69.0063 78.3411 60.7088 81.967 51.7976 82.1489C51.5703 82.1489 51.343 82.1602 51.1157 82.1602C42.4659 82.1602 34.2821 78.8756 28.0307 72.8627C21.6087 66.6907 17.9828 58.3932 17.801 49.482C17.6191 40.5822 20.9267 32.137 27.0986 25.7151C29.3492 23.3736 31.7929 21.2481 34.1571 19.2022C36.5555 17.1221 38.8288 15.1557 40.9201 12.962C44.5914 9.10886 47.6717 4.76693 50.1041 0.00443997C36.9305 -0.0295453 23.7797 5.10803 13.9478 15.3491Z"
            fill="currentFill"
          />
          <path
            d="M38.2489 23.908C35.896 25.954 33.6682 27.8862 31.5996 30.0231C26.587 35.2402 23.9046 42.0941 24.041 49.3345C24.1887 56.5635 27.1326 63.3151 32.3499 68.3276C37.5669 73.3401 44.4208 76.0225 51.6611 75.8862C58.8902 75.7383 65.6417 72.7947 70.6544 67.5774C72.7117 65.4404 74.553 63.1332 76.508 60.7008C78.4971 58.2116 80.5544 55.6428 82.8617 53.2559C87.5902 48.3683 93.0914 44.3219 99.1951 41.2189C97.4106 31.1711 92.5458 21.5779 84.6235 13.9625C76.7125 6.33568 66.9375 1.84598 56.8214 0.45929C53.9571 6.68803 50.138 12.3371 45.4436 17.2587C43.1478 19.657 40.6585 21.8166 38.2489 23.908Z"
            fill="currentFill"
          />
        </g>
      </svg>
    </div>
  </div>
);
