import { useCallback, useState } from 'react'

export default function RevealImage({ src, alt, onLoad, onError, ...props }) {
  const [settledSrc, setSettledSrc] = useState(null)
  const checkCachedImage = useCallback(image => {
    if (image?.complete) setSettledSrc(src)
  }, [src])

  return (
    <img
      {...props}
      ref={checkCachedImage}
      src={src}
      alt={alt}
      data-photo-reveal={settledSrc === src ? 'ready' : 'loading'}
      onLoad={event => {
        setSettledSrc(src)
        onLoad?.(event)
      }}
      onError={event => {
        setSettledSrc(src)
        onError?.(event)
      }}
    />
  )
}
