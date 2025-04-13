'use client';

import { useState } from 'react';

import { SiFacebook, SiReddit, SiX } from '@icons-pack/react-simple-icons';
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

interface ProductShareProps {
  productUrl: string;
  title: string;
}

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
      <h4 className="font-secondary mb-4 text-xl">Share this product</h4>

      <div className="mb-4 flex flex-wrap gap-3">
        <a
          className="rounded px-4 py-2 text-white transition hover:bg-blue-700"
          href={shareLinks.facebook}
          onClick={() => handleShareClick('facebook')}
          rel="noreferrer"
          target="_blank"
        >
          <SiFacebook size={24} title="Facebook" />
        </a>
        <a
          className="rounded px-4 py-2 text-white transition hover:bg-[#0d8ddb]"
          href={shareLinks.twitter}
          onClick={() => handleShareClick('twitter')}
          rel="noreferrer"
          target="_blank"
        >
          <SiX size={24} title="Twitter / X" />
        </a>
        <a
          className="rounded px-4 py-2 text-white transition hover:bg-orange-600"
          href={shareLinks.reddit}
          onClick={() => handleShareClick('reddit')}
          rel="noreferrer"
          target="_blank"
        >
          <SiReddit size={24} title="Reddit" />
        </a>
        <button
          className="rounded px-4 py-2 text-white transition hover:bg-gray-900"
          onClick={copyToClipboard}
        >
          {copied ? 'Copied!' : 'Copy Link'}
        </button>
        <button
          className="rounded px-4 py-2 text-white transition hover:bg-indigo-700"
          onClick={() => setShowQR(!showQR)}
        >
          {showQR ? 'Hide QR' : 'Share via QR'}
        </button>
      </div>

      {showQR && (
        <div className="mb-4">
          <p className="mb-2 text-sm text-indigo-400">Scan to share on Instagram/TikTok:</p>
          <QRCodeSVG value={productUrl} size={160} />
        </div>
      )}

      <div className="space-y-2 text-sm text-indigo-600">
        <p>
          <strong className="font-medium text-indigo-400">Instagram:</strong> Copy the link and
          paste it in your your story with a screenshot or reel.
        </p>
        <p>
          <strong className="font-medium text-indigo-400">TikTok:</strong> Add the link to your
          video description.
        </p>
      </div>
    </div>
  );
};
