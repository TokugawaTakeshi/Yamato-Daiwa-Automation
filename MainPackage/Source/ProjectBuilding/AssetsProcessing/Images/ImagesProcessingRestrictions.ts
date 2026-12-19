namespace ImagesProcessingRestrictions {

  export const supportedSourceFilesNamesExtensionsWithoutLeadingDots: ReadonlySet<string> =
      new Set([ "jpg", "jpeg", "png", "gif", "svg", "ico", "webp" ]);

}


export default ImagesProcessingRestrictions;
