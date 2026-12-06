/**
 * Import dependencies from node_modules
 * see commented examples below
 */

// import 'some-node-module';
// import SomeModule from 'some-node-module';
import "bootstrap";
import GLightbox from "glightbox";

/**
 * Write any other JavaScript below
 */

// Lightbox for article and gallery images (links with class .glightbox)
GLightbox({ selector: ".glightbox" });

+(function () {
  const university = "UOC";
  console.log(`Hello, ${university}!`);
})();
