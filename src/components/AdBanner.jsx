import React, { useEffect } from 'react'
import './AdBanner.css'

function AdBanner({ position = 'top', type = 'banner' }) {
  const adUnitIds = {
    banner: 'ca-app-pub-6872596196321341/4483572467',
    rectangle: 'ca-app-pub-6872596196321341/4795249411',
    interstitial: 'ca-app-pub-6872596196321341/2240708036',
    rewarded: 'ca-app-pub-6872596196321341/7493034713'
  }

  useEffect(() => {
    if (window.adsbygoogle) {
      try {
        window.adsbygoogle.push({})
      } catch (err) {
        console.log('AdSense not ready')
      }
    }
  }, [])

  const getAdDimensions = () => {
    switch(type) {
      case 'banner': return '320x50'
      case 'rectangle': return '300x250'
      case 'interstitial': return '728x90'
      default: return '320x50'
    }
  }

  return (
    <div className={`ad-container ad-${position} ad-${type}`}>
      <ins 
        className="adsbygoogle"
        style={{
          display: 'block',
          textAlign: 'center'
        }}
        data-ad-client="ca-app-pub-6872596196321341"
        data-ad-slot={adUnitIds[type]}
        data-ad-format="auto"
        data-full-width-responsive="true"
      ></ins>
      <span className="ad-label">Advertisement</span>
    </div>
  )
}

export default AdBanner
