export function shareResult(houseName, siteUrl) {
  const text = `The Sorting Hat placed me in ${houseName}! Discover your Hogwarts house:`;
  const url = siteUrl || window.location.href;

  if (navigator.share) {
    return navigator.share({ title: 'Sorting Hat Quiz', text, url }).catch(() => {});
  }
  return Promise.resolve(false);
}

export function getShareLinks(houseName, siteUrl) {
  const url = encodeURIComponent(siteUrl || window.location.href);
  const text = encodeURIComponent(
    `The Sorting Hat placed me in ${houseName}! Discover your Hogwarts house:`
  );

  return {
    twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    whatsapp: `https://wa.me/?text=${text}%20${url}`,
  };
}

export async function copyLink(siteUrl) {
  const url = siteUrl || window.location.href;
  try {
    await navigator.clipboard.writeText(url);
    return true;
  } catch {
    return false;
  }
}
