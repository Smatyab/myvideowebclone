export interface Coordinates {
  top: number;
  left: number;
  height: number;
}

interface Options {
  debug?: boolean;
}

const properties: string[] = [
  'direction',
  'boxSizing',
  'width',
  'height',
  'overflowX',
  'overflowY',
  'borderTopWidth',
  'borderRightWidth',
  'borderBottomWidth',
  'borderLeftWidth',
  'borderStyle',
  'paddingTop',
  'paddingRight',
  'paddingBottom',
  'paddingLeft',
  'fontStyle',
  'fontVariant',
  'fontWeight',
  'fontStretch',
  'fontSize',
  'fontSizeAdjust',
  'lineHeight',
  'fontFamily',
  'textAlign',
  'textTransform',
  'textIndent',
  'textDecoration',
  'letterSpacing',
  'wordSpacing',
  'tabSize',
  'MozTabSize'
];

const isBrowser: boolean = (typeof window !== 'undefined');
interface CustomWindow extends Window {
  mozInnerScreenX?: number;
}
const isFirefox: boolean = (isBrowser && (window as CustomWindow).mozInnerScreenX != null);

export function getCaretCoordinates(element: HTMLInputElement | HTMLTextAreaElement, position: number, options?: Options): Coordinates {
  if (!isBrowser) {
    throw new Error('textarea-caret-position#getCaretCoordinates should only be called in a browser');
  }

  const debug: boolean = options && options.debug || false;
  if (debug) {
    const el: HTMLElement | null = document.querySelector('#input-textarea-caret-position-mirror-div');
    if (el) el.parentNode?.removeChild(el);
  }

  const div: HTMLDivElement = document.createElement('div');
  div.id = 'input-textarea-caret-position-mirror-div';
  document.body.appendChild(div);

  const style: CSSStyleDeclaration = div.style;
  const computed: CSSStyleDeclaration = window.getComputedStyle && window.getComputedStyle(element);

  const isInput: boolean = element.nodeName === 'INPUT';

  style.whiteSpace = 'pre-wrap';
  if (!isInput)
    style.wordWrap = 'break-word';

  style.position = 'absolute';
  if (!debug)
    style.visibility = 'hidden';

  properties.forEach((prop: string) => {
    if (isInput && prop === 'lineHeight') {
      if (computed.boxSizing === "border-box") {
        const height: number = parseInt(computed.height);
        const outerHeight: number =
          parseInt(computed.paddingTop) +
          parseInt(computed.paddingBottom) +
          parseInt(computed.borderTopWidth) +
          parseInt(computed.borderBottomWidth);
        const targetHeight: number = outerHeight + parseInt(computed.lineHeight);
        if (height > targetHeight) {
          style.lineHeight = height - outerHeight + "px";
        } else if (height === targetHeight) {
          style.lineHeight = computed.lineHeight;
        } else {  
          style.lineHeight = '0';
        }
      } else {
        style.lineHeight = computed.height;
      }
    }
    else {
      (style as any)[prop as keyof CSSStyleDeclaration] = computed[prop as keyof CSSStyleDeclaration];
  }
  });

  if (isFirefox) {
    if (element.scrollHeight > parseInt(computed.height))
      style.overflowY = 'scroll';
  } else {
    style.overflow = 'hidden';
  }

  div.textContent = element.value.substring(0, position);
  if (isInput)
    div.textContent = div.textContent.replace(/\s/g, '\u00a0');

  const span: HTMLSpanElement = document.createElement('span');
  span.textContent = element.value.substring(position) || '.';
  div.appendChild(span);

  const coordinates: Coordinates = {
    top: span.offsetTop + parseInt(computed['borderTopWidth']),
    left: span.offsetLeft + parseInt(computed['borderLeftWidth']),
    height: parseInt(computed['lineHeight'])
  };
  if (debug) {
    span.style.backgroundColor = '#aaa';
  } else {
    document.body.removeChild(div);
  }

  return coordinates;
}
