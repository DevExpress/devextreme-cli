<%=#isTypeScript%>export type ScreenSize = 'screen-x-small' | 'screen-small' | 'screen-medium' | 'screen-large';

type Handler = () => void;

<%=/isTypeScript%>const Breakpoints = {
  XSmall: "(max-width: 599.99px)",
  Small: "(min-width: 600px) and (max-width: 959.99px)",
  Medium: "(min-width: 960px) and (max-width: 1279.99px)",
  Large: "(min-width: 1280px)"
};

let handlers<%=#isTypeScript%>: Handler[]<%=/isTypeScript%> = [];
const xSmallMedia = window.matchMedia(Breakpoints.XSmall);
const smallMedia = window.matchMedia(Breakpoints.Small);
const mediumMedia = window.matchMedia(Breakpoints.Medium);
const largeMedia = window.matchMedia(Breakpoints.Large);

[xSmallMedia, smallMedia, mediumMedia, largeMedia].forEach(media => {
  media.addListener(() => {
    handlers.forEach(handler => handler());
  });
});

export const sizes = ()<%=#isTypeScript%>: Record<ScreenSize, boolean><%=/isTypeScript%> => {
  return {
    "screen-x-small": xSmallMedia.matches,
    "screen-small": smallMedia.matches,
    "screen-medium": mediumMedia.matches,
    "screen-large": largeMedia.matches
  };
};

export const subscribe = (handler<%=#isTypeScript%>: Handler<%=/isTypeScript%>) => handlers.push(handler);

export const unsubscribe = (handler<%=#isTypeScript%>: Handler<%=/isTypeScript%>) => {
  handlers = handlers.filter(item => item !== handler);
};
