# Temporary preview imagery

Copy the fourteen WebP files from the provided `pflege-preview-webp.zip` into this directory. The previous low-resolution screenshot crops must not be used. The new files use nine independently generated symbolic photographs and an original decorative botanical vector illustration. Some motifs are shared or cropped for different placements; the day-care room, activities and careers/team slots are provisional. None of the photographs represents the actual company, staff or clients.

The photo catalogue, dimensions and alternative text are centralized in `src/config/previewImages.ts`. All files must be present before merging the photography pull request. CI validates each local WebP file and checks that no broken images or external requests occur.

Before a public production release, replace temporary imagery with approved company photographs and confirm the necessary usage rights. The three additional service-detail pages without supplied photo references retain their existing placeholders.
