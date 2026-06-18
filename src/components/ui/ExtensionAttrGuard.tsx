import Script from 'next/script';

/** Strips browser-extension attributes (e.g. Bitdefender) before React hydrates. */
const STRIP_SCRIPT = `
(function () {
  var ATTRS = ['bis_skin_checked', 'bis_register', '__processed'];
  function strip(node) {
    if (!node || node.nodeType !== 1) return;
    for (var i = 0; i < ATTRS.length; i++) {
      if (node.hasAttribute(ATTRS[i])) node.removeAttribute(ATTRS[i]);
    }
    var children = node.children;
    for (var j = 0; j < children.length; j++) strip(children[j]);
  }
  function stripAll() {
    strip(document.documentElement);
  }
  stripAll();
  new MutationObserver(function (records) {
    for (var i = 0; i < records.length; i++) {
      var record = records[i];
      if (record.type === 'attributes') strip(record.target);
      else if (record.addedNodes) {
        for (var j = 0; j < record.addedNodes.length; j++) strip(record.addedNodes[j]);
      }
    }
  }).observe(document.documentElement, {
    attributes: true,
    childList: true,
    subtree: true,
    attributeFilter: ATTRS,
  });
})();
`;

export default function ExtensionAttrGuard() {
  return (
    <Script id="strip-extension-attrs" strategy="beforeInteractive">
      {STRIP_SCRIPT}
    </Script>
  );
}
