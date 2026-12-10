import { copyFileSync } from 'fs';
import { join, resolve } from 'path';
import { defineConfig } from 'vite';

// The CloudFront origin is the S3 REST endpoint, which does no extension or
// directory-index resolution, so /help needs its own extensionless object.
// Emit a copy of help.html as `help`; the deploy script uploads it with an
// explicit text/html content type.
const helpExtensionless = {
  name: 'help-extensionless',
  writeBundle(options) {
    copyFileSync(join(options.dir, 'help.html'), join(options.dir, 'help'));
  },
};

export default defineConfig({
  plugins: [helpExtensionless],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        help: resolve(__dirname, 'help.html'),
      },
    },
  },
});
