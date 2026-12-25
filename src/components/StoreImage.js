'use client';

import Image from 'next/image';
import { useState } from 'react';

// Keep the catalogue layout intact when a third-party photo disappears.
export default function StoreImage({ src, alt, ...props }) {
  const [failed, setFailed] = useState(null);
  if (!src || failed === src) {
    return (
      <span role="img" aria-label={alt ? alt + ' — photo unavailable' : 'Photo unavailable'}
        className={props.className}
        style={{ ...props.style, ...(props.fill ? {position:'absolute',inset:0} : {}),
          display:'grid',placeItems:'center',background:'#eeeae4',color:'#705f49',
          fontFamily:'Georgia, serif',letterSpacing:1,fontSize:16 }}>LT</span>
    );
  }
  return <Image {...props} src={src} alt={alt} onError={() => setFailed(src)} />;
}
