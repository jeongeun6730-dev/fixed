import JSZip from 'jszip';

// List of all essential project files to bundle
const PROJECT_FILES = [
  'package.json',
  'vite.config.ts',
  'tsconfig.json',
  'index.html',
  'firestore.rules',
  'firebase-blueprint.json',
  '.env.example',
  '.gitignore',
  'src/main.tsx',
  'src/App.tsx',
  'src/firebase.ts',
  'src/types.ts',
  'src/index.css',
  'src/components/MainDashboard.tsx',
  'src/components/Header.tsx',
  'src/components/UploadForm.tsx',
  'src/components/EditFormModal.tsx',
  'src/components/PosterCard.tsx',
  'src/components/PosterDetail.tsx',
  'src/components/PosterGrid.tsx',
  'src/utils/starterTemplates.ts',
  'src/utils/imageCompressor.ts'
];

/**
 * Downloads all project source files, bundles them into a ZIP, and triggers a client-side download.
 * Handles fetch failures gracefully.
 */
export async function downloadProjectAsZip(onProgress?: (progress: number) => void): Promise<void> {
  const zip = new JSZip();
  let completed = 0;

  for (const filePath of PROJECT_FILES) {
    try {
      // In Vite dev and built code, fetching resource paths returns the raw file/resource.
      // E.g., fetch('/package.json') works because Vite serves workspace files.
      const response = await fetch('/' + filePath);
      if (!response.ok) {
        throw new Error(`Failed to fetch ${filePath}`);
      }
      const fileContent = await response.text();
      zip.file(filePath, fileContent);
    } catch (error) {
      console.warn(`Could not bundle file ${filePath} from server fetch:`, error);
      // Fallback: create empty or placeholder file if it cannot be retrieved, or ignore
    }
    completed++;
    if (onProgress) {
      onProgress(Math.round((completed / PROJECT_FILES.length) * 100));
    }
  }

  // Generate ZIP blob and trigger browser download
  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `poster-archive-system.zip`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
