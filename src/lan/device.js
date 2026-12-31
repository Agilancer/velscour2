// How large a party this device may host: 8 on a desktop, 4 on an iPhone or iPad, 0 (joining only) on everything else.
import { LIMIT } from './protocol.js';

export const TOUCH_SEATS = 4;
export function hostSeats() {
  const {userAgent:ua,platform,maxTouchPoints:touch}=navigator, mac=platform==='MacIntel' || /Macintosh/.test(ua);
  // Old Windows phones called themselves iPhones too.
  if (/Windows Phone|Android|iPod/i.test(ua+platform)) return 0;
  // iPadOS can request a desktop user agent, including with a trackpad attached. No Mac has a touch screen.
  if (/iPhone|iPad/i.test(ua) || /iPhone|iPad/i.test(platform) || (mac && touch>1 && !/Linux|Win/i.test(platform))) return TOUCH_SEATS;
  return !navigator.userAgentData?.mobile &&
    !/Mobi|Tablet|Silk\/|Kindle|IEMobile|SmartTV|PlayStation|Xbox|Nintendo/i.test(ua) &&
    !matchMedia('(pointer: coarse)').matches &&
    (matchMedia('(pointer: fine)').matches || /Windows NT|Macintosh|X11|CrOS/.test(ua)) ? LIMIT : 0;
}
export const canHost=()=>hostSeats()>0;
