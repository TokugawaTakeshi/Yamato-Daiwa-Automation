namespace FontsProcessingRestrictions {

  /* [ Theory ] There could be a text license file that must be copied.  */
  export const supportedSourceFilesNamesExtensionsWithoutLeadingDots: ReadonlySet<string> =
      new Set([ "ttf", "otf", "woff", "txt" ]);

}


export default FontsProcessingRestrictions;
