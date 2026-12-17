# Temporary Stitch preview imagery

Copy the fourteen WebP files from the provided `stitch-preview-assets.zip` into this directory. They are cropped from the supplied Stitch screenshots and are temporary symbolic imagery, not photographs of the actual company, employees or clients.

The photo catalogue, dimensions and alternative text are centralized in `src/config/previewImages.ts`. All files must be present before merging the photography pull request. CI validates each local WebP file and checks that no broken images or external requests occur.

Before a public production release, replace the temporary low-resolution assets with approved high-resolution photographs and confirm the necessary usage rights. The three additional service-detail pages without supplied photo references retain their existing placeholders.
