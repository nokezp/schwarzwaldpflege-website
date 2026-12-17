# Stitch preview imagery

The fourteen local WebP files are the original images supplied by the user from the Stitch design. They are symbolic reference images, not verified photographs of the actual company, staff or clients. The team photo and the conversation photo are deliberately reused in two placements each.

The original dimensions (512 pixels on the longest side) are retained without upscaling. This is a private design preview, not production-quality photography. The photo catalogue, dimensions and alternative text are centralized in `src/config/previewImages.ts`. CI checks the exact WebP dimensions and browser image loading.

Before a public production release, replace these reference images with approved high-resolution company photographs or appropriately licensed imagery, and confirm the necessary usage rights. The three additional service-detail pages without supplied photo references retain their existing placeholders.
