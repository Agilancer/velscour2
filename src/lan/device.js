// iPadOS can request a desktop user agent, including with a trackpad attached.
export function canHost() {
  return !navigator.userAgentData?.mobile &&
    !/Mobi|Android|iPhone|iPod|iPad|Tablet|Silk\/|Kindle|IEMobile|Windows Phone|SmartTV|PlayStation|Xbox|Nintendo/i.test(navigator.userAgent) &&
    !/iPad|iPhone|iPod/i.test(navigator.platform) &&
    !((navigator.platform==='MacIntel' || /Macintosh/.test(navigator.userAgent)) && navigator.maxTouchPoints>1) &&
    !matchMedia('(pointer: coarse)').matches &&
    (matchMedia('(pointer: fine)').matches || /Windows NT|Macintosh|X11|CrOS/.test(navigator.userAgent));
}
