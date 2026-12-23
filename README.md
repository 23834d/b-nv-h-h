# SNIKIDOS portfolio

## GitHub Pages पर कैसे लगाएँ

1. ZIP को पहले extract करें। अपनी repository में **Add file → Upload files** खोलें।
2. अंदर की सभी files और दोनों folders `assets` और `media` एक साथ डालें। Repository खोलते ही `index.html` दिखना चाहिए। बड़े और छोटे अक्षर वैसे ही रखें।
3. **Commit changes** करें। अगर आपकी publishing branch `main` है, तो **Settings → Pages → Deploy from a branch → main → /(root) → Save** चुनें। दूसरी branch इस्तेमाल करते हैं तो वही चुनें।
4. Deployment पूरा होने पर **Visit site** से HTTPS लिंक खोलें। इसी लिंक को शेयर करें। अंत में `#ads`, `#youtube` या `#ai-work` लगाने पर वह section सीधे खुलेगा।

GitHub का file preview, Gemini का embedded preview और डाउनलोड की गई HTML का `file://` पता YouTube को ज़रूरी website referrer देने में असमर्थ हो सकते हैं। असली playback हमेशा प्रकाशित पेज को सामान्य browser tab में खोलकर जाँचें।

## Videos

- Ads सीधे `media` के चार MP4 से चलते हैं। **Google Drive** से वही ad Drive में भी देख सकते हैं। Oriva · For Dad का thumbnail पहले से तैयार उसी ad के cover से लिया गया है।
- YouTube के लिए **Try other player** दूसरा आधिकारिक YouTube player उसी पेज में खोलता है। Privacy settings, network और YouTube की अनुमति से playback प्रभावित हो सकता है।
- किसी video का backup जोड़ने के लिए **video-links.js** खोलें। नाम के सामने खाली quotes में उसी video का public Drive file link या MP4 का relative path डालें। Folder link की जगह individual file का link इस्तेमाल करें। Link भरा हो तो वह पहले चलता है और **Original player** से YouTube खुलता है।
- Drive के links को signed-out browser में जाँचें। सार्वजनिक पोर्टफोलियो में सिर्फ़ वे videos जोड़ें जिन्हें आप सबके साथ शेयर करना चाहते हैं।

## Editing

`index.html` में page structure है, `style.css` में layout, `site.js` में video cards और player, और `gallery.js` में thumbnails और tools हैं। Ads बदलने के लिए `site.js` में `const campaigns` देखें। Logo और fonts `assets` में हैं। केवल text या styling बदलते समय editor को संबंधित छोटी files दे सकते हैं।

इस static site के लिए build command या API key की ज़रूरत नहीं है।
