import * as image from './image';
import * as pdf from './pdf';
import { ProcessorError, type ProcessorFn } from './types';

const notImplemented: ProcessorFn = async () => {
  throw new ProcessorError(
    'This conversion needs an external engine (LibreOffice / pdfjs / OCR) which is not enabled on this server. Try one of the related tools.',
    501
  );
};

export const processors: Record<string, ProcessorFn> = {
  // image
  'image-compress-target-kb': image.compressTargetKb,
  'image-compress-quality': image.compressQuality,
  'image-bulk-compress': image.bulkCompress,
  'image-resize': image.resize,
  'image-resize-preset': image.resizePreset,
  'image-crop': image.crop,
  'image-rotate': image.rotate,
  'image-format-convert': image.formatConvert,
  'image-watermark': image.watermark,
  'image-blur': image.blur,
  'image-sharpen': image.sharpen,
  'image-dpi': image.dpi,
  'image-metadata': image.metadata,
  'image-merge': image.merge,
  'image-split': image.split,
  'image-collage': image.collage,
  'image-to-pdf': pdf.imageToPdf,

  // pdf
  'pdf-merge': pdf.merge,
  'pdf-split': pdf.split,
  'pdf-rotate': pdf.rotate,
  'pdf-delete-pages': pdf.deletePages,
  'pdf-extract-pages': pdf.extractPages,
  'pdf-organize': pdf.organize,
  'pdf-compress': pdf.compress,
  'pdf-watermark': pdf.watermark,
  'pdf-page-numbering': pdf.pageNumbering,
  'pdf-metadata': pdf.metadata,
  'pdf-flatten': pdf.flatten,

  // not yet wired (gracefully informs the client)
  'pdf-to-image': notImplemented,
  'pdf-to-text': notImplemented,
  'pdf-extract-images': notImplemented,
  'pdf-crop': notImplemented,
  'pdf-grayscale': notImplemented,
  'pdf-protect': notImplemented,
  'pdf-unlock': notImplemented,
  'office-to-pdf': notImplemented,
  'pdf-to-office': notImplemented,
  'html-to-pdf': notImplemented,
  'tiff-to-pdf': notImplemented,
  'zip-pdf': notImplemented,
  'resume-builder': notImplemented,
  'invoice-generator': notImplemented,
  'gif-compress': notImplemented,
  'gif-make': notImplemented,
  'image-format-detect': notImplemented,

  // client-side processors should never reach the server, but registered for safety
  'client-qr-generator': notImplemented,
  'client-barcode-generator': notImplemented,
  'client-screenshot-to-pdf': notImplemented,
  'image-color-picker': notImplemented
};

export { ProcessorError };
