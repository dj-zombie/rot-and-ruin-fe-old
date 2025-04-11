'use client';

import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';

// Google Analytics Event Tracking
const trackShareEvent = (platform: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'share', {
      event_category: 'engagement',
      event_label: platform,
    });
  }
};

type ProductShareProps = {
  productUrl: string;
  title: string;
};

export const ProductShare = ({ productUrl, title }: ProductShareProps) => {
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const encodedUrl = encodeURIComponent(`${productUrl}?utm_source=social&utm_medium=share`);
  const encodedText = encodeURIComponent(`Check this out: ${title}`);

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`,
    reddit: `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedText}`,
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(productUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
    trackShareEvent('copy');
  };

  const handleShareClick = (platform: string) => {
    trackShareEvent(platform);
  };

  return (
    <div className="mt-8">
      <h4 className="text-lg font-semibold mb-4 text-gray-800">Share this product</h4>

      <div className="flex flex-wrap gap-3 mb-4">
        <a
          href={shareLinks.facebook}
          target="_blank"
          rel="noreferrer"
          onClick={() => handleShareClick('facebook')}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Facebook
        </a>
        <a
          href={shareLinks.twitter}
          target="_blank"
          rel="noreferrer"
          onClick={() => handleShareClick('twitter')}
          className="px-4 py-2 bg-[#1DA1F2] text-white rounded hover:bg-[#0d8ddb] transition"
        >
          Twitter / X
        </a>
        <a
          href={shareLinks.reddit}
          target="_blank"
          rel="noreferrer"
          onClick={() => handleShareClick('reddit')}
          className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition"
        >
          Reddit
        </a>
        <button
          onClick={copyToClipboard}
          className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-900 transition"
        >
          {copied ? 'Copied!' : 'Copy Link'}
        </button>
        <button
          onClick={() => setShowQR(!showQR)}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
        >
          {showQR ? 'Hide QR' : 'Share via QR'}
        </button>
      </div>

      {showQR && (
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">Scan to share on Instagram/TikTok:</p>
          <QRCodeSVG value={productUrl} size={160} />
        </div>
      )}

      <div className="text-sm text-gray-600 space-y-2">
        <p>
          <strong className="font-medium text-gray-700">Instagram:</strong> Copy the link and paste
          it in your bio or add it to your story with a screenshot or reel.
        </p>
        <p>
          <strong className="font-medium text-gray-700">TikTok:</strong> Add the link to your profile
          or video description. Enable TikTok Shop to tag products directly.
        </p>
      </div>
    </div>
  );
};
